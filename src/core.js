'use strict';
window.AT={events:[],people:[],polities:[],sources:[],scenes:[],version:'0.9.0-rc.1'};
(()=>{
 const A=AT, $=s=>document.querySelector(s);
 const blank=()=>({lang:'zh',year:1914,mode:'map',star:[],notes:{},pins:[],lines:[],theme:'light',speed:2});
 const key='history-atlas.public.v2.', tab=Math.random().toString(36).slice(2);
 let slot='1',rev=0,durable=true,conflict=false,tm;
 const t=A.t=(z,e)=>A.state.lang==='en'?e:z;
 A.b=a=>Array.isArray(a)?t(...a):String(a??'');
 A.year=n=>n<0?t('前'+(-n),(-n)+' BCE'):String(n);
 const E=A.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 A.toast=s=>{let el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>el.classList.remove('show'),3200)};
 A.download=(name,v,mime)=>{let a=document.createElement('a');a.href=URL.createObjectURL(v instanceof Blob?v:new Blob([v],{type:mime||'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
 function migrate(o){
   if(o?.schema===1&&o.data){o={schema:2,data:{...o.data,lang:o.data.language||'zh',star:o.data.favorites||[]}}}
   let d=o?.data;if(o?.schema!==2||!d||typeof d!=='object'||!Number.isInteger(d.year)||!d.year||d.year< -10000||d.year>2100||!['zh','en'].includes(d.lang))throw Error('Invalid save');
   for(let k of ['pins','lines','star','track','edges','layers'])if(d[k]!=null&&!Array.isArray(d[k]))throw Error(k);
   const pair=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite)&&Math.abs(v[0])<=180&&Math.abs(v[1])<=90;
   if(d.view&&(!Array.isArray(d.view)||d.view.length!==3||!pair(d.view.slice(0,2))||!Number.isFinite(d.view[2])||d.view[2]<5||d.view[2]>395))throw Error('camera');
   if(d.pins?.some(p=>!pair(p.loc)||!Number.isInteger(p.y)||typeof p.text!=='string')||d.lines?.some(p=>!Number.isInteger(p.year)||typeof p.title!=='string'||p.id!=null))throw Error('annotations');
   if(d.speed!=null&&![0,1,2,3,4].includes(d.speed))throw Error('speed');
   if(d.edges?.some(a=>!Array.isArray(a)||a.length!==4||!a.every(x=>typeof x==='string')))throw Error('graph');
   if(d.layers?.some(x=>!Number.isInteger(x)||x<0||x>12))throw Error('layer');
   for(let k of ['notes','tags','exam','lab','sim'])if(d[k]!=null&&(typeof d[k]!=='object'||Array.isArray(d[k])))throw Error(k);
   if(d.exam&&(!Array.isArray(d.exam.custom)||!Array.isArray(d.exam.courses)||!Array.isArray(d.exam.log)||!d.exam.answers))throw Error('exam');
   if(o.edition!=='public'||d.inquiries||d.lab)throw Error('Wrong edition');
   return {...blank(),...d}
 }
 function load(id,backup=false){
   let s;conflict=false;slot=id;rev=0;
   try{
    let raw=localStorage.getItem(key+slot);let p=JSON.parse(raw);rev=p?.rev||0;
    if(backup)p=JSON.parse(localStorage.getItem(key+slot+'.bak'));
    if(p)s=migrate(p);
   }catch{
    try{s=migrate(JSON.parse(localStorage.getItem(key+slot+'.bak')));conflict=true}catch{durable=false}
   }
   A.state=s||blank()
 }
 load(slot);
 const snapshot=()=>({schema:2,edition:'public',data:A.state,rev:rev+1,tab});
 A.save=()=>{
   if(!durable||conflict)return;
   try{
    let k=key+slot,raw=localStorage.getItem(k),old=JSON.parse(raw);
    if(old&&old.rev!==rev&&old.tab!==tab){conflict=true;A.toast(t('存档冲突，已停止写入。请导出。','Save conflict. Export your copy.'));return}
    if(old&&JSON.stringify(old.data)===JSON.stringify(A.state))return;
    let next=JSON.stringify(snapshot());if(raw)localStorage.setItem(k+'.bak',raw);
    localStorage.setItem(k,next);rev++;
   }catch{durable=false;A.toast(t('本地写入失败，请导出存档','Storage unavailable. Export your save.'))}
 };
 window.addEventListener('storage',ev=>{if(ev.key===key+slot){conflict=true;A.toast(t('其他标签修改了存档，写入已暂停','Another tab changed this save. Writes paused.'))}});
 A.storage=()=>({slot,durable,conflict,load,migrate,snapshot});
 A.modal=(title,body,fn)=>{
   let p=$('#pop');p.innerHTML='<div class="pophead"><strong>'+E(title)+'</strong><button aria-label="Close" onclick="this.closest(\'dialog\').close()">×</button></div>'+body;if(!p.open)p.showModal();fn?.(p)
 };
 A.icons={
  map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17M15 5v17',sim:'M3 20V10m6 10V4m6 16V8m6 12V2',decision:'M5 22V3m0 1c5-5 10 5 15 0v10c-5 5-10-5-15 0',sandbox:'M12 2l10 6v9l-10 6-10-6V8zM2 8l10 6 10-6M12 14v9M7 5l10 6',lab:'M3 3h14v7M3 3v18h8m-4-13h6m-6 5h3m10 1a4 4 0 1 1-8 0 4 4 0 1 1 8 0m-1 3 4 5',exam:'M1 9l11-6 11 6-11 6zM5 12v6q7 6 14 0v-6m3-2v8',library:'M3 3h4v18H3zM10 3v18m3-17 4-1 5 17-4 1z',search:'M16 16l6 6m-4-12a8 8 0 1 1-16 0 8 8 0 1 1 16 0',settings:'M2 6h5m4 0h11M2 18h10m4 0h6M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0m5 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',pin:'M12 22C9 18 4 13 4 9a8 8 0 0 1 16 0q0 4-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',ruler:'M2 17 17 2l5 5-15 15zM6 13l2 2m2-6 2 2m2-6 2 2',split:'M2 3h20v18H2zM12 3v18',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',left:'M14 6l-6 6 6 6',right:'M10 6l6 6-6 6',area:'M2 10l9-7 10 6-3 12-13-2z',next:'M5 5l10 7-10 7zM19 5v14',prev:'M19 5 9 12l10 7zM5 5v14',star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z'
 };
 A.icons.scene=A.icons.sandbox;A.icons.inquiry='M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15';
 A.icon=(n,w=18)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+A.icons[n]+'"/></svg>';
})();
