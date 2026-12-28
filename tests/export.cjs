const fs=require('fs'),{chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.BROWSER_BIN||chromium.executablePath()});
try{
let p=await browser.newPage({offline:true});await p.setContent(fs.readFileSync('dist/History-Atlas.html','utf8'));
let rows=[['日期','事件 / Event'],[1914,'七月危机 / July Crisis'],[1919,'凡尔赛条约 / Treaty of Versailles'],['备注','=Test, "notes"']];
for(let format of ['docx','csv','json','html','pdf']){
 let downloaded=p.waitForEvent(format==='pdf'?'popup':'download',{timeout:5000});
 await p.evaluate(([rows,f])=>AT.exportFile('classroom',rows,f),[rows,format]);
 let f=await downloaded,name='dist/test.'+format;
 if(format==='pdf'){await f.waitForLoadState();assert((await f.locator('body').textContent()).includes('凡尔赛'));await f.pdf({path:name});await f.close()}
 else await f.saveAs(name);
 assert(fs.statSync(name).size>60)
}
assert.deepEqual(JSON.parse(fs.readFileSync('dist/test.json')),rows);
assert(fs.readFileSync('dist/test.csv','utf8').includes("'=Test"));
console.log('PASS DOCX, CSV, JSON, HTML, PDF print view')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
