(()=>{
 const A=AT,{t,b,esc:E,icon:I}=A,$=s=>document.querySelector(s);
 A.modes={map:['地形图','Physical map'],sim:['文明演变','Society'],decision:['决策挑战','Decisions'],sandbox:['沙盒','Sandbox'],exam:['自建课程','My courses'],scene:['3D 场景','3D']};
 A.records=A.scenes;
 A.refs=new Map(A.records.map(o=>[o.id,o]));
 A.matchText=o=>[o.id,o.year,...o.title,...o.period].join(' ').toLowerCase();
 A.jump=o=>A.go('scene',o.id);
 let clear;
 A.go=(m,id)=>{
  if(!Object.hasOwn(A.modes,m))m='map';
  $('#pop').close(); if(typeof clear==='function')clear();clear=null;
  let s=A.state;s.mode=m;
  document.documentElement.dataset.theme=s.theme==='dark'?'dark':'light';document.documentElement.lang=t('zh-CN','en');
  $('#head').innerHTML='<button class="brand" onclick="AT.go(\'map\')"><svg width="33" height="35" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" stroke="#d8bb7e" stroke-width="1.4" fill="none"/><path fill="#ebcd8a" d="M20 0l3 16 15 4-15 3-3 17-3-17-15-3 15-4z"/><path fill="#103936" d="M20 7l2 12-2 1-2-1zM20 33V20l2 1z"/></svg> History Atlas</button><nav>'+Object.entries(A.modes).map(([k,v])=>'<button data-go="'+k+'" class="'+(m===k?'active':'')+'">'+I(k)+b(v)+'</button>').join('')+'</nav><div class="sys"><button id="find" title="'+t('搜索','Search')+'">'+I('search',21)+'</button><button id="lang">'+t('EN','中文')+'</button><button id="settings" title="'+t('设置与存档','Settings and saves')+'">'+I('settings',21)+'</button></div>';
  $('#head nav').onclick=e=>{let el=e.target.closest('button');if(el)A.go(el.dataset.go)};
  $('#head nav .active').scrollIntoView({block:'nearest',inline:'nearest'});
  $('#find').onclick=search;$('#settings').onclick=settings;$('#lang').onclick=()=>{s.lang=t('en','zh');A.go(m,m==='scene'?s.scene?.id:undefined)};
  let r=$('#root');r.replaceChildren();r.scrollTop=0;r.onclick=null;r.onchange=null;r.oninput=null;r.className='';
  let render=({map:A.renderMap,scene:A.renderScene,exam:A.renderExam})[m]||A.renderSim;
  try{clear=render(r,m,id);A.save()}catch(err){console.error(err);r.textContent=t('加载失败，请在设置中恢复存档。','Loading failed. Restore a save via settings.')}
 };
 function search(){
  A.modal(t('搜索图志','Search the atlas'),'<input type="search" autofocus placeholder="'+t('年份或三维场景…','Year or 3D scene…')+'"><div class="records"></div>',p=>{
   let q=p.querySelector('input'),list=p.querySelector('.records');
   q.oninput=()=>{let v=q.value.trim().toLowerCase(),n=Number(v), valid=Number.isInteger(n)&&n&&n>=-10000&&n<=2100;
    list.innerHTML=(valid?'<button class="primary" data-jump="'+n+'">'+t('定位年份 ','Go to ')+A.year(n)+'</button>':'')+A.records.filter(o=>A.matchText(o).includes(v)).sort((a,c)=>Number(c.id===v)-Number(a.id===v)).slice(0,80).map(o=>'<button data-id="'+E(o.id)+'">'+E(b(o.title))+' <small>'+E(A.year(o.year||o.start||''))+'</small></button>').join('')||t('无结果','No matches');
   };q.oninput();q.onkeydown=e=>{if(e.key==='Enter')list.firstElementChild?.click()};
   list.onclick=e=>{let x=e.target.closest('button');if(!x)return;if(x.dataset.jump){A.state.year=+x.dataset.jump;A.go('map')}else A.jump(A.refs.get(x.dataset.id))}
  })
 }
 function settings(){
  let h=A.storage(),s=A.state;
  A.modal(t('设置与存档','Settings & saves'),'<div class="row"><button id="theme">'+t('切换深浅主题','Switch theme')+'</button><button id="wide">'+t('全屏','Full screen')+'</button></div><hr><b>'+t('本机存档','Local saves')+'</b><p class="hint">'+(h.conflict?t('冲突，写入已暂停。请导出副本。','Conflict. Writes paused. Export a copy.'):h.durable?t('自动保存已开启。移动文件或清理浏览器前请导出。','Autosave on. Export before moving files or clearing storage.'):t('存储不可用，请导出。','Storage unavailable. Export manually.'))+'</p><div class="row">'+[1,2,3].map(i=>'<button class="'+(i==h.slot?'primary':'')+'" data-slot="'+i+'">'+t('档位 ','Slot ')+i+'</button>').join('')+'<button id="bak">'+t('恢复上一快照','Previous snapshot')+'</button></div><p><button id="exp">'+t('导出 JSON','Export JSON')+'</button> <button id="imp">'+t('导入到当前档','Import into this slot')+'</button><input hidden type="file" accept=".json"></p><details id="paste"><summary>'+t('无法读取文件？粘贴 JSON 存档','Cannot read a file? Paste a JSON save')+'</summary><textarea aria-label="JSON" style="width:100%" maxlength="4000000" rows="4"></textarea><button id="restoreText">'+t('从文本导入','Import pasted text')+'</button></details><small id="saveError" role="alert"></small><hr><small>History Atlas '+A.version+' · '+t('公开源码版 · 无内置史料','Public source · no archived materials')+'</small><details><summary>'+t('地图与第三方许可','Map and third-party credits')+'</summary><p>Natural Earth · land & shaded relief · public domain<br>Three.js · MIT</p></details>',p=>{
   p.querySelector('#theme').onclick=()=>{s.theme=s.theme==='dark'?'light':'dark';A.go(s.mode)};
   p.querySelector('#wide').onclick=()=>{p.close();if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>A.toast(t('设备不支持','Unavailable')));else A.toast(t('可使用地图沉浸模式','Use map focus mode'))};
   p.querySelectorAll('[data-slot]').forEach(x=>x.onclick=()=>{h.load(x.dataset.slot);A.go(A.state.mode)});
   p.querySelector('#bak').onclick=()=>{if(!h.durable||!localStorage.getItem('history-atlas.public.v2.'+h.slot+'.bak'))return A.toast(t('没有备份','No backup'));h.load(h.slot,true);A.go(A.state.mode)};
   p.querySelector('#exp').onclick=()=>A.download('History-Atlas-Public-'+h.slot+'.json',JSON.stringify(h.snapshot()),'application/json');
   let input=p.querySelector('input');p.querySelector('#imp').onclick=()=>input.click();
   const failure=message=>{p.querySelector('#saveError').textContent=message};
   input.onchange=async()=>{
     const f=input.files[0];if(!f)return;
     input.value='';
     if(f.size>4000000)return failure(t('文件超过 4 MB','File exceeds 4 MB'));
     try{restore(await f.text())}
     catch{p.querySelector('#paste').open=true;failure(t('浏览器无法读取该文件。可打开 JSON 后复制全文粘贴。','File read failed. Open your JSON and paste its full text.'))}
   };
   p.querySelector('#restoreText').onclick=()=>restore(p.querySelector('#paste textarea').value);
   function restore(text){try{
     if(new Blob([text]).size>4000000)throw Error();
     let raw=JSON.parse(text,(k,v)=>{if(['__proto__','prototype','constructor'].includes(k))throw Error();return v});
     let d=h.migrate(raw);
     if(/[<>]/.test(JSON.stringify(d)))throw Error();
     if(confirm(t('将替换当前档位，继续？','Replace this slot?'))){A.state=d;A.go(d.mode)}
    }catch{failure(t('无效或不兼容的存档','Invalid or incompatible save'))}}
  })
 }
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();search()}});
 A.go(A.state.mode)
})();
