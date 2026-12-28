'use strict'
// Run with: node tests/sim.cjs
const assert=require('node:assert/strict')
global.AT={}
require('../src/sim.js')
const {models,challenges,simEngine:{setup,advance,advice,scores,limits}}=AT
const unique=(rows,f)=>assert.equal(new Set(rows.map(f)).size,rows.length)
assert.equal(models.length,30)
assert.equal(challenges.length,80)
for(const list of [models,challenges]){
 unique(list,d=>d.id)
 for(const k of [0,1])unique(list,d=>d.title[k])
}
unique(models,m=>m.mechanism[1])
unique(challenges,d=>d.plan.title[0])
unique(challenges,d=>d.model+'.'+d.shock+'.'+d.target)
const inputs=new Set(),outputs=new Set(),policies=new Set()
let branches=0
function valid(f){
 assert.equal(Object.keys(f.z).length,20)
 assert(Object.values(f.z).every(v=>Number.isFinite(v)&&v>=0&&v<=100))
 assert(Object.values(f.regional).every(Number.isFinite))
}
for(const m of models){
 const c=setup(m)
 let z=c.initial
 for(let n=1;n<=60;n++){
   const cmd=advice(c,z)
   assert(cmd.items.length<=limits(c,z))
   const f=advance(c,z,cmd,n)
   valid(f)
   assert.notDeepEqual(f.z,z)
   z=f.z
   inputs.add(cmd.items.join('/'))
   policies.add(f.ai)
 }
 outputs.add(JSON.stringify(z))
}
assert.equal(outputs.size,30)
assert(inputs.size>10)
const unsolved=[]
for(const d of challenges){
 const m=models.find(x=>x.id===d.model)
 assert(m)
 const c=setup(m,d),z=c.initial
 assert.equal(d.plan.pair.length,2)
 assert.equal(new Set(d.plan.pair).size,2)
 assert(Object.keys(d.plan.delta).every(k=>k in z))
 assert(d.plan.delta[d.target]>0)
 assert(d.plan.pair.every(k=>c.allowed.includes(k)))
 const first=advance(c,z,{tax:2,items:d.plan.pair},1)
 valid(first)
 assert(first.combo)
 assert.deepEqual(first,advance(c,z,{tax:2,items:d.plan.pair},1))
 assert.notDeepEqual(first.z,advance(c,z,{tax:2,items:[]},1).z)
 assert.notDeepEqual(first.z,advance({...c,task:''},z,{tax:2,items:d.plan.pair},1).z)
 assert.notDeepEqual(first.z,advance({...c,shock:'o'},z,{tax:2,items:d.plan.pair},1).z)
 assert.equal(advance({...c,allowed:[]},z,{tax:9,items:d.plan.pair},1).items.length,0)
 assert.equal(advance(c,{...z,v:0},{tax:1,items:d.plan.pair},1).items.length,0)
 const viable=new Set()
 const focus={x:'d',s:'w',y:'t'}[d.target]||d.target
 for(const tax of [1,2,3]){
   for(const plan of [d.plan.pair,[focus,'w','i'],[focus,'i','r'],[focus,'g','a'],[focus,'d','k'],[focus,'n','t']]){
     let z=c.initial
     for(let i=1;i<=c.horizon;i++){
       const frame=advance(c,z,{tax,items:plan},i)
       valid(frame)
       z=frame.z
     }
     const result=scores(c,z)
     assert(result.score>=0&&result.score<=100)
     if(result.met&&result.score>=50)viable.add(plan.slice(0,2).sort().join())
     branches++
   }
 }
 if(viable.size<2)unsolved.push(d.id)
}
assert.deepEqual(unsolved,[])
const c=setup(models[0]),z=c.initial
const easy=advance(c,{...z,h:88,n:88,d:88},{items:['t'],tax:2},1)
const crisis=advance(c,{...z,h:10,v:2,y:10},{items:['t'],tax:2},1)
const linked={...z,h:65,d:70,n:80,q:80,l:80}
const normal=advance({...c,shock:'o'},linked,{items:['t'],tax:2},1)
const disrupted=advance({...c,shock:'b',force:12},linked,{items:['t'],tax:2},1)
assert(normal.flows[0]>disrupted.flows[0]&&normal.flows[2]<disrupted.flows[2])
assert(normal.flows[4]>0)
assert(advance(c,{...linked,l:12},{items:[],tax:2},1).flows[4]<0)
assert.equal(easy.ai,2)
assert.equal(crisis.ai,0)
assert(crisis.crisis)
assert.notEqual(easy.imports,crisis.imports)
assert.notDeepEqual(advice(c,z),advice(c,{...z,v:12,j:20}))
console.log('SIM PASS | 30 models × 60 steps, 80 tasks × 18 branches = '+branches+' runs, ≥2 viable policy mixes/task, '+inputs.size+' autonomous policy mixes, trade response, budgets, shock, crisis, teacher restrictions, reproducibility')
if(process.argv.includes('--browser')){
const {chromium}=require('playwright'),fs=require('fs')
const executablePath=process.env.CHROMIUM_PATH||undefined
;(async()=>{
let browser=await chromium.launch({executablePath})
let p=await browser.newPage({viewport:{width:1280,height:820}})
p.setDefaultTimeout(4000)
let errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.setContent('<!DOCTYPE html><meta charset=utf-8><head><style>'+['atlas','sim'].map(x=>fs.readFileSync('src/'+x+'.css')).join('\n')+'</style></head><body><div id="root"></div><dialog id="pop"></dialog><div id="toast"></div><script>'+['core','sim'].map(x=>fs.readFileSync('src/'+x+'.js')).join('\n')+'</script>')
await p.evaluate(()=>{AT.state.lang='en';let clear;AT.go=(m,id)=>{clear?.();clear=AT.renderSim(document.querySelector('#root'),m,id)};AT.go('decision','d47')})
const click=a=>p.locator('[data-sm="'+a+'"]').click()
const field=a=>p.locator('[data-smfield="'+a+'"]')
const snap=()=>p.evaluate(()=>AT.state.sim)
assert.equal(await p.locator('select[data-smfield=speed] option').count(),5)
await click('plan')
await click('step')
assert.equal((await snap()).decision.frames[1].combo,true)
await click('compare')
assert.equal((await snap()).decision.ref.length,2)
await click('step')
await click('fork')
assert.equal((await snap()).sandbox.c.task,'d47')
await click('edit')
await p.locator('[name=label]').fill('Synthetic <script>alert(0)</script>')
await p.locator('[name=force]').fill('16')
await p.locator('[name=v]').fill('0')
await p.locator('.sm-editor button').click()
assert.equal((await snap()).sandbox.c.force,16)
assert.equal(await p.locator('[data-sm=plan]').isDisabled(),true)
await click('step')
await field('speed').selectOption('4')
await click('play')
await p.waitForTimeout(620)
await click('play')
assert((await snap()).sandbox.n>1)
await field('cursor').evaluate(x=>{x.value='0';x.dispatchEvent(new Event('change',{bubbles:true}))})
await click('step')
assert.equal((await snap()).sandbox.n,1)
let pr=p.waitForEvent('download')
await click('save')
let file=await pr
let tmp=await file.path()
await field('model').selectOption('m30')
await field('upload').setInputFiles(tmp)
await p.waitForTimeout(150)
assert.equal((await snap()).sandbox.c.force,16)
pr=p.waitForEvent('download')
await click('export')
file=await pr
assert((await file.suggestedFilename()).endsWith('html'))
assert(!fs.readFileSync(await file.path(),'utf8').includes('<script>'))
for(let width of [375,640,768,910,1012,1180,1380]){
 await p.setViewportSize({width,height:780})
 for(const lang of ['en','zh']){
 await p.evaluate(lang=>{AT.state.lang=lang;AT.go('decision','d2')},lang)
 let info=await p.locator('#root').evaluate(x=>[x.scrollWidth,x.clientWidth])
 assert(info[0]<=info[1],width+' overflow '+info)
 }
}
let count=await p.evaluate(()=>{
 for(const d of AT.challenges){AT.go('decision',d.id);if(!document.querySelector('[data-sm=plan]').textContent.includes(d.plan.title[0])||/\d+\.\d{5,}/.test(document.getElementById('root').innerText))throw Error(d.id)}
 return AT.challenges.length
})
assert.equal(count,80)
assert.deepEqual(errors,[])
console.log('SIM browser PASS | 80 task panels, en+zh 375–1380, step/replay, baseline, sandbox, editor, timer, scenario round trip, safe HTML report')
await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})
}
