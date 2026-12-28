const assert=require('node:assert/strict');
global.AT={};require('../src/sim');
const {setup,advance,trace,advice,scores}=AT.simEngine;
let periods=0,diverged=0,shockCount=0;
for(const task of AT.challenges){
 const model=AT.models.find(m=>m.id===task.model);
 const c={...setup(model,task),horizon:60,onset:4,force:8};
 const f=[{z:c.initial}],idle=[{z:c.initial}],calm=[{z:c.initial}];
 for(let i=1;i<=60;i++){
  const a=advance(c,f[i-1].z,{tax:2,items:task.plan.pair},i);
  f.push(a);
  const g=advance(c,idle[i-1].z,{tax:2,items:[]},i);
  idle.push(g);
  const h=advance({...c,force:0},calm[i-1].z,{tax:a.tax,items:a.items},i);
  calm.push(h);
  if(c.shock!=='o')assert.equal(a.external,[8,4.8,2.4][i-4]||0);
  if(i<4)assert.deepEqual(a.z,h.z);
  if(i===4&&c.shock!=='o'){assert.notDeepEqual(a.z,h.z);shockCount++}
  if([1,4,7,30,60].includes(i)){
    const x=trace(c,f,i);
    assert.deepEqual(x.baseline,g.z);assert.deepEqual(x.calm,h.z);
  }
  assert(Object.values(a.z).every(v=>Number.isFinite(v)&&v>=0&&v<=100));
  assert(Number.isFinite(scores(c,a.z).score));periods++
 }
 if(JSON.stringify(f[60].z)!==JSON.stringify(idle[60].z))diverged++;
 const crisis=advance(c,{...c.initial,v:11,y:40},advice(c,c.initial),1);
 assert(crisis.crisis&&crisis.items.length<=1);
 const locked=advance({...c,allowed:[]},c.initial,{tax:2,items:task.plan.pair},1);
 assert.equal(locked.items.length,0);assert(!locked.combo);
}
assert.equal(diverged,80);
console.log('PASS',periods,'decision steps + two replay controls per step,',shockCount,'delayed shocks,',diverged,'distinct active vs idle outcomes at step 60, crisis and policy caps');
