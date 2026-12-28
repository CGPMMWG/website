const assert=require('node:assert/strict');
const {fs,path,root,browser,server}=require('./site-tools.cjs');
async function main(){
 const chrome=await browser(),local=await server();
 try{
  for(const javaScriptEnabled of [false,true]){
   const page=await chrome.newPage({javaScriptEnabled,viewport:{width:1440,height:1000},reducedMotion:'reduce'});
   await page.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
   for(const route of ['/','/en/','/servicios/web-ecommerce.html','/en/servicios/web-ecommerce.html']){
    await page.goto(local.url+route,{waitUntil:'load'});
    await page.evaluate(()=>document.fonts.ready);
    const data=await page.evaluate(()=>({text:document.body.textContent,heading:getComputedStyle(document.querySelector('#intro-title')||document.querySelector('h1')).fontFamily,inter:document.fonts.check('400 16px Inter'),space:document.fonts.check('700 32px "Space Grotesk"'),overflow:document.documentElement.scrollWidth-innerWidth}));
    assert.ok(!/M\?s|m\?s|Dise\?o|Integraci\?n|necesit\?s|Let\?s|\uFFFD/.test(data.text),route+': damaged text');
    assert.ok(data.inter,route+': local Inter availability');
    assert.ok(/^"?Inter"?(?:,|$)/.test(data.heading),route+': heading font '+data.heading);
    assert.ok(data.overflow<=1,route+': overflow');
    if(route==='/')assert.ok(data.text.includes('Más ingresos, menos costos y equipos más productivos.'),'static and runtime accents');
    if(route==='/'||route==='/en/'){
     const styles=await page.evaluate(()=>['intro-title','services-title'].map(id=>{const s=getComputedStyle(document.getElementById(id));return {family:s.fontFamily,weight:s.fontWeight,spacing:s.letterSpacing,size:s.fontSize,line:s.lineHeight};}));
     assert.deepEqual(styles[1],styles[0],route+': consistent section heading typography');
    }
   }
   await page.close();
  }
  // Capture the two reported sections with local fonts and external requests blocked.
  const page=await chrome.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  await page.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  await page.goto(local.url);await page.evaluate(()=>document.fonts.ready);
  const reject=page.getByRole('button',{name:'Rechazar analítica'});if(await reject.isVisible())await reject.click();
  for(const id of ['intro-title','services-title']){
   const heading=page.locator('#'+id);await heading.scrollIntoViewIfNeeded();await page.waitForTimeout(800);
   await fs.mkdir(path.join(root,'.validation'),{recursive:true});
   await page.screenshot({path:path.join(root,'.validation',id+'-typefix.png')});
  }
  await page.close();console.log('PASS: UTF-8 text, static/runtime accents, local Inter, matching section heading typography and layout in ES/EN.');
 }finally{await chrome.close();await local.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
