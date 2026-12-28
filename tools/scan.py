"""Local release hygiene. Reads every reachable Git blob and message, or explicit release files.
Does not send findings to a service. Findings print paths and rule names only.
"""
import argparse, subprocess as sp, re, hashlib, zipfile, io, sys
from pathlib import Path
parser=argparse.ArgumentParser()
parser.add_argument('--history',action='store_true')
parser.add_argument('files',nargs='*')
args=parser.parse_args()
patterns={
 'key header':rb'-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----',
 'provider key':rb'\b(?:gh[pousr]_[a-zA-Z0-9]{35,}|github_pat_[A-Za-z0-9_]{60,}|sk-(?:proj-)?[A-Za-z0-9_-]{35,}|(?:AKIA|ASIA)[A-Z0-9]{16}|AIza[0-9A-Za-z_-]{35}|xox[bpars]-[A-Za-z0-9-]{18,})\b',
 'credential in URL':rb'https?://[a-zA-Z0-9_.%-]{1,64}:[^@\s]{5,100}@',
 'assigned credential':rb'''(?i)\b(?:access[_-]?token|api[_-]?key|password|client[_-]?secret|bearer)[ "']{0,3}[:=]\s*["'][a-zA-Z0-9_/+=.~-]{10,}["']''',
 'personal file path':rb'(?:/(?:Users|workspace|root|mnt/data|home|tmp|private/var)/[a-zA-Z0-9_.-]+/|[a-zA-Z]:\\Users\\[a-zA-Z0-9_-]+\\)',
 'personal address':rb'\b[a-zA-Z0-9_.+-]{1,48}@(?!example\.invalid\b|users\.noreply\.github\.com\b)[a-zA-Z0-9.-]{2,60}\.[a-zA-Z]{2,12}\b'
}
rx={k:re.compile(v) for k,v in patterns.items()}
seen=set();findings=[];stats=dict(commits=0,blobs=0,archives=0,members=0,files=0)
def scan(name,raw):
 h=hashlib.sha256(raw).digest()
 if h in seen:return
 seen.add(h)
 if raw[:4]==b'PK\x03\x04':
  stats['archives']+=1
  with zipfile.ZipFile(io.BytesIO(raw)) as z:
   for k in z.namelist():
    stats['members']+=1
    if '..' in Path(k).parts or k.startswith('/') or '\\' in k:findings.append(('unsafe path',name))
    scan(name+'!'+k,z.read(k))
  return
 # Image bytes and PDF compressed streams can match byte patterns spuriously.
 if raw.startswith(b'%PDF'):
  raw=sp.check_output(['pdftotext','-','-'],input=raw)+sp.check_output(['pdfinfo','-'],input=raw)
 if len(raw)>300000:
  raw=re.sub(rb'[A-Za-z0-9+/]{2048,}={0,2}',b' ',raw)
 for label,r in rx.items():
  if r.search(raw):findings.append((label,name))
def git(*cmd):return sp.check_output(['git',*cmd])
if args.history:
 for entry in git('rev-list','--objects','--all').splitlines():
  token,_,name=entry.partition(b' ')
  oid=token.decode();kind=git('cat-file','-t',oid).strip().decode()
  if kind in ('commit','blob','tag'):
   if kind=='commit':stats['commits']+=1
   if kind=='blob':stats['blobs']+=1
   scan(oid[:10]+' '+name.decode(),git('cat-file',kind,oid))
for arg in args.files:
 p=Path(arg)
 for q in sorted(p.rglob('*')) if p.is_dir() else [p]:
  if q.is_file() and '.git' not in q.parts:
   stats['files']+=1;scan(q.name,q.read_bytes())
if not seen:raise SystemExit('No inputs')
print('History / archive scan',stats,'unique payloads',len(seen),'findings',len(findings))
for issue in findings:print(*issue)
if findings:sys.exit(1)
