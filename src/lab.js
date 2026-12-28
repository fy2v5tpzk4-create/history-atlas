(()=>{
const A=AT,{b,t,esc:E,icon:I}=A;
A.renderLab=(root,mode,id)=>{
 const items=A.sources, find=k=>items.find(x=>x.id===k);
 const prior=A.state.lab, s=A.state.lab=prior&&typeof prior==='object'&&!Array.isArray(prior)?prior:{};
 for(let key of ['notes','marks','pairs','review']) if(!s[key]||typeof s[key]!=='object'||Array.isArray(s[key])) s[key]={};
 if(items.length<2)return;
 s.a=find(id)?.id||find(s.a)?.id||items[0].id;
 if(!find(s.b)||s.a===s.b)s.b=items.find(x=>x.id!==s.a).id;
 let dual=s.dual=s.dual!==false, side='a';
 const active=()=>[find(s.a),...(dual?[find(s.b)]:[])];
 const $=q=>root.querySelector(q), txt=v=>typeof v==='string'?v:'';
 const prompts=[
  t('来源与处境 · 谁在何种限制下制作资料？','Origin and context · What constraints shaped its creation?'),
  t('目的与受众 · 作者希望谁改变想法或采取行动？','Audience and purpose · Whose actions or views might the author seek to change?'),
  t('立场与偏见 · 哪些措辞或图像反映了作者的利益？','Position and bias · Which words or visual choices suggest an interest?'),
  t('可靠性 · 对于哪一个具体问题，它能提供有力证据？','Reliability · For which precise question is this useful evidence?'),
  t('局限与互证 · 谁的视角缺席？还需什么独立证据？','Limits and checks · Whose voice is missing? What independent evidence is needed?')
 ];
 const marks=k=>Array.isArray(s.marks[k])?s.marks[k].filter(v=>txt(v)&&v.length<=90).slice(0,30):[];
 const annotated=k=>txt(s.notes[k])||marks(k).length||prompts.some((_,i)=>txt(s.review[k+'-'+i]));
 const opt=(key,name)=>'<select data-filter="'+key+'" aria-label="'+name+'"><option value="">'+name+'</option>'+[...new Set(items.map(x=>b(x[key])))].map(v=>'<option>'+E(v)+'</option>').join('')+'</select>';
 const fmt=x=>x.image?t('影像','Image'):x.quote?t('原文节选','Excerpt'):t('提要','Abstract');
 root.innerHTML=`<div class="ha-lab">
  <aside>
   <div class="lab-top"><div class="lab-row"><h2>${t('史料研究室','Source lab')}</h2><span class="eyebrow" id="lab-count"></span></div>
   <input type="search" placeholder="${t('标题、作者、年份、正文…','Title, author, year, text…')}">
   ${opt('theme',t('全部专题','All topics'))}
   <div class="lab-row">${opt('type',t('全部类型','All types'))}
    <select data-filter="format" aria-label="${t('载体','Format')}"><option value="">${t('全部载体','All formats')}</option><option value="image">${t('影像','Images')}</option><option value="quote">${t('原文','Excerpts')}</option><option value="abstract">${t('仅提要','Abstract only')}</option><option value="notes">${t('有笔记','Annotated')}</option></select>
   </div></div>
   <div id="lab-list"></div>
  </aside>
  <section id="lab-desk">
   <div class="lab-row lab-tools">
    <div class="lab-row" id="lab-switch"></div>
    <div class="lab-row"><select id="lab-format" aria-label="${t('导出格式','Export format')}"><option value="docx">Word</option><option value="pdf">${t('打印 PDF','Print PDF')}</option><option value="json">JSON</option><option value="csv">CSV</option><option value="html">HTML</option></select><button data-act="export">${t('导出本页','Export page')}</button></div>
   </div>
   <div id="lab-pages"></div><div id="lab-pair"></div>
  </section></div>`;
 const search=$('input[type=search]');search.setAttribute('aria-label',search.placeholder);
 function list(){
  const q=search.value.trim().toLowerCase(), filters=[...root.querySelectorAll('[data-filter]')];
  const hits=items.filter(x=>filters.every(el=>{
   const v=el.value,k=el.dataset.filter;
   if(!v)return true;
   if(k!=='format')return b(x[k])===v;
   if(v==='notes')return !!(annotated(x.id));
   return v==='abstract'?!x.image&&!x.quote:!!x[v];
  })&&(!q||[x.id,x.year,...x.author,...x.title,...x.body,x.quote,x.source,...x.theme,txt(s.notes[x.id])].join(' ').toLowerCase().includes(q))).sort((x,y)=>x.year-y.year);
  $('#lab-count').textContent=hits.length+' / '+items.length;
  $('#lab-list').innerHTML=hits.map(x=>`<button data-pick="${x.id}" class="${x.id===s[side]?'selected':''}">
   <span>${x.year} · ${b(x.type)} ${annotated(x.id)?' ✎':''}</span><b>${s.a===x.id?'A':dual&&s.b===x.id?'B':fmt(x)}</b>
   <strong>${E(b(x.title))}</strong></button>`).join('')||'<p>'+t('请更换筛选条件','Try different filters')+'</p>';
 }
 function tag(text,id){
  const words=marks(id).sort((x,y)=>y.length-x.length);
  if(!words.length)return E(text);
  // Literal matching, never include user terms in markup or executable patterns.
  let i=0,res='';
  while(i<text.length){
   const match=words.find(w=>text.startsWith(w,i));
   res+=match?'<mark>'+E(match)+'</mark>':E(text[i]);
   i+=match?.length||1;
  }return res;
 }
 function card(x,i){
  const k=x.id;
  return `<article data-source="${k}">
    <div class="lab-row"><span class="eyebrow">${i?'B':'A'} · ${x.year} · ${b(x.type)}</span><small>№ ${k.slice(1).padStart(3,'0')}</small></div>
    <h2>${E(b(x.title))}</h2><div class="hint">${E(b(x.author))} · ${E(x.date)} · ${b(x.theme)}</div>
    <div class="proof"><b>${t('出处与引用范围','Reference & scope')}</b><br>${E(x.source)}<br>${E(A.scope(x))}</div>
    <small class="hint">${t('权利提示 · 馆藏说明不构成全球再分发授权。','Rights · A collection notice is not a worldwide licence.')}</small>
    ${x.image?`<button class="lab-img" data-act="zoom"><img src="${x.image}" alt="${E(b(x.title))}"><span>${I('search',14)} ${t('放大影像','Enlarge')}</span></button>`:''}
    ${x.caution?'<p class="lab-caution">'+t('此处保留历史原文中的歧视性表达，供批判分析。','Historical language of discrimination is preserved for critical study.')+'</p>':''}
    ${x.quote?`<div class="lab-caption">${t('英文原文节选','English excerpt')}</div><blockquote lang="en">${tag(x.quote,k)}</blockquote>`:''}
    <div class="lab-caption">${t('编者摘要 · 非引文','Editorial summary · paraphrase')}</div>
    <p class="lab-summary">${tag(b(x.body),k)}</p>
    <form class="lab-row"><input maxlength="90" placeholder="${t('输入正文关键词','Word from text')}" required><button>${t('标注','Mark')}</button><button type="button" data-act="cite">${t('引用到笔记','Cite in notes')}</button></form>
    <div class="lab-tags">${marks(k).map((w,i)=>'<button data-act="remove" data-n="'+i+'">'+E(w)+' ×</button>').join('')}</div>
    <details class="lab-meta"><summary>${t('背景、用途与出处','Context, purpose and provenance')}</summary>
    <dl>${[['context',t('专题背景','Context')],['audience',t('推定受众','Likely audience')],['purpose',t('推定用途','Likely purpose')],['source',t('查证线索','Reference')],['rights',t('使用说明','Reuse')]].map(([key,label])=>'<dt>'+label+'</dt><dd>'+E(b(x[key]))+'</dd>').join('')}</dl></details>
    <details><summary>${t('推断 · 两种解读','Inference · competing readings')}</summary>
     <p class="hint">${t('专题假说，非作者原话。哪些证据支持或削弱它们？','Topic hypotheses, not quotations. Which evidence supports or weakens them?')}</p>
     <ol>${x.views.map(v=>'<li>'+E(b(v))+'</li>').join('')}</ol></details>
    <details class="lab-guide"><summary>${t('史料分析练习','Guided source evaluation')}</summary>
     <p class="hint">${x.quote||x.image?t('请以原文或图像为依据。推断需注明理由。','Ground your response in the original text or image and justify inferences.'):t('此项仅有编者提要。请先核对原作再分析其措辞。','Abstract only. Check the original before interpreting its wording.')}</p>
     ${prompts.map((label,i)=>`<label>${label}<textarea rows="3" data-review="${k}-${i}">${E(txt(s.review[k+'-'+i]))}</textarea></label>`).join('')}
    </details>
    ${A.paths(x)}
    <h3>${t('证据笔记','Evidence notes')}</h3>
    <p class="hint">${b(x.prompt)}</p>
    <textarea data-note="${k}" rows="5" placeholder="${t('评价来源、目的、时代背景、偏见、可靠性与局限，列出待互证内容。','Evaluate origin, purpose, context, bias, reliability and limits. What needs corroboration?')}">${E(txt(s.notes[k]))}</textarea>
   </article>`;
 }
 const pairKey=()=>s.a+'_'+s.b;
 function switcher(){
  $('#lab-switch').innerHTML='<button data-act="toggle">'+I('split')+' '+(dual?t('单篇阅读','Single view'):t('并排比较','Compare'))+'</button>'+(dual?['a','b'].map(v=>'<button data-act="'+v+'" class="'+(v===side?'primary':'')+'">'+t('选取 ','Select ')+v.toUpperCase()+'</button>').join(''):'');
 }
 function paint(){
  switcher();list();
  $('#lab-pages').innerHTML=active().map(card).join('');
  $('#lab-pair').innerHTML=dual?`<h3>${t('对读结论','Synthesis')}</h3><textarea rows="4" data-pair placeholder="${t('两份资料在哪些方面相互印证？分歧来自立场、年代还是体裁？','Where do these sources agree? Could differences arise from position, timing or genre?')}">${E(txt(s.pairs[pairKey()]))}</textarea>`:'';
 }
 function redraw(el,x){
  const next=document.createElement('div');
  next.innerHTML=card(x,x.id===s.b?1:0);
  el.querySelectorAll('details').forEach((d,i)=>next.querySelectorAll('details')[i].open=d.open);
  el.replaceWith(next.firstElementChild);
  list();A.save();
 }
 function cite(x){
  const ref=[b(x.author),x.id,b(x.title),x.date,x.source,A.scope(x)].join(' · ');
  return ref+'\n'+(x.quote?t('原文节选','Excerpt')+'\n'+x.quote:t('编者提要，非引文','Editorial abstract, not a quotation')+'\n'+b(x.body));
 }
 function output(){
  let rows=[[t('项目','Field'),t('内容','Entry')]];
  active().forEach((x,i)=>rows.push([i?'B':'A',cite(x)],[t('授权','Reuse'),b(x.rights)],[t('标注','Marks'),marks(x.id).join(' · ')],[t('笔记','Notes'),txt(s.notes[x.id])],...prompts.map((label,j)=>[label,txt(s.review[x.id+'-'+j])]).filter(row=>row[1])));
  if(dual)rows.push([t('对读结论','Synthesis'),txt(s.pairs[pairKey()])]);
  A.exportFile('Atlas-'+active().map(x=>x.id).join('-'),rows,$('#lab-format').value);
 }
 function zoom(x){
  const dlg=document.createElement('dialog');
  dlg.className='lab-zoom';
  dlg.innerHTML=`<div class="lab-row"><strong>${E(b(x.title))}</strong><span><button aria-label="−">−</button> <button>+</button> <button aria-label="Close">×</button></span></div><div><img alt="${E(b(x.title))}" src="${x.image}"></div>`;
  root.append(dlg);dlg.onclose=()=>dlg.remove();
  let z=100;
  dlg.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{if(i===2)return dlg.close();z=Math.max(50,Math.min(500,z+(i?50:-50)));dlg.querySelector('img').style.width=z+'%'});
  dlg.showModal();
 }
 search.oninput=list;
 root.querySelectorAll('[data-filter]').forEach(el=>el.onchange=list);
 root.oninput=e=>{
  const el=e.target;
  if(el.matches('textarea[data-note]'))s.notes[el.dataset.note]=el.value;
  else if(el.matches('[data-review]'))s.review[el.dataset.review]=el.value;
  else if(el.matches('[data-pair]'))s.pairs[pairKey()]=el.value;
  else return;
  A.save();list();
 };
 root.querySelector('.ha-lab').onsubmit=e=>{
  e.preventDefault();const el=e.target.closest('article'),k=el.dataset.source,x=find(k),word=e.target.querySelector('input').value.trim();
  if(!word||![x.quote,b(x.body)].some(str=>str&&str.includes(word)))return A.toast(t('请输入正文中的原词，区分大小写','Use an exact match from the text, including case'));
  if(marks(k).length>=30)return A.toast(t('每份资料最多标注 30 处','Up to 30 terms per source'));
  s.marks[k]=[...new Set([...marks(k),word])];redraw(el,x);
 };
 root.onclick=e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.dataset.path)return A.openPath(el);
  const act=el.dataset.act,pick=el.dataset.pick;
  if(pick){
   if(pick===s[side==='a'?'b':'a'])[s.a,s.b]=[s.b,s.a];else s[side]=pick;
   paint();$('#lab-desk').scrollTop=0;A.save();return;
  }
  if(act==='a'||act==='b'){side=act;switcher();list();return}
  if(act==='toggle'){side='a';dual=s.dual=!dual;paint();A.save();return}
  if(act==='export')return output();
  const page=el.closest('article');if(!page)return;
  const k=page.dataset.source,x=find(k);
  if(act==='zoom')zoom(x);
  if(act==='remove'){s.marks[k]=marks(k).filter((_,i)=>i!==Number(el.dataset.n));redraw(page,x)}
  if(act==='cite'){const note=page.querySelector('[data-note]');note.value+=(note.value?'\n':'')+cite(x)+'\n';note.dispatchEvent(new Event('input',{bubbles:true}));note.focus();note.scrollIntoView({block:'nearest'})}
 };
 paint();
 const chosen=$('#lab-list .selected');
 if(chosen){$('#lab-list').scrollTop=Math.max(0,chosen.offsetTop-55);$('#lab-list').scrollLeft=Math.max(0,chosen.offsetLeft-20)}
};
})();
