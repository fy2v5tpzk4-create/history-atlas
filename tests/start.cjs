// Use a clean browser context. No external requests or private data.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const pw = require('playwright');
const engine = process.argv[2] || 'webkit';

(async () => {
  const b = await pw[engine].launch({executablePath:process.env.BROWSER_BIN || undefined});
  try {
    const ctx = await b.newContext({viewport:{width:1200,height:820},acceptDownloads:true});
    const errors = [];
    await ctx.route(/^https?:/, r => {errors.push('Network request'); return r.abort()});
    const p = await ctx.newPage();
    p.setDefaultTimeout(9000);
    p.on('pageerror', e => {errors.push(e.message); console.error(e.message)});
    p.on('console', m => {if(m.type()==='error')console.error(m.text().slice(0,100))});
    await p.goto(pathToFileURL('dist/History-Atlas.html').href);
    await ctx.setOffline(true);
    const click = sel => p.locator(sel).first().click();
    const mode = m => click('[data-go='+m+']');
    await p.waitForFunction(()=>document.querySelector('#canvas')?.yearDrawn === 1914);
    assert.deepEqual(await p.evaluate(()=>[AT.version,AT.land.features.length,AT.events.length,
        AT.sources.length,AT.records.length,AT.storage().snapshot().edition]),
        ['0.9.0-rc.1',127,0,0,20,'public']);
    assert(await p.evaluate(()=>['geo','questions','tasks','studentFiles','readings','debrief',
        'inquiries','classMaps'].every(k=>!(k in AT))));
    assert(await p.evaluate(()=>{
      const {migrate,snapshot}=AT.storage();
      const d=snapshot(); migrate(d); delete d.edition;
      try {migrate(d);return false} catch {return true}
    }));
    await click('[data-do=next]');
    await p.waitForFunction(()=>document.querySelector('#canvas').yearDrawn===1920);
    await click('[data-do=compare]');
    await p.waitForFunction(()=>document.querySelector('#second').yearDrawn===1914);
    await click('#lang');
    assert.match(await p.locator('.mapnote').innerText(),/no historical boundaries/i);
    for (const m of ['sim','decision','sandbox']) {
      await mode(m); await click('[data-sm=step]');
      assert.equal(await p.evaluate(k=>AT.state.sim[k].n,m),1);
    }
    await mode('scene');
    await click('[data-cmd=next]'); await click('[data-cmd=cut]');
    assert.equal(await p.locator('.sc-switch select').inputValue(),'1');
    await mode('exam');
    await click('[data-do=new]');
    await p.fill('.xpEdit [name=name]','Test');
    await p.fill('.xpEdit [name=brief]','Test prompt');
    await click('.xpEdit button.primary');
    await click('[data-do=add]');
    await p.fill('.xpEdit [name=name]','Prompt');
    await click('.xpEdit button.primary');
    await click('[data-do=task]');
    await p.fill('[data-field=text]','Local response');
    await click('[data-do=submit]');
    assert.equal(await p.evaluate(()=>AT.state.exam.log.length),1);
    await click('[data-do=view][data-val=teach]');
    const btn = p.locator('[data-do=export][data-val=paper]');
    await btn.locator('..').locator('select').selectOption('json');
    const [download]=await Promise.all([p.waitForEvent('download'),btn.click()]);
    const paper=fs.readFileSync(await download.path(),'utf8');
    assert(paper.includes('Prompt')&&!paper.includes('Local response'));
    await mode('map');
    assert.deepEqual(errors,[]);
    console.log('PASS',engine,b.version(),'local file, public scope, map, EN, simulations, 3D, custom course, blank paper, no HTTP(S) or page errors');
  } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
