"""Verify the source snapshot and exercise the data-limited public build."""
from pathlib import Path, PurePosixPath
import base64
import hashlib
import re
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
sha = lambda data: hashlib.sha256(data).hexdigest()
listing = {}
for line in (root / 'SHA256SUMS').read_text(encoding='utf8').splitlines():
    digest, name = line.split("  ", 1)
    assert re.fullmatch('[a-f0-9]{64}', digest)
    assert not PurePosixPath(name).is_absolute() and '..' not in name.split('/')
    assert name not in listing and re.fullmatch(r'[\w./-]+', name)
    listing[name] = digest
if (root / '.git').exists():
    tracked = subprocess.check_output(['git', 'ls-files', '-z'], cwd=root)
    actual = set(tracked.decode().strip('\0').split('\0'))
else:
    actual = {p.relative_to(root).as_posix() for p in root.rglob('*')
              if p.relative_to(root).parts[0] not in ('dist','node_modules','__pycache__')
              and (p.is_file() or p.is_symlink()) and '__pycache__' not in p.parts}
assert actual == set(listing) | {'SHA256SUMS'}, actual ^ (set(listing) | {'SHA256SUMS'})
assert {n for n in actual if n.startswith(('data/', 'vendor/', 'licenses/'))} == {
    'data/land.geojson', 'data/relief.js', 'vendor/three.min.js',
    'vendor/three.LICENSE', 'licenses/basemaps-GPL3.txt'
}
for name, digest in listing.items():
    path = root / name
    assert path.is_file() and not path.is_symlink() and root in path.resolve().parents
    assert sha(path.read_bytes()) == digest, name
    assert not name.endswith(('.zip','.html','.pdf','.bundle','.docx','.key','.env','.pem','.json')), name
    if name.startswith('src/'):
        assert not re.search(r'(?i)(base64,|data:image|AT\.(?:geo|readings|studentFiles|questions|tasks|debrief|classMaps)\s*=)',path.read_text('utf8')),name
    if path.suffix in ('.js','.cjs'):
        subprocess.run(['node','--check',name], cwd=root, check=True)

def build():
    subprocess.run([sys.executable,'build.py'], cwd=root, check=True)
    return (root / 'dist' / 'History-Atlas.html').read_bytes()

raw=build()
assert raw == build()
text=raw.decode('utf8')
for label in ['LICENSE','vendor/three.LICENSE']:
    assert (root / label).read_text(encoding='utf8').strip() in text
assert "version:'0.9.0-rc.1'" in text and "connect-src 'none'" in text
assert not re.search(r'AT\.(?:geo|studentFiles|debrief|readings|classMaps)\s*=', text)
assert not re.search(r'<(?:script|link|img)\s+[^>]*(?:href|src)=["\']https?://',text,re.I)
payloads=re.findall(r'data:image/([\w+.-]+);base64,([a-zA-Z0-9+/=]{120,})',text)
assert len(payloads)==1 and payloads[0][0]=='webp'
image=base64.b64decode(payloads[0][1],validate=True)
assert image[:4]==b'RIFF' and image[8:12]==b'WEBP'
assert payloads[0][1] in (root/'data/relief.js').read_text(encoding='utf8')
print('PASS',len(actual),'public files, inventory, asset scope, syntax, notices, two identical builds')
