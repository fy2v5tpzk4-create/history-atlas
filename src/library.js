(()=>{
const A=AT,{t,b,year:Y,esc:E,icon:I}=A;
A.links=[];
A.renderLibrary=(root,mode,id)=>{
 if(!A.events.length)return;
 const s=A.state;s.edges??=[];s.track??=[];s.tags??={};
 let current=A.refs.get(id||s.lastRecord)||A.events[0],part=group(current),scope='',query='',compare=null;
 const groups=[['事件','Events'],['人物','People'],['文明与政权','Polities'],['收藏','Saved'],['时间轴','Timeline'],['因果图','Causation']];
 function group(o){return A.people.includes(o)?1:A.polities.includes(o)?2:0}
 const ref=k=>A.refs.get(k),name=o=>E(b(o.title)),dates=o=>o.year?Y(o.year):Y(o.start)+' – '+Y(o.end);
 const button=(k,text,c='')=>`<button data-action="${k}" class="${c}">${text}</button>`;
 const link=o=>o?`<button data-rec="${E(o.id)}">${name(o)}</button>`:'';
 const opt=(arr,def)=>arr.map(o=>`<option ${def===o?'selected':''} value="${o.id}">${dates(o)} · ${name(o)}</option>`).join('');
 const natural=o=>A.all.filter(p=>o.related?.includes(p.id)||p.related?.includes(o.id));
 function graph(o){
  let related=natural(o),links=[...A.links,...s.edges].filter(([a,c])=>a===o.id||c===o.id);
  let tags=(s.tags[o.id]||'').split(/[,，]/).map(x=>x.trim()).filter(Boolean);
  return `<h3>${t('关系与解释','Links & interpretations')}</h3>
  <div class="family">${links.map(([a,c,z,e],i)=>`<div class="branch">${link(ref(a))} → ${link(ref(c))}<p>${A.links.some(x=>x[0]===a&&x[1]===c&&x[2]===z)?t('教学推断','Teaching inference'):t('个人推断','Your hypothesis')} · ${E(t(z,e))}</p></div>`).join('')}
  ${related.length?`<div class="row"><b>${name(o)}</b> ↔ ${related.map(link).join('')}</div><p class="hint">${t('人物、时代或政权关联，不代表直接会面。','Associations by people, period or polity. No direct meeting implied.')}</p>`:''}
  ${tags.map(k=>`<p>#${E(k)} → ${A.all.filter(p=>p!==o&&s.tags[p.id]?.split(/[,，]/).map(a=>a.trim()).includes(k)).map(link).join(' ')}</p>`).join('')}</div>
  ${button('edge',t('＋ 添加因果解释','＋ Add interpretation'))}`
 }
 function column(o){
   return `<article><div class="eyebrow">${E(dates(o))} · ${b(groups[group(o)])}</div><h2>${name(o)}</h2>
   <div class="row">${button('locate:'+o.id,I('pin')+' '+t('在地图中查看','Map'),'primary')} ${button('star:'+o.id,s.star.includes(o.id)?'★ '+t('已收藏','Saved'):'☆ '+t('收藏','Save'))} ${button('add:'+o.id,t('加入时间轴','Add to timeline'))}</div>
   ${A.evidence(o)}
   ${A.paths(o)}
   ${[['place','地点','Location'],['background','背景','Context'],['actors','参与者','Actors'],['body','档案摘要 · 编者撰写','Editorial summary'],['impact','影响 · 教学推断','Effects · teaching inference'],['debate','讨论问题','Question for discussion']].map(([k,z,e])=>o[k]?`<p><b>${t(z,e)}</b><br>${E(b(o[k]))}</p>`:'').join('')}
   <details class="bookref" open><summary>${t('来源与书目','Source & references')}</summary><small>${E(o.source)}</small></details>
   ${graph(o)}
   <p><input data-tag="${o.id}" value="${E(s.tags[o.id])}" placeholder="${t('主题标签，以逗号分开','Topic tags, comma-separated')}"></p>
   <textarea data-note="${o.id}" placeholder="${t('个人笔记与证据','Your notes & evidence')}">${E(s.notes[o.id])}</textarea></article>`
 }
 function timeline(){
 let lines=[...s.track,...s.lines].map(o=>typeof o==='string'?ref(o):o).filter(Boolean).sort((a,c)=>(a.year||a.start)-(c.year||c.start));
 return `<article><h2>${t('个人历史时间轴','My timeline')}</h2><p class="hint">${t('从档案添加记录，或添加个人注释。负数代表公元前。','Add records or personal annotations. Negative years are BCE.')}</p>
 <form class="row"><input type="number" value="${s.year}" min="-10000" max="2100" required style="width:98px"><input maxlength="160" required placeholder="${t('个人注释','My annotation')}"><button class="primary">＋</button></form>
 ${lines.map(o=>`<div class="branch"><b>${dates(o)}</b> ${o.id?link(o):'✎ '+E(o.title)} ${button(o.id?'unlink:'+o.id:'del:'+s.lines.indexOf(o),'×')}</div>`).join('')}</article>`
 }
 function list(){
  let rows=[A.events,A.people,A.polities,s.star.map(ref).filter(Boolean),A.all,A.events.filter(o=>[...A.links,...s.edges].some(x=>x.slice(0,2).includes(o.id)))][part];
  if(part===0&&scope)rows=rows.filter(o=>scope==='debate'?A.facts[o.id]?.views?.length:scope==='wait'?!A.facts[o.id]:A.facts[o.id]);
  let items=rows.filter(o=>(A.matchText(o)+' '+[s.tags[o.id],s.notes[o.id]].join(' ').toLowerCase()).includes(query.toLowerCase()));
  root.querySelector('#libList').innerHTML=`<small class="hint">${items.length} ${t('条记录','records')}</small>`+items.map(o=>`<button class="entry ${current===o?'sel':''}" data-rec="${o.id}"><small>${dates(o)}</small>${name(o)}</button>`).join('')
 }
 function draw(){
  s.lastRecord=current.id;
  root.innerHTML=`<div class="library"><header class="row"><h2>${t('历史图志库','Library')}</h2>${groups.map((g,i)=>button('group:'+i,b(g),i===part?'primary':'')).join('')}</header>
  <div class="libgrid"><aside><input type="search" value="${E(query)}" placeholder="${t('检索名称、主题与笔记','Search records & notes')}">${part===0?`<div class="evTools">${['','fact','debate','wait'].map((code,j)=>button('scope:'+code,t(['全部','已核片段','观点对读','待核'],['All','Checked','Views','Pending'])[j],scope===code?'primary':'')).join('')}</div>`:''}<div id="libList"></div></aside>
  <section><div class="row"><select id="vs"><option value="">${t('选择对比档案','Compare a record')}</option>${opt([A.events,A.people,A.polities][group(current)].filter(o=>o!==current),compare)}</select>
  <select id="format"><option>docx</option><option>pdf</option><option>csv</option><option>json</option><option>html</option></select>${button('export',t('导出','Export'))}</div>
  <div class="readers">${part===4?timeline():part===5?`<article><h2>${t('因果解释图','Causal links')}</h2>${button('edge',t('添加解释','Add interpretation'))}${[...A.links,...s.edges].map(([a,c,z,e],i)=>`<div class="branch">${link(ref(a))} → ${link(ref(c))}<p>${i<A.links.length?t('教学推断','Teaching inference'):t('个人推断','Personal')+button('remove:'+(i-A.links.length),'×')} · ${E(t(z,e))}</p></div>`).join('')}</article>`:column(current)+(compare?column(compare):'')}</div></section></div></div>`;
  list();root.querySelector('input[type=search]').oninput=e=>{query=e.target.value;list()};
  root.querySelector('#vs').onchange=e=>{compare=ref(e.target.value);if(part>3)part=group(current);draw()};
  root.querySelectorAll('[data-note]').forEach(x=>x.oninput=()=>{s.notes[x.dataset.note]=x.value;A.save()});
  root.querySelectorAll('[data-tag]').forEach(x=>x.onchange=()=>{s.tags[x.dataset.tag]=x.value;A.save();draw()});
  let f=root.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();if(+f[0].value){s.lines.push({year:+f[0].value,title:f[1].value});draw()}};
  A.save()
 }
 root.onclick=e=>{
  let el=e.target.closest('button');if(!el)return;
  let d=el.dataset;
  if(d.path)return A.openPath(el);
  if(d.rec){scope='';current=ref(d.rec);compare=null;part=group(current);query='';return draw()}
  if(!d.action)return;
  let [k,id]=d.action.split(':');
  if(k==='scope'){scope=id;draw();return}
  if(k==='group'){scope='';part=+id;query='';compare=null;if(part<4)current=[A.events,A.people,A.polities,s.star.map(ref).filter(Boolean)][part][0]||current}
  if(k==='locate')return A.go('map',id);
  if(k==='star')s.star=s.star.includes(id)?s.star.filter(x=>x!==id):[...s.star,id];
  if(k==='unlink')s.track=s.track.filter(x=>x!==id);
  if(k==='del')s.lines.splice(+id,1);
  if(k==='remove')s.edges.splice(+id,1);
  if(k==='add'){if(!s.track.includes(id))s.track.push(id);part=4}
  if(k==='edge')return A.modal(t('个人因果推断','Personal hypothesis'),`<form><select>${opt(A.all,current)}</select> → <select>${opt(A.all)}</select><p><textarea required placeholder="${t('解释机制和证据','Mechanism & evidence')}"></textarea></p><button class="primary">${t('保存','Save')}</button></form>`,p=>{let f=p.querySelector('form');f.onsubmit=e=>{e.preventDefault();if(f[0].value===f[1].value)return;let txt=f[2].value;s.edges.push([f[0].value,f[1].value,txt,txt]);p.close();draw()}});
  if(k==='export')return A.exportFile('History-Atlas',[[t('个人研究记录','My research')],...Array.from(root.querySelectorAll('article')).map(x=>[x.innerText,x.querySelector('textarea')?.value||''])],root.querySelector('#format').value);
  draw()
 };
 draw()
};
})();
