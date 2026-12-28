/* Three.js r149, included with the standalone offline HTML.
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
/* History Atlas • architectural studies. Coordinate units are illustrative. */
(() => {
 const A = window.AT, list = A.scenes = [
{"id":"scene01","year":1750,"period":["越南 · 18世纪","Vietnam · 18th c."],"title":["会安商港","Hội An trading port"],"stages":[["沿岸铺面","Shophouses"],["临河集市","Market day"]],"source":"UNESCO · World Heritage List #948 · Hoi An Ancient Town · https://whc.unesco.org/en/list/948/","features":[{"title":["商住街屋","Shophouses"],"evidence":"material"},{"title":["河船","River craft"],"evidence":"inference"},{"title":["摊棚","Stalls"],"evidence":"conjecture"}]},
{"id":"scene02","year":-2550,"period":["埃及 · 约公元前26世纪","Egypt · c. 26th c. BCE"],"title":["吉萨金字塔","Giza pyramid"],"stages":[["砌筑中","Construction"],["外覆石灰岩","Casing"]],"source":"UNESCO · World Heritage List #86 · Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur · https://whc.unesco.org/en/list/86/","features":[{"title":["塔身","Core"],"evidence":"material"},{"title":["运石道","Haul route"],"evidence":"inference"},{"title":["工棚","Shelters"],"evidence":"conjecture"}]},
{"id":"scene03","year":-2100,"period":["今伊拉克 · 约公元前21世纪","Iraq today · c. 21st c. BCE"],"title":["乌尔塔庙","Ziggurat of Ur"],"stages":[["基台","Base"],["上层复原","Upper levels"]],"source":"UNESCO · World Heritage List #1481 · The Ahwar of Southern Iraq: Refuge of Biodiversity and the Relict Landscape of the Mesopotamian Cities · https://whc.unesco.org/en/list/1481/","features":[{"title":["砖砌基台","Brick base"],"evidence":"material"},{"title":["阶梯","Stairs"],"evidence":"inference"},{"title":["顶部空间","Summit"],"evidence":"conjecture"}]},
{"id":"scene04","year":-2400,"period":["今巴基斯坦 · 公元前第三千纪","Pakistan today · 3rd millennium BCE"],"title":["摩亨佐达罗大浴池","Great Bath of Mohenjo-daro"],"stages":[["排空","Drained"],["蓄水","Filled"]],"source":"UNESCO · World Heritage List #138 · Archaeological Ruins at Moenjodaro · https://whc.unesco.org/en/list/138/","features":[{"title":["池壁","Tank walls"],"evidence":"material"},{"title":["环廊","Surrounds"],"evidence":"inference"},{"title":["水位","Waterline"],"evidence":"conjecture"}]},
{"id":"scene05","year":50,"period":["今法国 · 1世纪","France today · 1st c."],"title":["加尔水道桥","Pont du Gard"],"stages":[["河谷","Valley"],["架设水道","Aqueduct"]],"source":"UNESCO · World Heritage List #344 · Pont du Gard (Roman Aqueduct) · https://whc.unesco.org/en/list/344/ · Pont du Gard, 40 centuries of history, pontdugard.fr/en/discover/history","features":[{"title":["三层拱券","Three tiers"],"evidence":"material"},{"title":["顶层水道","Conduit"],"evidence":"inference"},{"title":["河床","Riverbed"],"evidence":"conjecture"}]},
{"id":"scene06","year":80,"period":["意大利 · 1世纪","Italy · 1st c."],"title":["罗马圆形竞技场","Colosseum"],"stages":[["看台骨架","Seating"],["外廊","Facade"]],"source":"UNESCO · World Heritage List #91 · Historic Centre of Rome, the Properties of the Holy See in that City Enjoying Extraterritorial Rights and San Paolo Fuori le Mura · https://whc.unesco.org/en/list/91/","features":[{"title":["椭圆看台","Oval cavea"],"evidence":"material"},{"title":["外廊","Ambulatory"],"evidence":"inference"},{"title":["场地","Arena"],"evidence":"conjecture"}]},
{"id":"scene07","year":-100,"period":["中国 · 汉代","China · Han dynasty"],"title":["河西烽燧","Hexi signal post"],"stages":[["单台","Single post"],["联络网","Relay"]],"source":"UNESCO · World Heritage List #438 · The Great Wall · https://whc.unesco.org/en/list/438/","features":[{"title":["夯土台","Earthen tower"],"evidence":"material"},{"title":["联络线","Relay line"],"evidence":"inference"},{"title":["驿道","Track"],"evidence":"conjecture"}]},
{"id":"scene08","year":450,"period":["今墨西哥 · 约5世纪","Mexico today · c. 5th c."],"title":["特奥蒂瓦坎大道","Teotihuacan avenue"],"stages":[["大道轴线","Axis"],["仪式建筑","Monuments"]],"source":"UNESCO · World Heritage List #414 · Pre-Hispanic City of Teotihuacan · https://whc.unesco.org/en/list/414/","features":[{"title":["大道","Avenue"],"evidence":"material"},{"title":["台基","Platforms"],"evidence":"inference"},{"title":["居住区","Residences"],"evidence":"conjecture"}]},
{"id":"scene09","year":825,"period":["今印度尼西亚 · 9世纪","Indonesia today · 9th c."],"title":["婆罗浮屠","Borobudur"],"stages":[["方坛","Square terraces"],["圆坛","Circular terraces"]],"source":"UNESCO · World Heritage List #592 · Borobudur Temple Compounds · https://whc.unesco.org/en/list/592/","features":[{"title":["方坛","Square base"],"evidence":"material"},{"title":["佛塔","Stupas"],"evidence":"inference"},{"title":["坡地","Hillside"],"evidence":"conjecture"}]},
{"id":"scene10","year":1350,"period":["今津巴布韦 · 14世纪","Zimbabwe today · 14th c."],"title":["大津巴布韦围墙","Great Zimbabwe enclosure"],"stages":[["内院","Compound"],["石墙","Enclosure"]],"source":"UNESCO · World Heritage List #364 · Great Zimbabwe National Monument · https://whc.unesco.org/en/list/364/","features":[{"title":["干砌围墙","Dry stone"],"evidence":"material"},{"title":["通道","Passage"],"evidence":"inference"},{"title":["茅顶屋","Dwellings"],"evidence":"conjecture"}]},
{"id":"scene11","year":1450,"period":["今密克罗尼西亚联邦 · 约15世纪","Micronesia today · c. 15th c."],"title":["南马都尔水城","Nan Madol"],"stages":[["人工岛","Islets"],["石围垣","Enclosures"]],"source":"UNESCO · World Heritage List #1503 · Nan Madol: Ceremonial Centre of Eastern Micronesia · https://whc.unesco.org/en/list/1503/","features":[{"title":["岛台","Islet platforms"],"evidence":"material"},{"title":["玄武岩墙","Basalt walls"],"evidence":"inference"},{"title":["小舟","Canoe"],"evidence":"conjecture"}]},
{"id":"scene12","year":1450,"period":["今秘鲁 · 15世纪","Peru today · 15th c."],"title":["马丘比丘梯田","Machu Picchu terraces"],"stages":[["山坡","Slope"],["梯田与聚落","Terraces"]],"source":"UNESCO · World Heritage List #274 · Historic Sanctuary of Machu Picchu · https://whc.unesco.org/en/list/274/","features":[{"title":["挡土台","Retaining walls"],"evidence":"material"},{"title":["房舍","Buildings"],"evidence":"inference"},{"title":["山体","Ridge"],"evidence":"conjecture"}]},
{"id":"scene13","year":1700,"period":["中国 · 清代","China · Qing dynasty"],"title":["福建圆楼","Fujian tulou"],"stages":[["内院","Courtyard"],["环形楼体","Outer ring"]],"source":"UNESCO · World Heritage List #1113 · Fujian Tulou · https://whc.unesco.org/en/list/1113/","features":[{"title":["夯土外壁","Earth wall"],"evidence":"material"},{"title":["内廊","Gallery"],"evidence":"inference"},{"title":["中央厅堂","Central hall"],"evidence":"conjecture"}]},
{"id":"scene14","year":1591,"period":["意大利 · 16世纪末","Italy · late 16th c."],"title":["威尼斯里亚托桥","Rialto Bridge"],"stages":[["木桥示意","Timber crossing"],["石拱桥","Stone arch"]],"source":"UNESCO · World Heritage List #394 · Venice and its Lagoon · https://whc.unesco.org/en/list/394/","features":[{"title":["单跨石拱","Single arch"],"evidence":"material"},{"title":["沿岸仓铺","Quayside stores"],"evidence":"inference"},{"title":["木桥与船","Timber and boats"],"evidence":"conjecture"}]},
{"id":"scene15","year":1580,"period":["今玻利维亚 · 16世纪末","Bolivia today · late 16th c."],"title":["波托西银矿","Potosí silver works"],"stages":[["山地矿口","Mining"],["水力加工","Water power"]],"source":"UNESCO · World Heritage List #420 · City of Potosí · https://whc.unesco.org/en/list/420/","features":[{"title":["矿山","Mountain"],"evidence":"material"},{"title":["水渠与工坊","Mill race"],"evidence":"inference"},{"title":["矿工住区","Housing"],"evidence":"conjecture"}]},
{"id":"scene16","year":1776,"period":["英国 · 18世纪后期","Britain · late 18th c."],"title":["克罗姆福德棉纺厂","Cromford cotton mills"],"stages":[["首座厂房","First mill"],["扩建","Expansion"]],"source":"UNESCO · World Heritage List #1030 · Derwent Valley Mills · https://whc.unesco.org/en/list/1030/","features":[{"title":["厂房","Mill"],"evidence":"material"},{"title":["水轮","Waterwheel"],"evidence":"inference"},{"title":["排屋","Rows"],"evidence":"conjecture"}]},
{"id":"scene17","year":1781,"period":["英国 · 18世纪后期","Britain · late 18th c."],"title":["塞文河铁桥","Iron Bridge on the Severn"],"stages":[["河运","River traffic"],["铁桥","Iron bridge"]],"source":"UNESCO · World Heritage List #371 · Ironbridge Gorge · https://whc.unesco.org/en/list/371/","features":[{"title":["铁拱","Iron ribs"],"evidence":"material"},{"title":["引道","Approaches"],"evidence":"inference"},{"title":["驳船","Barge"],"evidence":"conjecture"}]},
{"id":"scene18","year":1829,"period":["英国 · 1829年","Britain · 1829"],"title":["火箭号蒸汽机车","Rocket steam locomotive"],"stages":[["锅炉与车轮","Running gear"],["整车示意","Locomotive"]],"source":"Science Museum Group Collection · Rocket locomotive · 1862-5 · https://collection.sciencemuseumgroup.org.uk/objects/co26704/rocket-locomotive","features":[{"title":["锅炉","Boiler"],"evidence":"material"},{"title":["煤水车","Tender"],"evidence":"inference"},{"title":["试验线","Trial line"],"evidence":"conjecture"}]},
{"id":"scene19","year":1872,"period":["日本 · 明治时期","Japan · Meiji period"],"title":["富冈制丝场","Tomioka silk mill"],"stages":[["仓库","Storage"],["缫丝生产","Reeling"]],"source":"UNESCO · World Heritage List #1449 · Tomioka Silk Mill and Related Sites · https://whc.unesco.org/en/list/1449/","features":[{"title":["茧仓","Cocoon stores"],"evidence":"material"},{"title":["缫丝车间","Reeling hall"],"evidence":"inference"},{"title":["院落","Yard"],"evidence":"conjecture"}]},
{"id":"scene20","year":1914,"period":["巴拿马 · 1914年","Panama · 1914"],"title":["巴拿马运河船闸","Panama Canal lock"],"stages":[["下游水位","Low level"],["抬升后","Raised vessel"]],"source":"Panama Canal Authority · https://pancanal.com/en/design-of-the-locks/","features":[{"title":["闸室","Chamber"],"evidence":"material"},{"title":["闸门","Gates"],"evidence":"inference"},{"title":["船只","Vessel"],"evidence":"conjecture"}]}
 ];

 // Y = up. Each architectural group carries a reading index for picking.
 function model(T, n, late, scene) {
  const pi=Math.PI, objects=[], anchors=[], materials={}, shapes={}
  let group=-1, detail=false
  const part=(i,x,y,z)=>{group=i;anchors[i]=new T.Vector3(x,y,z)}
  const cream=0xffe7b6, sand=0xe8bc78, clay=0xab492c, brick=0xd37749, wall=0xc7aa82,
  roof=0x354b50, dark=0x253439, rock=0x837665, grass=0x97a45f, moss=0x65784c,
  pale=0xd7d998, jade=0x306854, leaf=0x46915a, gold=0xeda541, wood=0x7b4429, teak=0xb37842,
  teal=0x19706e, water=0x418e96, foam=0x99dbce, iron=0x843322
  function mesh(shape,x,y,z,w,h,d,c) {
   const k=group+':'+c
   const m=new T.Mesh(shape,materials[k] ||= new T.MeshLambertMaterial({color:c,side:T.DoubleSide,flatShading:true}))
   m.position.set(x,y,z);m.scale.set(w,h,d)
   m.userData={group,detail};m.receiveShadow=true;m.castShadow=true
   objects.push(m);scene.add(m)
   return m
  }
  function box(x,y,z,w,h,d,c,turn=0) {
   const a=mesh(shapes.b ||= new T.BoxGeometry(),x,y+h/2,z,w,h,d,c)
   a.rotation.y=turn
   return a
  }
  function cyl(x,y,z,r,h,c,rt=r,N=16) {
   let k='c'+N+':'+rt/r
   return mesh(shapes[k] ||= new T.CylinderGeometry(rt/r,1,1,N),x,y+h/2,z,r,h,r,c)
  }
  function fine(fn){detail=true;fn();detail=false}
  function row(N,fn){for(let i=0;i<N;i++)fn(i)}
  function circle(N,fn){row(N,i=>{const a=i*2*pi/N;fn(Math.sin(a),Math.cos(a),a,i)})}
  function ring(x,y,z,r,h,w,c,N=32,gap=0){
   circle(N,(s,q,a,i)=>{if(q>1-gap)return;box(x+s*r,y,z+q*r,2.02*r*Math.tan(pi/N),h,w,c,a)})
  }
  function arch(x,y,z,r,w,d,c,N=16,squeeze=1) {
   row(N,i=>{
    const a=(i+.5)*pi/N
    box(x+Math.sin(a-pi/2)*r,y+Math.sin(a)*r*squeeze-w/2,z,pi*r/N*1.12,w,d,c).rotation.z=Math.atan2(Math.cos(a)*squeeze,Math.sin(a))
   })
  }
  function tree(x,z,k=1,y=0){
   cyl(x,y,z,.08*k,.85*k,wood,.06*k,6)
   cyl(x,y+.6*k,z,.48*k,.86*k,leaf,.26*k,7)
   cyl(x,y+1.07*k,z,.4*k,.74*k,jade,0,7)
  }
  function hall(x,y,z,w,h,d,c=cream,top=roof,F=1) {
   box(x,y,z,w,h,d,c)
   for(const j of [-1,1]){
    box(x,y+h+d*.1-.08,z+j*d*.25,w+.27,.16,d*.61,top).rotation.x=j*.41
    fine(()=>{row(F,f=>{
     box(x,y+h*f/F,z+j*d/2,w+.05,.06,.1,wood)
     const Q=Math.max(1,Math.floor(w/.66))
     row(Q,i=>box(x-w/2+(i+.5)*w/Q,y+h*(f+.24)/F,z+j*d/2,w/Q*.5,h*.52/F,.06,dark))
    })})
   }
   cyl(x,y+h+d*.2-.06-(w+.46)/2,z,.08,w+.46,top).rotation.z=pi/2
  }
  function boat(x,z,y=0,k=1,sail=false){
   const m=cyl(x,y-.05*k,z,.48*k,.43*k,wood,.64*k,8);m.scale.x*=3
   box(x,y+.36*k,z,2.8*k,.07*k,.86*k,teak)
   if(sail){
    cyl(x,y+.4*k,z,.05*k,3*k,wood)
    box(x+.23*k,y+k,z,1.8*k,2*k,.07,cream)
    fine(()=>row(5,i=>box(x+.23*k,y+(1+i*.48)*k,z,1.88*k,.035,.12,teak)))
   }else row(3,i=>box(x+(i-1)*.7*k,y+.43*k,z,.52*k,.4*k,.62*k,i%2?gold:sand))
  }
  function lake(x,z,w,d,y=0) {
   box(x,y-.36,z,w+.018,.36,d+.018,water)
   fine(()=>row(42,i=>box(x+(i*19%43-21)*w/46,y+.005,z+(i*11%43-21)*d/44,Math.min(.6,w/12),.014,.032,foam)))
  }
  function terraces(x,y,z,w,h,L,c){
   row(L,i=>{const a=w*(1-i*.72/L);box(x,y+i*h,z,a,h,a,c)
    box(x,y+(i+1)*h-.1,z,a+.15,.1,a+.15,wall)})
  }
  function wheel(x,y,z,r,c,N=10){
   cyl(x,y-r*.12,z,.12*r,.68,c).rotation.x=pi/2
   row(N,i=>{
    const a=i*pi*2/N
    box(x,y-.04,z,r*1.92,.08,.1,c).rotation.z=a
    box(x+r*Math.cos(a),y+r*Math.sin(a)-.08,z,.16,pi*r*2/N,.36,c).rotation.z=a
   })
  }
  box(0,-1.1,0,16,.1,12,gold)
  box(0,-1,0,16,.68,12,rock)
  box(0,-.32,0,16,.32,12,[1,2,3,6,14].includes(n)?sand:grass)
  if(n===0) {
   box(0,0,-2.2,16,.53,7.6,wall);box(0,.42,1.624,16,.15,.12,wood);lake(0,3.8,16,4.4,.04)
   part(0,-1,3.15,-3.25)
   row(6,i=>{
    const x=-6.5+i*2.6,h=1.8+i%3*.46
    hall(x,.53,-3.1,2.45,h,3,[cream,gold,brick][i%3],i%2?roof:clay,2)
    box(x,2.03,-1.08,2.48,.12,1.22,wood)
    fine(()=>{
     row(7,j=>box(x+(j-3)*.37,2.12,-.51,.047,.38,.053,teak))
     box(x,2.46,-.51,2.45,.055,.055,wood)
     if(i%2!==0){
      box(x,1.67,-1.49,1.64,.29,.17,teal)
      row(5,j=>box(x+(j-2)*.23,1.74,-1.395,.078,.118,.03,gold))
     }
    })
    box(x,.53,-1.58,.56,1,.08,dark)
    for(let j of [-1,1])box(x+j*1.02,.53,-.57,.1,1.56,.1,wood)
    fine(()=>{cyl(x+.72,1.42,-.77,.195,.4,clay,.24,8);cyl(x+.72,1.81,-.77,.02,.25,wood)})
   })
   part(1,3.3,2.95,4)
   boat(3,4,.04,1.13,true);boat(-1.55,4.5,.04,.74);boat(-5.7,3.25,.04,.86)
   box(-.26,.4,2.28,1.75,.14,1.8,wood)
   fine(()=>{
    for(const j of [-1,1]){cyl(-.26+j*.87,.04,3.16,.094,.73,wood);cyl(-.26+j*.87,.04,1.87,.094,.73,wood)}
    row(6,i=>box(-.26,.54,1.65+.26*i,1.74,.04,.24,teak))
    box(.24,.58,2.24,.57,.47,.56,clay)
   })
   part(2,-4.35,1.98,1.06)
   tree(-7.45,.38,1.6,.53);tree(7.37,.38,1.7,.53)
   if(late)row(5,i=>{
    const x=i*2.48-4.96
    for(let j of [-1,1])box(x+j*.89,.53,.76,.08,1.39,.08,wood)
    row(6,j=>box(x+(j-2.5)*.37,1.8,.76,.37,.09,1.13,j%2?cream:[clay,teal,brick,moss,clay][i]).rotation.x=.23)
    box(x,.53,.76,1.84,.53,.68,teak)
    fine(()=>row(7,j=>cyl(x+(j-3)*.23,1.06,.87,.12,.18,[leaf,gold,clay][(i+j)%3],.09,6)))
   })
  }
  if(n===1){
   part(0,-1,late?5.8:3,-.3)
   if(late){
    cyl(-1,0,-.3,6.7,6,cream,0,4).rotation.y=pi/4
    fine(()=>row(19,i=>{
     const h=i*.3+.04,w=9.48*(1-h/6)
     box(-1,h,-.3,w,.016,w,wall)
    }))
   }
   else row(10,i=>box(-1,i*.32,-.3,9.5-i*.5,.32,9.5-i*.5,i%2?wall:sand))
   part(1,5,1.1,0)
   if(!late)box(4.68,1.48,0,6.7,.3,1.9,wall).rotation.z=-.47
   box(6.6,.01,0,2.74,.06,2.15,rock)
   part(2,5.8,1.73,4)
   row(3,i=>{
     box(5.74,0,1.96+i*1.41,2.07,.92,1.17,wall)
     box(5.74,.92,1.96+i*1.41,2.2,.11,1.27,teak)
     box(6.78,0,1.96+i*1.41,.06,.74,.48,dark)
    })
   fine(()=>row(9,i=>box(5+i%3*.78,0,-5+Math.floor(i/3)*.98,.67,.54,.85,cream)))
  }
  if(n===2){
   part(0,-4.5,2,-2)
   box(0,0,-1.43,11,2.24,7.7,brick)
   row(20,i=>box(-5.3+i*.56,0,2.41,.27,2.32,.27,clay))
   fine(()=>row(12,i=>box(-5.5,.02,-4.9+i*.59,.16,2.34,.26,wall)))
   part(1,0,1.73,3.78)
   row(12,i=>box(0,0,5.63-i*.29,1.9,(i+1)*2.24/12,.294,sand))
   for(let j of [-1,1])row(12,i=>box(j*(5.1-i*.41),0,2.94,.415,(i+1)*2.24/12,1.04,wall))
   part(2,0,late?5.7:2.4,-1)
   if(late){
    box(0,2.24,-1.4,7.43,1.46,5,wall)
    box(0,3.7,-1.4,4.9,.98,3.45,brick)
    box(0,4.68,-1.4,3.7,1.28,2.78,teal)
    box(0,4.68,.01,.75,1.18,.07,dark)
    box(0,5.96,-1.4,3.98,.14,3,gold)
   }
  }
  if(n===3){
   part(0,-5,2.12,0)
   for(let j of [-1,1]){
    box(j*6,0,0,4,2,12,brick);box(0,0,j*4,8,2,4,brick)
    row(8,i=>box(j*(3.87-i*.28),0,0,.282,2-i*.23,1.44,wall))
    fine(()=>row(7,i=>box(0,.26*i,j*2,8,.04,.07,clay)))
   }
   part(1,0,4.24,-4.7)
   for(let j of [-1,1]){
    row(10,i=>box(i*1.58-7.11,2,j*3.5,.35,2,.4,sand))
    box(0,4,j*4.47,15.95,.22,2.72,wood)
    box(j*7.67,2,0,.47,1.66,12,sand)
   }
   part(2,1,late?1.7:.26,0)
   box(0,0,0,8,.04,4,rock);if(late)lake(0,0,8,4,1.63)
  }
  if(n===4){
   part(2,-3,.5,4.16);lake(0,0,10,12,.04)
   for(const j of [-1,1]){
    box(j*6.5,0,0,3,1.63,12,moss)
    row(3,i=>tree(j*(6.17+i*.42),i*3.26-3.65,1+i*.19,1.63))
   }
   part(0,-1,3,0)
   if(late)for(const [y,count] of [[0,4],[2.56,5],[4.65,15]]){
    const w=15/count,r=w*.45
    row(count,i=>{const x=-7.5+i*w
     box(x,y,0,w*.25,r*.65,1.6-y*.15,wall)
     arch(x+w/2,y+r*.64,0,r,w*.16,1.6-y*.15,cream,12)
    })
    box(7.5,y,0,w*.25,r*.65,1.6-y*.15,wall)
    box(0,y+r*1.42,0,15.56,w*.15,1.6-y*.15,sand)
   }
   part(1,3.5,5.72,0)
   if(late)for(let j of [-1,1])box(0,5.42,j*.29,15.6,.38,.18,wall)
  }
  if(n===5){
   part(2,0,.12,0);cyl(0,0,0,2.6,.14,sand,2.6,36).scale.x=3.55
   part(0,-4.65,1.55,.32)
   row(6,i=>circle(32,(s,q,a)=>box(s*(3.62+i*.46),0,q*(2.71+i*.38),1.44,.36+i*.41,.53,i%2?wall:sand,a)))
   part(1,4.35,3.6,3.68)
   if(late)circle(34,(s,q,a)=>row(3,i=>{
    box(s*6.79,i*1.19,q*5.13,.38,.97,.58,cream,a)
    box(s*6.79,i*1.19+.97,q*5.13,1.31,.22,.61,wall,a)
    fine(()=>{
     for(const j of [-1,1]){
      const p=box(s*6.79+j*.24*q,i*1.19+.81,q*5.13-j*.24*s,.36,.17,.61,cream,a)
      p.rotateZ(j*.78)
     }
    })
   }))
  }
  if(n===6){
   part(2,-2,.2,3.3);box(0,0,3.38,16,.05,1.56,wall)
   const beacon=(x,z,h)=>{
    cyl(x,0,z,2,h,wall,1.38,4).rotation.y=pi/4
    box(x,h,z,2.35,.26,2.35,brick)
    for(const j of [-1,1])for(const k of [-1,1])box(x+j*.93,h+.25,z+k*.93,.2,.59,.2,wall)
    fine(()=>row(5,i=>box(x,.52*i+.34,z,2.62-i*.13,.038,2.65-i*.13,teak)))
   }
   part(0,-4.73,4.53,.3);beacon(-4.73,.3,4.38)
   part(1,4.38,3.52,-2)
   if(late){beacon(4.38,-2,3.28);box(0,0,-.85,9.43,.94,.48,wall,.248)}
   fine(()=>row(21,i=>{
    const x=-7+i*19%15,z=-5+(i*17%26)*.23
    if(Math.abs(x)<2||z<-3.6)cyl(x,0,z,.23,.17,rock,.15,5)
   }))
   for(const j of [-1,1]){box(-4.73+j*.91,4.63,.3,.12,.25,1.63,wall)}
   box(-4.73,4.61,.3,1,.17,1,rock)
  }
  if(n===7){
   part(0,-1.35,late?2.91:.4,-3.86)
   box(-1.35,0,0,2.05,.11,12,sand)
   if(late){terraces(-1.35,0,-3.5,4.7,.67,5,rock);terraces(4.22,0,.45,6.56,.91,5,wall)}
   part(1,-3.53,.84,1.18)
   row(4,i=>terraces(-3.61,0,-.1+i*1.69,1.48,.31,2,rock))
   part(2,-6.64,1.34,2.39)
   row(5,i=>{box(-6.2,0,-4+i*2.21,2.53,.78,1.74,brick);box(-6.2,.78,-4+i*2.21,1.61,.08,.83,sand)})
  }
  if(n===8){
   part(0,-3.85,1.74,2.9);terraces(0,0,0,10,.57,5,rock)
   for(const j of [-1,1])row(12,i=>box(0,0,j*(5.33-i*.207),1,(i+1)*.24,.22,wall))
   part(1,0,late?5.9:2.98,0)
   if(late){
    row(3,i=>{
     const r=3.16-i*.83,y=2.85+i*.52
     cyl(0,y,0,r,.52,rock,r,32)
     circle(32-i*8,(s,q)=>{cyl(s*(r-.28),y+.51,q*(r-.28),.244,.52,wall,.12,8)
       fine(()=>cyl(s*(r-.28),y+.99,q*(r-.28),.11,.27,rock,0,6))})
    })
    cyl(0,4.41,0,.91,1.24,wall,.33,18);cyl(0,5.65,0,.32,.76,rock,0)
   }
   part(2,6.45,2.2,-2.78)
   row(11,i=>tree(i%2?6.36:-6.58,i-5,1+(i%3)*.36))
  }
  if(n===9){
   part(0,-2,4.6,-1.59)
   cyl(-2,0,-1.59,1.16,4.58,wall,.35,16)
   if(late)ring(0,0,0,5.34,2.14,.52,rock,42,.057)
   part(1,4.2,2.05,-.4)
   if(late)circle(32,(s,q,a)=>{if(s>.03)box(s*4,0,q*4,.806,1.89,.38,wall,a)})
   part(2,1,2.3,1.78)
   for(const [x,z] of [[-2.35,1.92],[.6,1.64],[1,-1.83]]){
    cyl(x,0,z,.97,1.14,brick);cyl(x,1.14,z,1.23,1.27,sand,0,12)
    box(x,0,z+.92,.48,.83,.09,dark)
   }
  }
  if(n===10){
   lake(0,0,16,12,.04);part(0,-4,.94,3)
   for(const x of [-4,4])for(const z of [-3,3])box(x,0,z,6.26,.76,4.36,wall)
   part(1,4,3.18,-3)
   if(late)for(const x of [-4,4])for(const z of [-3,3]){
    row(x*z<0?9:5,i=>{
     for(const j of [-1,1])if(i%2)box(x+j*2.51,.76+i*.27,z,.69,.275,4.12,rock)
     else box(x,.76+i*.27,z+j*1.64,5.93,.275,.74,roof)
    })
    tree(x,z,1.43,.76)
   }
   part(2,.14,1.02,1.41)
   cyl(0,.05,1.23,.29,.42,wood,.43,8).scale.z=2.46
   row(4,i=>box(0,.46,i*.9,.68,.08,.21,teak))
  }
  if(n===11){
   part(2,-4.75,5,-3.2)
   cyl(-4.75,0,-3.2,3.16,5.24,moss,.47,7)
   cyl(4.8,0,-3.43,2.82,4.7,moss,.54,6)
   part(0,1.05,1.69,2.5)
   if(late)row(7,i=>{
    box(0,0,5-i*1.28,10.64-i*.43,.48*(i+1),1.31,rock)
    box(0,.48*(i+1),5-i*1.28,10.64-i*.43,.14,1.22,pale)
   })
   else box(0,1.38,1.24,9.08,.53,9.64,moss).rotation.x=.351
   part(1,-1,5,-2.66)
   if(late)row(3,i=>hall(-2.34+i*2.34,3.5,-2.68,2,1.23,1.19,wall,sand))
  }
  if(n===12){
   part(0,-4.65,4.5,0)
   if(late){
    ring(0,0,0,5.21,4.32,.71,sand,36,.012)
    ring(0,4.24,0,5.21,.3,1.29,roof,36)
    circle(36,(s,q,a,i)=>{
      box(s*5.59,3.32,q*5.59,.29,.47,.06,dark,a)
      if(i===0){box(0,1.7,5.21,.94,2.62,.69,sand);box(0,1.65,5.21,1.36,.19,1.58,roof)}
    })
   }
   part(1,1.4,3.68,-4.32)
   if(late){
    row(3,i=>ring(0,i*1.32,0,4.49,.18,1.05,wood))
    fine(()=>circle(24,(s,q)=>cyl(s*4.14,0,q*4.14,.07,4.31,teak)))
   }
   part(2,0,2.14,0)
   hall(0,0,-.45,3.84,1.54,2,cream,roof)
   box(0,0,.55,.83,1.23,.085,wood)
   fine(()=>{for(const j of [-1,1])box(j*1.49,0,.66,.09,1.63,.09,clay)})
   tree(-2.62,1.17,1.33);tree(2.55,.65,1.14)
  }
  if(n===13||n===16){
   const venice=n===13
   part(2,1,1.27,4.31)
   lake(0,0,10,12,.024);boat(1.13,4.41,.03,.96)
   part(1,-6.47,2.89,-3.22)
   for(const j of [-1,1]){
    const x=j*6.52
    box(x,0,0,3.04,venice?1.32:2.95,12,venice?wall:moss)
    if(venice){
     for(const k of [-1,1])hall(x,1.32,k*3.91,2.59,k+j===0?2.99:2.26,3,k===1?brick:sand,roof,2)
    }else{
     tree(x,4.24,1.16,2.95);tree(x,-3.47,1.42,2.95)
     box(x,2.95,0,3,.08,1.7,wall)
    }
   }
   part(0,.4,late?3.12:1.62,0)
   if(late&&venice) {
    arch(0,.21,0,5,.49,3.63,cream,32,.41)
    for(const j of [-1,1]){
     row(13,i=>box(j*(.22+i*.45),1.1+1.29-i*.1,0,.49,.33,3.62,wall))
     row(3,i=>{for(const k of [-1,1])hall(j*(.91+i*1.8),2.5-i*.38,k*1.26,1.59,1.09,.94,cream,clay)})
     row(12,i=>{
      const x=.22+i*.419,y=.19+Math.sqrt(1-(x/5)**2)*2.15
      box(j*x,y,0,.424,2.65-i*.093-y,3.5,wall)
     })
    }
   }else if(venice) {
    row(11,i=>box(i-5,1.34,0,.99,.12,2.67,teak))
    for(const j of [-1,1])for(const k of [-1,1])cyl(j*2.98,0,k,.14,1.86,wood)
   }else if(late){
    for(const k of [-1,1]){
     arch(0,.07,k*.68,5,.21,.22,iron,28,.53)
     row(15,i=>{
      const x=(i-7)*.659,y=Math.sqrt(1-(x/5)**2)*2.65
      box(x,y,k*.68,.11,3.58-y,.12,iron)
     })
     box(0,3.52,k*.68,10.17,.09,.14,iron)
    }
    box(0,2.87,0,10.28,.18,1.73,wood)
   }
  }
  if(n===14){
   part(0,-3,6.17,-2)
   cyl(-3,0,-2,4.3,6.3,brick,.43,9)
   box(-3,0,2.11,1.28,1.38,.36,wood);box(-3,0,2.29,.79,1.14,.07,dark)
   fine(()=>row(7,i=>box(-3.1+i*.17,0,2.47+i*.44,1.14,.03,.42,teak)))
   part(1,3.51,3,-1.25)
   if(late){
    hall(3.51,0,-2.11,4.96,2.6,2.92,sand,clay)
    box(4.3,0,1,7.39,.16,1.28,water);wheel(3.44,1.43,.88,1.27,wood,14)
   }
   part(2,-2,1.5,4.2)
   row(6,i=>hall(-5.96+i*2.34,0,4.11,1.89,.98,1.34,wall,sand))
  }
  if(n===15){
   part(0,-2.73,4.52,-2.62)
   hall(-2.84,0,-2.62,8.18,4,3.42,brick,roof,4)
   if(late){hall(4,0,-2.46,4.51,3.32,3.08,wall,roof,3);cyl(5.68,0,-4.3,.45,4.98,clay,.33)}
   part(1,-3.12,2.6,.09)
   lake(0,.46,16,2.14,.03);wheel(-3.12,1.44,.09,1.33,wood,14)
   box(1.28,.03,-.02,1.05,.2,3.7,wood)
   part(2,3.37,2.3,4.03)
   if(late)row(4,i=>hall(-.43+i*1.92,0,4.03,1.8,1.79,2.08,wall,roof,2))
   tree(-5.4,4.04,1.5);tree(-4.23,3.46,1.22)
  }
  if(n===17){
   part(2,-6.39,.44,1.68)
   row(22,i=>box(i*.72-7.6,0,0,.31,.12,3.97,wood))
   for(const j of [-1,1]){box(0,.12,j*1.42,16,.17,.21,dark);tree(j*6.12,-4.1,1.37)}
   part(0,-2.2,3.85,0)
   for(const j of [-1,1]){
    wheel(-3.37,1.75,j*1.42,1.41,roof,15);wheel(.55,1.15,j*1.42,.84,roof)
    box(-1.47,1.94,j*.92,6.71,.22,.28,wood)
   }
   cyl(-1.68,.24,0,1.05,5.58,gold).rotation.z=Math.PI/2
   fine(()=>row(4,i=>cyl(-4.4+i*1.42,2.98,0,1.082,.12,wood).rotation.z=Math.PI/2))
   if(late){
    cyl(-3.86,3.99,0,.3,2.52,dark,.31);cyl(-3.86,6.44,0,.42,.23,cream)
    box(.69,3.68,0,.89,.68,1.36,wood)
   }
   part(1,4.59,3.16,0)
   if(late){
    box(3.86,1.87,0,4.66,.55,2.73,wood)
    cyl(4.05,1.14,0,.94,4.14,teak).rotation.z=Math.PI/2
    for(const j of [-1,1])for(const k of [-1,1])wheel(3.8+j*1.15,1.03,k*1.42,.72,roof)
   }
  }
  if(n===18){
   part(0,-2.36,3.5,-3.64)
   for(const j of [-1,1]){
    hall(0,0,j*3.64,12.86,2.72,2.02,brick,dark,2)
    row(10,i=>box(-6.26+i*1.39,0,j*3.64,.12,2.69,2.16,cream))
   }
   part(1,5.26,2.85,-.21)
   if(late){hall(5.34,0,0,4,2.31,4.68,wall,roof);cyl(2.56,0,-1.57,.46,5.57,clay,.24)}
   part(2,-3.84,1.31,.83)
   box(-1.71,0,0,10.22,.03,3.88,wall)
   row(8,i=>box(-4.57+i%3*.82,.04,Math.floor(i/3)*.8-.8,.75,1.03,.68,i%2?sand:teak))
   tree(-6.42,1.48,1.5)
  }
  if(n===19){
   part(0,-1.18,2.65,-3.25)
   for(const j of [-1,1]){
    box(0,0,j*3.09,16,2.66,1.04,wall)
    box(0,0,j*4.8,16,2.2,2.4,moss)
    row(4,i=>tree(-6.16+i*3.21,j*4.76,.94,2.2))
   }
   part(1,4.97,3.01,-1)
   for(const j of [-1,1])for(const k of [-1,1])box(j*5.22,0,k*1.26,.32,2.73,2.8,teal,j*k*.31)
   fine(()=>{for(const j of [-1,1])row(11,i=>cyl(i*1.4-7,2.66,j*3.13,.11,.24,roof))})
   const h=late?2.04:.29
   part(2,-.22,h+2,0)
   lake(0,0,10.58,5.17,h);lake(-6.64,0,2.72,5.17,2.04);lake(6.64,0,2.72,5.17,.29)
   cyl(0,h,0,1.22,.76,dark,1.32,12).scale.x=3.78
   box(-.66,h+.76,0,3.86,.63,1.73,cream)
   cyl(.18,h+1.39,0,.37,.87,clay);cyl(.18,h+2.26,0,.38,.19,dark)
   fine(()=>row(7,i=>box(i*.5-2.18,h+.89,0,.25,.32,1.76,roof)))
  }
  return {objects, anchors, clear(){
   for(const m of objects)scene.remove(m)
   for(const g of Object.values(shapes))g.dispose()
   for(const m of Object.values(materials))m.dispose()
  }}
 }

 // Offline fallback for browsers that decline a WebGL context. The same indexed
 // meshes, view matrix and clipping plane feed a depth-tested software raster.
 function raster(T,ctx,camera,objects,cut){
  const w=ctx.canvas.width,h=ctx.canvas.height
  const im=ctx.createImageData(w,h),pixels=new Uint32Array(im.data.buffer)
  const depth=new Float32Array(w*h).fill(Infinity)
  const sun=new T.Vector3(-6,12,8).normalize()
  const point=new T.Vector3(),normal=new T.Vector3(),dim=new T.Matrix3()
  const clip=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  for(const m of objects){
   if(!m.visible)continue
   const {position,normal:N}=m.geometry.attributes,I=m.geometry.index.array
   const vertices=[]
   dim.getNormalMatrix(m.matrixWorld)
   for(let i=0;i<position.count;i++){
    point.fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld)
    const q=point.x
    point.applyMatrix4(clip)
    vertices.push({x:(point.x+1)*w*.5,y:(1-point.y)*h*.5,z:point.z,q})
   }
   for(let i=0;i<I.length;i+=3) {
    const a=vertices[I[i]],b=vertices[I[i+1]],c=vertices[I[i+2]]
    if(a.z>1||b.z>1||c.z>1)continue
    const den=(b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y)
    if(!den)continue
    const x0=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x))),x1=Math.min(w-1,Math.max(a.x,b.x,c.x))
    const y0=Math.max(0,Math.ceil(Math.min(a.y,b.y,c.y))),y1=Math.min(h-1,Math.max(a.y,b.y,c.y))
    normal.fromBufferAttribute(N,I[i]).applyNormalMatrix(dim)
    const col=m.material.color.clone().multiplyScalar(.61+.56*Math.max(0,sun.dot(normal))).add(m.material.emissive)
    const rgba=0xff000000 | Math.min(255,Math.round(col.b*255))<<16 | Math.min(255,Math.round(col.g*255))<<8 | Math.min(255,Math.round(col.r*255))
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
     const u=((x-a.x)*(c.y-a.y)-(y-a.y)*(c.x-a.x))/den
     const v=((b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x))/den
     if(u<0||v<0||u+v>1||cut&&(a.q+(b.q-a.q)*u+(c.q-a.q)*v)>.04)continue
     const p=y*w+x,z=a.z+(b.z-a.z)*u+(c.z-a.z)*v
     if(z<depth[p]){depth[p]=z;pixels[p]=rgba}
    }
   }
  }
  ctx.putImageData(im,0,0)
 }
 A.renderScene=(root,mode,id)=>{
  const T=window.THREE,{t,b,esc:E}=A
  let index=Math.max(0,list.findIndex(x=>x.id===(id||A.state.scene?.id)))
  let active=0,stage=A.state.scene?.id===list[index].id&&A.state.scene?.stage===0?0:1,cut=false,walk=false,pins=true
  const pad=i=>String(i+1).padStart(2,'0')
  const labels=[t('参考实物 · 未逐构件验证','Material reference · unverified detail'),t('复原推断','Interpretation'),t('艺术推测','Artistic conjecture')]
  const cmd=(k,label,name=label)=>'<button data-cmd="'+k+'" aria-label="'+name+'" title="'+name+'">'+label+'</button>'
  root.innerHTML='<div class="sc-frame"><section class="sc-stage">'+
   '<canvas tabindex="0" aria-label="'+t('三维场景，拖动旋转，方向键移动','3D scene. Drag to turn, arrow keys to move.')+'"></canvas>'+
   '<div class="sc-mode">'+cmd('walk',t('漫游','Walk'))+cmd('cut',t('剖面','Section'))+cmd('pins',t('标记','Pins'))+'</div>'+
   '<div class="sc-pinset">'+[0,1,2].map(i=>cmd('f'+i,i+1,labels[i])).join('')+'</div>'+
   '<div class="sc-zoom">'+cmd('in','+',t('放大','Zoom in'))+cmd('out','−',t('缩小','Zoom out'))+cmd('home','↺',t('复位','Reset'))+'</div>'+
   '<div class="sc-arrows">'+cmd('up','↑',t('向前','Forward'))+cmd('left','←',t('向左','Left'))+cmd('down','↓',t('向后','Back'))+cmd('right','→',t('向右','Right'))+'</div>'+
   '<div class="sc-legend"></div></section><aside class="sc-info"><div class="sc-switch">'+cmd('prev','‹',t('上一个','Previous'))+
   '<select aria-label="'+t('选择场景','Select scene')+'">'+list.map((s,i)=>'<option value="'+i+'">'+pad(i)+' · '+E(b(s.title))+'</option>').join('')+
   '</select>'+cmd('next','›',t('下一个','Next'))+'</div><div class="sc-read"></div></aside></div>'
  const q=s=>root.querySelector(s),select=q('select'),info=q('.sc-read'),plate=q('.sc-stage'),canvas=q('canvas')
  const control=k=>q('[data-cmd="'+k+'"]')
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.055,158)
  let renderer=null,ctx=null
  const opts={alpha:true,antialias:true,powerPreference:'low-power'}
  const gl=canvas.getContext('webgl2',opts)||canvas.getContext('webgl',opts)
  if(gl){
   renderer=new T.WebGLRenderer({...opts,canvas,context:gl})
   renderer.shadowMap.enabled=true
   renderer.shadowMap.type=T.PCFSoftShadowMap
  }else ctx=canvas.getContext('2d')
  const light=new T.DirectionalLight(0xffeed7,.74)
  light.position.set(-6,12,8)
  light.castShadow=true
  light.shadow.mapSize.set(1024,1024)
  light.shadow.normalBias=.023
  light.shadow.bias=-.00042
  Object.assign(light.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:36})
  scene.add(new T.HemisphereLight(0xfff9f3,0xc3d2cf,.58),light)
  const plane=new T.Plane(new T.Vector3(-1,0,0),.04)
  const ray=new T.Raycaster(),focus=new T.Vector3()
  let exhibit,angle,pitch,distance,width,height,frame=0
  function home(){
   walk=false;angle=.52;pitch=index===3 ? .84 : .555;distance=25.5;focus.set(0,.34,0)
  }
  function controls(){
   for(const [k,on] of Object.entries({cut,walk,pins}))control(k).setAttribute('aria-pressed',String(on))
   q('.sc-arrows').hidden=!walk
   q('.sc-legend').textContent=(walk?t('拖动转向 · 方向键移动','Drag to turn · arrows to move'):t('拖动旋转 · 双指缩放 · 点选结构','Drag to orbit · pinch or scroll to zoom · select structures'))+(ctx?' · CPU':'')
  }
  function text(){
   const s=list[index]
   select.value=String(index)
   info.innerHTML='<div class="eyebrow">'+E(b(s.period))+'</div><h2>'+E(b(s.title))+'</h2>'+
    '<div class="sc-lbl">'+t('情境对照','Compare states')+'</div><div class="sc-toggle">'+s.stages.map((l,i)=>cmd('s'+i,E(b(l)))).join('')+'</div>'+
    '<div class="sc-lbl">'+t('结构解读','Explore structures')+'</div>'+
    s.features.map((f,i)=>'<button class="sc-feature" data-cmd="f'+i+'" aria-expanded="'+(active===i)+'"><span><b>'+(i+1)+'</b>'+E(b(f.title))+'</span><small>'+labels[i]+'</small></button>'+
      '').join('')+
    '<div class="sc-source"><strong>'+t('教学示意 · 非等比例','Teaching model · not to scale')+'</strong><p>'+t('情境或结构对照不一定按年代排列。颜色和位置经过简化。推断供讨论，未经过学术复原审核。','The views need not follow a time sequence. Colour and placement are illustrative. Interpretations await scholarly review.')+'</p>'+
    t('背景参考文献 · 不逐构件背书','Site context, not component-level verification')+'<br>'+E(s.source)+'</div>'
   control('s'+stage).classList.add('primary')
   for(let i=0;i<2;i++)control('s'+i).setAttribute('aria-pressed',String(i===stage))
   for(let i=0;i<3;i++)control('f'+i).setAttribute('aria-pressed',String(i===active))
   for(const m of exhibit.objects)m.material.emissive.set(m.userData.group===active?0x110900:0)
   controls()
   request()
  }
  function load(){
   exhibit?.clear();exhibit=model(T,index,stage,scene)
   A.state.scene={id:list[index].id,stage};A.save()
   text()
  }
  function request(){if(!frame)frame=requestAnimationFrame(draw)}
  function fit(){
   width=Math.max(1,plate.clientWidth);height=Math.max(1,plate.clientHeight)
   camera.aspect=width/height;camera.updateProjectionMatrix()
   if(renderer){
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer.setSize(width,height,false)
   }else{
    const k=Math.min(1.5,1100/Math.max(width,height))
    canvas.width=Math.ceil(width*k);canvas.height=Math.ceil(height*k)
   }
   request()
  }
  function draw(){
   frame=0
   const range=walk?distance:distance*Math.max(1,1.36/camera.aspect)
   const dir=new T.Vector3().setFromSphericalCoords(1,Math.PI/2-pitch,angle)
   if(walk){camera.position.copy(focus);camera.lookAt(focus.clone().sub(dir))}
   else{camera.position.copy(focus).addScaledVector(dir,range);camera.lookAt(focus)}
   camera.updateMatrixWorld();scene.updateMatrixWorld()
   for(const m of exhibit.objects)m.visible=!m.userData.detail||range<=44
   if(renderer){renderer.clippingPlanes=cut?[plane]:[];renderer.render(scene,camera)}
   else raster(T,ctx,camera,exhibit.objects,cut)
   const markers=[]
   exhibit.anchors.forEach((point,i)=>{
    const p=point.clone().project(camera),pin=control('f'+i)
    pin.hidden=!exhibit.objects.some(m=>m.userData.group===i)||!pins||p.z>1||p.z<0||cut&&point.x>.04
    if(pin.hidden)return
    let x=.5*width*(1+p.x),y=.5*height*(1-p.y)
    for(let j=0;j<3&&markers.some(m=>Math.hypot(m.x-x,m.y-y)<36);j++)y-=36
    markers.push({x,y})
    pin.style.left=x+'px';pin.style.top=y+'px'
   })
  }
  function move(h,v){
   focus.x+=Math.cos(angle)*h-Math.sin(angle)*v
   focus.z-=Math.sin(angle)*h+Math.cos(angle)*v
   focus.x=Math.max(-12,Math.min(12,focus.x));focus.z=Math.max(-12,Math.min(12,focus.z))
   request()
  }
  function zoom(f){
   if(walk)move(0,(1-f)*3)
   else distance=Math.max(2.1,Math.min(58,distance*f))
   request()
  }
  function action(k){
   if(k[0]==='f'){active=Number(k[1]);text();return}
   if(k==='s0'||k==='s1'){stage=Number(k[1]);load();return}
   if(k==='prev'||k==='next'||k==='jump'){
    index=k==='jump'?Number(select.value):(index+list.length+(k==='next'?1:-1))%list.length
    stage=1;active=0;cut=false;pins=true;home();load();q('.sc-info').scrollTop=0;return
   }
   if(k==='cut')cut=!cut
   if(k==='pins')pins=!pins
   if(k==='home'){home();cut=false;pins=true}
   if(k==='walk'){
    if(walk)home()
    else{focus.set(1,2.23,9);walk=true;angle=.12;pitch=.12}
   }
   if(k==='in'||k==='out')zoom(k==='in'?.83:1.2)
   if(k==='up'||k==='down')move(0,k==='up'?.7:-.7)
   if(k==='left'||k==='right')move(k==='left'?-.7:.7,0)
   controls();request()
  }
  q('.sc-frame').onclick=e=>{const btn=e.target.closest('[data-cmd]');if(btn)action(btn.dataset.cmd)}
  select.onchange=()=>action('jump')
  canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(Math.sign(e.deltaY)*.12))}
  canvas.onkeydown=e=>{
   const k={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right','+':'in','-':'out','0':'home'}[e.key]
   if(k){e.preventDefault();action(k)}
  }
  const touches=new Map()
  let drag=false,last=0
  const span=()=>{const [p,q]=[...touches.values()];return Math.max(2,Math.hypot(p.x-q.x,p.y-q.y))}
  canvas.onpointerdown=e=>{
   canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId)
   touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
   drag=touches.size>1
   if(drag)last=span()
  }
  canvas.onpointermove=e=>{
   const p=touches.get(e.pointerId)
   if(!p)return
   const dx=e.clientX-p.x,dy=e.clientY-p.y
   if(!drag&&Math.abs(dx)+Math.abs(dy)<4)return
   drag=true;p.x=e.clientX;p.y=e.clientY
   if(touches.size>1){const d=span();zoom(last/d);last=d}
   else if(e.shiftKey)move(-dx*.027,dy*.027)
   else{
    angle-=dx*.009;pitch=Math.max(walk?-1.32:-.24,Math.min(1.49,pitch+dy*.008))
    request()
   }
  }
  canvas.onpointercancel=canvas.onlostpointercapture=e=>touches.delete(e.pointerId)
  canvas.onpointerup=e=>{
   if(!touches.delete(e.pointerId)||drag)return
   const rect=canvas.getBoundingClientRect()
   ray.setFromCamera({x:(e.clientX-rect.left)*2/width-1,y:1-(e.clientY-rect.top)*2/height},camera)
   const hit=ray.intersectObjects(exhibit.objects,false).find(r=>r.object.visible&&(!cut||r.point.x<.04))
   if(hit&&hit.object.userData.group>=0)action('f'+hit.object.userData.group)
  }
  home();load();fit()
  const observer=new ResizeObserver(fit);observer.observe(plate)
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);exhibit.clear();light.shadow.dispose();renderer?.dispose();renderer?.forceContextLoss()}
 }
})()
