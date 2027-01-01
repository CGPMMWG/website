const {browser,server,fs,path,root}=require('./site-tools.cjs'),assert=require('node:assert/strict');
(async()=>{const srv=await server(),b=await browser();try{
 for(const lang of ['es','en'])for(const width of [390,1440]){
  const p=await b.newPage({viewport:{width,height:950}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(srv.url+'/'+(lang==='en'?'en/':'')+'servicios/ia-hub.html');await p.addStyleTag({content:'.tm-consent{display:none!important}'});
  assert.equal(await p.locator('[data-ai-scenario]').count(),5);await p.locator('[data-ai-lab-open]').click();
  await p.locator('[data-ail-option="1"]').click();await p.locator('[data-ail-next]').click();await p.locator('[data-ail-option="2"]').click();
  await p.locator('[data-ail-action="back"]').click();assert.equal(await p.locator('[data-ail-option="1"]').getAttribute('aria-checked'),'true');
  await p.locator('[data-ail-next]').click();assert.equal(await p.locator('[data-ail-option="2"]').getAttribute('aria-checked'),'true');await p.locator('[data-ail-next]').click();
  await p.locator('[data-ail-option="0"]').click();await p.locator('[data-ail-next]').click();await p.waitForTimeout(500);
  assert.equal(await p.locator('.ail-processing-pane').isVisible(),true);await p.waitForSelector('.ail-results');assert.equal(await p.locator('[data-ail-flow]').count(),5);
  const [download]=await Promise.all([p.waitForEvent('download'),p.locator('[data-ail-action="download"]').click()]);const file=path.join(root,'.validation',`ai-subpage-${lang}-${width}.pdf`);await download.saveAs(file);assert.equal((await fs.readFile(file)).subarray(0,8).toString(),'%PDF-1.4');
  await p.keyboard.press('Escape');assert.equal(await p.locator('[data-ai-lab-open]').evaluate(e=>e===document.activeElement),true);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);
  await p.locator('.ai-lab-entry').screenshot({path:path.join(root,'.validation',`ai-subpage-entry-${lang}-${width}.png`)});await p.close();console.log(lang+' '+width+': shared diagnosis, processing, PDF, back navigation and focus passed');
 }
 const p=await b.newPage({reducedMotion:'reduce'});await p.goto(srv.url+'/servicios/ia-hub.html');await p.addStyleTag({content:'.tm-consent{display:none!important}'});
 await p.locator('[data-specialty="0"]').click();await p.locator('[data-ai-related]').click();await p.waitForTimeout(100);assert.equal(await p.locator('[data-ai-scenario="2"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('dialog[open]').count(),0);await p.close();console.log('Existing specialty-to-simulation routing preserved');
}finally{await b.close();await srv.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
