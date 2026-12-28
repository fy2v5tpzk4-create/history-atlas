(()=>{
 const A=AT,{t,b,year:Y,esc:E,icon:I}=A;
 const relief=new Image();relief.src=A.relief;
 const land=A.land.features.map(({geometry})=>{
   const path=new Path2D();
   for(const ring of geometry.coordinates){
     ring.forEach(([lon,lat],i)=>i?path.lineTo(lon,lat):path.moveTo(lon,lat));
     path.closePath();
   }
   return {path}
 });
 const periods=[[-8000,'早期聚落','Early settlements'],[-3000,'古代文明','Early civilizations'],[-500,'古典时代','Classical era'],[500,'中世纪','Medieval worlds'],[1400,'文艺复兴','Renaissance'],[1492,'跨洋交流与殖民','Oceanic exchange'],[1783,'工业与革命','Industry & revolution'],[1878,'帝国与殖民','Age of empires'],[1914,'第一次世界大战','First World War'],[1920,'两次大战之间','Interwar years'],[1939,'第二次世界大战','Second World War'],[1945,'冷战与非殖民化','Cold War & decolonisation'],[1991,'现代国际关系','Global relations']];
 const regions=[[0,15,360,'全球','World'],[23,47,83,'欧洲与地中海','Europe & Mediterranean'],[94,32,138,'亚洲','Asia'],[18,4,113,'非洲','Africa'],[-93,14,174,'美洲','Americas'],[139,-21,100,'大洋洲','Oceania']];
 const yearsel=(ys,y)=>ys.map(x=>`<option value="${x}" ${x===y?'selected':''}>${Y(x)}</option>`).join('');
 const clamp=(a,x,z)=>Math.min(z,Math.max(a,x)), dist=(a,c)=>{let r=Math.PI/180,h=Math.sin((a[1]-c[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(c[1]*r)*Math.sin((a[0]-c[0])*r/2)**2;return 12742*Math.asin(Math.sqrt(Math.min(1,h)))};
 const area=pts=>Math.abs(pts.reduce((s,p,i)=>{let q=pts[(i+1)%pts.length],r=Math.PI/180;return s+((q[0]-p[0]+540)%360-180)*r*(2+Math.sin(p[1]*r)+Math.sin(q[1]*r))},0))*6371**2/2;
 A.measure={area,dist};
 A.renderMap=(root,mode,id)=>{
 let s=A.state,$=q=>root.querySelector(q);
 let playing,dragging=false,tool='',measure=[],compare=false,other=1920,focus=false,raf=0;
 const years=periods.map(p=>p[0]);
 let view=s.view||[20,44,innerWidth<700?55:118],left=innerWidth>=860,right=innerWidth>=1090;
 const btn=(k,i,label,cls='')=>`<button class="${cls}" data-do="${k}" title="${label}" aria-label="${label}">${I(i)}</button>`;
 const period=()=>periods.filter(x=>s.year>=x[0]).at(-1)||periods[0];
 function mount(){
 root.innerHTML=`<div class="atlas">
 <div class="chrono">
 <div class="row">${btn('prev','prev',t('上一节点','Previous'))}<button id="play" data-do="play" aria-label="Play">▶</button>${btn('next','next',t('下一节点','Next'))}<select id="speed" title="Speed">${['0.5×','1×','2×','4×','8×'].map((x,i)=>`<option ${s.speed===i?'selected':''} value="${i}">${x}</option>`).join('')}</select></div>
 <button id="date" data-do="date"></button>
 <div class="track"><input type="range" id="time" min="0" max="${years.length-1}" aria-label="Timeline"><div>${[0,.2,.4,.6,.8,1].map(f=>{let y=years[Math.round(f*(years.length-1))];return `<button style="left:${f*100}%" data-year="${y}">${Y(y)}</button>`}).join('')}</div></div>
 <button data-do="compare" class="cmp">${I('split')} <span>${t('双屏对比','Compare')}</span></button></div>
 <section class="world">
 <div id="boards"><canvas id="canvas" aria-label="Atlas"></canvas><canvas hidden id="second" aria-label="Comparison"></canvas></div>
 <aside class="tools"></aside><aside class="dossier"></aside>
 <div class="zoombar">${btn('full','full',t('沉浸地图','Focus map'))}<button data-do="plus" aria-label="Zoom in">＋</button><button data-do="minus" aria-label="Zoom out">−</button>${btn('world','globe',t('全球','World'))}${btn('pin','pin',t('标注','Annotate'))}${btn('ruler','ruler',t('测距','Distance'))}${btn('area','area',t('面积','Area'))}</div>
 <div class="mapnote"></div><div class="measure"></div><div class="splitnote"></div><div id="hover" hidden></div>
 </section></div>`;
 $('#time').oninput=e=>{stop();change(years[+e.target.value])};
 $('#speed').onchange=e=>{s.speed=+e.target.value;if(playing){stop();play()}A.save()};
 for(let c of root.querySelectorAll('canvas'))bind(c);
 panel();details();refresh()
 }
 function panel(){
 let el=$('.tools');el.classList.toggle('mini',!left);
 el.innerHTML=left?`<div class="railhead">${I('layers')} ${t('地图探索','Explore')} ${btn('left','left',t('折叠','Fold'))}</div>
 <div class="railbody"><label>${t('历史时期','Historical period')}<select id="period">${periods.map(([y,z,e])=>`<option value="${y}">${t(z,e)}</option>`).join('')}</select></label>
 <label>${t('地理区域','Regions')}<select id="region"><option value="-1">${t('选择视野','Set view')}</option>${regions.map((r,i)=>`<option value="${i}">${t(r[3],r[4])}</option>`).join('')}</select></label>
 <p class="hint">${t('时间轴用于按年标注。此版本只有现代自然地形。','Use the timeline for dated pins. Only modern physical geography is included.')}</p></div>`:btn('left','layers',t('地图探索','Explore'));
 if(!left)return;
 $('#period').value=period()[0];$('#period').onchange=e=>{stop();change(+e.target.value)};
 $('#region').onchange=e=>{let r=regions[+e.target.value];if(r){view=r.slice(0,3);schedule();persist()}};
 }
 function details(){
 let el=$('.dossier');el.classList.toggle('mini',!right);
 if(!right){el.innerHTML=btn('right','library',t('资料','Details'));return}
 let p=period();
 el.innerHTML=`<div class="railhead">${I('clock')} History Atlas · ${A.version} ${btn('right','right',t('折叠','Fold'))}</div>
 <div class="dcontent"><div class="cover"><small>${t('公开源码版','Public source')}</small><h2>${Y(s.year)} · ${t(p[1],p[2])}</h2></div>
 <section class="brief"><b>${t('现代地形 · 无历史疆域','Modern terrain · no historical boundaries')}</b>
 <p>${t('选择年份后，用标注工具在地图上做笔记。双屏仅供对照不同年份的个人标注。','Choose a year and pin a note. Compare your own dated pins in split view.')}</p>
 <p>${t('此快照未附史料、历史档案、预置课程或答案。模拟数值和三维示意不能用作史实证据。','This snapshot omits documents, historical records, prepared lessons and keys. Simulations and 3D illustrations are not historical evidence.')}</p></section></div>`
 }
 function refresh(){
 $('#date').innerHTML=Y(s.year)+' <small>⌄</small>';
 $('#time').value=years.reduce((j,y,i)=>Math.abs(y-s.year)<Math.abs(years[j]-s.year)?i:j,0);
 if($('#period'))$('#period').value=period()[0];
 $('#hover').hidden=true;
 $('.mapnote').innerHTML=`<button data-do="credits"><b>${t('现代地形 · 无历史疆域','Modern terrain · no historical boundaries')}</b> · Natural Earth ⓘ</button>`;
 $('#second').hidden=!compare;$('.cmp').classList.toggle('on',compare);
 $('.splitnote').innerHTML=compare?`<span>${Y(s.year)} ↔ </span><select aria-label="Compare pins by year" id="other">${yearsel([...new Set([...years,other,...s.pins.map(p=>p.y)])].sort((a,b)=>a-b),other)}</select><span>${t('仅比较标注','Pins only')}</span>`:'';
 if(compare)$('#other').onchange=e=>{other=+e.target.value;$('#hover').hidden=true;schedule()};
 $('.world').className='world '+(left?'hasLeft ':'')+(right?'hasRight ':'')+(compare?'compare ':'')+(focus?'focus':'');
 root.querySelectorAll('.zoombar button').forEach(z=>z.classList.toggle('on',z.dataset.do===tool));
 $('.measure').textContent=tool==='pin'?t('点地图添加标注','Tap to annotate'):tool? (tool==='ruler'?measure.slice(1).reduce((sum,p,i)=>sum+dist(measure[i],p),0).toFixed(1)+' km':area(measure).toFixed(1)+' km²')+' · '+t('点击取点，再按工具退出','Tap to add vertices. Toggle tool to exit.'):'';
 schedule()
 }
 function persist(){s.view=view;A.save()}
 function change(y){
  if(!Number.isInteger(y)||!y||y< -10000||y>2100)return A.toast(t('请输入非零整数年份','Enter a nonzero year'));
  s.year=y;refresh();details();persist()
 }
 function step(d){
 let y=d>0?years.find(x=>x>s.year):years.slice().reverse().find(x=>x<s.year);
 if(y)change(y);else stop()
 }
 function play(){if(!years.some(y=>y>s.year))change(years[0]);playing=setInterval(()=>step(1),[3200,2000,1250,720,380][s.speed]);$('#play').textContent='Ⅱ'}
 function stop(){clearInterval(playing);playing=null;if($('#play'))$('#play').textContent='▶'}
 function source(){
 A.modal(t('地图依据与局限','Map sources and limits'),'<p>Natural Earth · 1:110m land + 1:50m shaded relief · Public domain</p><p>'+t('现代海岸和地形仅供定位。地形不会随年份变化。距离和面积为球面估算。未提供政权、控制区或疆域数据。','Modern coastlines and relief are for orientation and stay fixed across dates. Spherical distances and areas are estimates. Political boundaries and control areas are not included.')+'</p>')
 }
 function zoom(f){view[2]=clamp(5,view[2]*f,395);persist();schedule()}
 root.onclick=e=>{
  let el=e.target.closest('button');if(!el)return;
  let d=el.dataset,k=d.do;
  if(d.year){stop();return change(+d.year)}
  if(!k)return;
  if(k==='play')return playing?stop():play();
  if(['date','credits','prev','next','pin','area','ruler'].includes(k))stop();
  if(k==='prev'||k==='next')return step(k==='prev'?-1:1);
  if(k==='date')return A.modal(t('标注年份','Year for pins'),`<form class="row"><input type="number" value="${s.year}" min="-10000" max="2100" required><button class="primary">${t('跳转','Go')}</button></form><p>${t('公元前用负数。下列年份为时期索引。','Negative years mean BCE. Period index below.')}</p><div class="row">${years.map(y=>`<button data-y="${y}">${Y(y)}</button>`).join('')}</div>`,p=>{p.querySelector('form').onsubmit=e=>{e.preventDefault();change(+p.querySelector('input').value);p.close()};p.querySelectorAll('[data-y]').forEach(n=>n.onclick=()=>{change(+n.dataset.y);p.close()})});
  if(k==='credits')return source();
  if(k==='left'){left=!left;if(left&&innerWidth<860)right=false}
  if(k==='right'){right=!right;if(right&&innerWidth<860)left=false}
  if(k==='full'){focus=!focus;left=right=false;document.getElementById('head').style.display=focus?'none':'';$('.atlas').classList.toggle('immersive',focus)}
  if(k==='compare'){stop();compare=!compare;right=left=false;if(other===s.year)other=s.year===1914?1920:1914}
  if(k==='world'){view=[0,10,366];right=left=false}
  if(k==='plus'||k==='minus')return zoom(k==='plus'?.75:1.35);
  if(['pin','ruler','area'].includes(k)){tool=k===tool?'':k;measure=[]}
  persist();panel();details();refresh()
 };


 const projection=c=>{
  let w=c.clientWidth,h=c.clientHeight,scale=w/view[2],sy=scale*1.24;
  let x=w/2-view[0]*scale,z=h/2+view[1]*sy;
  return {w,h,scale,sy,x,z,screen:([a,d])=>[a*scale+x,z-d*sy],geo:([a,d])=>[(a-x)/scale,(z-d)/sy]}
 };
 function draw(c,y){
  let {w,h,scale,sy,x,z,screen,geo}=projection(c);if(!w||!h)return;
  let px=Math.min(2,devicePixelRatio),g=c.getContext('2d');
  if(c.width!==Math.round(w*px)||c.height!==Math.round(h*px)){c.width=Math.round(w*px);c.height=Math.round(h*px)}
  let transform=()=>g.setTransform(px,0,0,px,0,0);
  transform();g.fillStyle='#bbd4d2';g.fillRect(0,0,w,h);
  function line(pts,col,width=1,dash=[]){
   g.beginPath();for(let p of pts)g.lineTo(...p);g.setLineDash(dash);g.strokeStyle=col;g.lineWidth=width;g.stroke();g.setLineDash([])
  }
  for(let i=-180;i<=180;i+=view[2]<60?5:15)line([screen([i,-90]),screen([i,90])],'#608f9340',.65);
  for(let i=-75;i<=75;i+=view[2]<60?5:15)line([screen([-180,i]),screen([180,i])],'#608f9340',.65);
  g.setTransform(px*scale,0,0,-px*sy,x*px,z*px);
  g.lineJoin='round';g.lineWidth=2/scale;g.strokeStyle='#f7faf2a8';g.fillStyle='#e7e2cc';
  for(let f of land){g.stroke(f.path);g.fill(f.path,'evenodd')}
  transform();
  if(relief.naturalWidth){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.87;g.drawImage(relief,x-180*scale,z-90*sy,360*scale,180*sy);g.restore();g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.65;g.drawImage(relief,x-180*scale,z-90*sy,360*scale,180*sy);g.restore()}
  let taken=[],markers=[];g.textAlign='center';g.textBaseline='middle';
  function label(txt,cx,cy,size,fill='#343e37',bold=500,kind=0,force=false){
   g.font=bold+' '+size+'px '+(kind?'system-ui':'Georgia,"Noto Serif CJK SC",serif');
   let half=g.measureText(txt).width/2+4,dy=size*.68;
   if(!force&&(cx-half<0||cx+half>w||cy<dy||cy+dy>h||taken.some(([x,y,r,d])=>Math.abs(cx-x)<r+half&&Math.abs(cy-y)<d+dy)))return false;
   taken.push([cx,cy,half,dy]);g.strokeStyle=kind?'#fffdf2e0':'#fff9e99c';g.lineWidth=kind?3:2.6;g.strokeText(txt,cx,cy);g.fillStyle=fill;g.fillText(txt,cx,cy);return true
  }
  function dot(u,v,col,r){
   g.beginPath();g.arc(u,v,r,0,Math.PI*2);g.lineWidth=1.7;g.strokeStyle='#fffff2';g.fillStyle=col;g.fill();g.stroke()
  }
  if(view[2]<170)for(let [i,j,n] of [[-27,36,t('大 西 洋','Atlantic')],[18,34.8,t('地 中 海','Mediterranean')],[34,43.6,t('黑 海','Black Sea')],[64,9,t('印 度 洋','Indian Ocean')],[152,18,t('太 平 洋','Pacific')]])label(n,...screen([i,j]),13,'#41696e',500);
  for(let p of s.pins.filter(q=>q.y===y)){let [i,j]=screen(p.loc);markers.unshift([i,j,p]);dot(i,j,'#6b3688',6);label(p.text,i,j+17,13,'#5a2967',600,1,true)}
  if(measure.length){let path=measure.map(screen);if(tool==='area')path.push(path[0]);line(path,'#9e3231',2.5);for(let p of path)dot(...p,'#9e3231',4)}
  c.yearDrawn=y;c.pick=pt=>{let point=markers.find(([i,j])=>Math.hypot(i-pt[0],j-pt[1])<13)?.[2];return {point,loc:geo(pt)}}
 }
 function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{draw($('#canvas'),s.year);if(compare)draw($('#second'),other)})}
 function bind(c){
  const local=e=>{let r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  const pointers=new Map();let initial;
  const gap=()=>{let [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])};
  c.onpointerdown=e=>{stop();dragging=false;initial=local(e);pointers.set(e.pointerId,initial);c.setPointerCapture(e.pointerId);$('#hover').hidden=true};
  c.onpointermove=e=>{
   let pt=local(e),prev=pointers.get(e.pointerId);
   if(!prev){
    if(e.pointerType!=='mouse'||!c.pick)return;
    let {point:p}=c.pick(pt),el=$('#hover');
    el.hidden=!p;el.textContent=p?.text||'';el.style.left=Math.min(root.clientWidth-165,c.offsetLeft+pt[0]+15)+'px';el.style.top=pt[1]+'px';return
   }
   if(pointers.size===2){let d=gap();pointers.set(e.pointerId,pt);view[2]=clamp(5,view[2]*d/Math.max(1,gap()),395);dragging=true}
   else{let {scale,sy}=projection(c);if(Math.hypot(initial[0]-pt[0],initial[1]-pt[1])>4)dragging=true;
    if(dragging){view[0]=clamp(-180,view[0]-(pt[0]-prev[0])/scale,180);view[1]=clamp(-85,view[1]+(pt[1]-prev[1])/sy,85)}
    pointers.set(e.pointerId,pt)
   }schedule()
  };
  c.onpointerleave=()=>$('#hover').hidden=true;c.onpointercancel=()=>pointers.clear();
  c.onpointerup=e=>{
   pointers.delete(e.pointerId);if(dragging||pointers.size||!c.pick){persist();return}
   let {loc,point}=c.pick(local(e));if(c.yearDrawn!==(c.id==='second'?other:s.year))return;if(Math.abs(loc[0])>180||Math.abs(loc[1])>90)return;
   if(tool==='pin')return A.modal(t('地图标注','Annotate'),`<form class="row"><input required maxlength="70" autofocus><button class="primary">${t('添加','Add')}</button></form>`,p=>p.querySelector('form').onsubmit=ev=>{ev.preventDefault();s.pins.push({loc,y:c.id==='second'?other:s.year,text:p.querySelector('input').value});p.close();persist();schedule()});
   if(tool){measure.push(loc);refresh();return}
   if(point?.text)return A.modal(point.text,`<button id="drop">${t('删除标注','Remove pin')}</button>`,p=>p.querySelector('button#drop').onclick=()=>{s.pins=s.pins.filter(x=>x!==point);p.close();persist();schedule()});
  };
  c.onwheel=e=>{e.preventDefault();let pt=local(e),before=projection(c).geo(pt);zoom(e.deltaY>0?1.14:.88);let after=projection(c).geo(pt);view[0]=clamp(-180,view[0]+before[0]-after[0],180);view[1]=clamp(-85,view[1]+before[1]-after[1],85);persist()};
 }
 function fit(){
  if(innerWidth<860){left=right=false}
  else if(innerWidth<1090)right=false;
  panel();details();refresh()
 }
 window.addEventListener('resize',fit);
 mount();let observer=new ResizeObserver(schedule);observer.observe($('#boards'));relief.onload=schedule;
 return ()=>{window.removeEventListener("resize",fit);stop();observer.disconnect();cancelAnimationFrame(raf);relief.onload=null;document.getElementById('head').style.display='';root.onclick=null}
 };
})();
