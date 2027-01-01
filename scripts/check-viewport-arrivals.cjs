const {browser,server,fs,path,root}=require('./site-tools.cjs'),assert=require('node:assert/strict');
(async()=>{const srv=await server(),b=await browser();try{
 for(const lang of ['es','en'])for(const width of [390,1440]){
  const p=await b.newPage({viewport:{width,height:950}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(srv.url+'/'+(lang==='en'?'en/':'')+'index.html');await p.addStyleTag({content:'.tm-consent{display:none!important}'});
  const blog=p.locator('.blog-header'),method=p.locator('.why-card').first(),service=p.locator('.glass-service-tile').first();
  await p.waitForFunction(()=>document.querySelector('.blog-header')?.dataset.tmReveal==='pending');
  assert.equal(await blog.evaluate(e=>getComputedStyle(e).opacity),'0');assert.equal(await p.locator('#inicio').evaluate(e=>e.classList.contains('impact-formed')),false);
  // Complete the actual cinematic sequence before scrolling down the page.
  await p.waitForFunction(()=>window.TMScrollMotion?.ready(),null,{timeout:20000});await p.waitForTimeout(300);
  for(const el of [blog,method,service])assert.equal(await el.getAttribute('data-tm-reveal'),'pending','offscreen entrance remains pending after intro');
  assert.equal(await p.locator('.glass-service-card.is-art-visible').count(),0,'art queue has not run offscreen');
  await p.locator('#inicio').evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}));await p.waitForFunction(()=>document.querySelector('#inicio').classList.contains('impact-formed'));
  assert.equal(await p.locator('#inicio .impact-item').first().getAttribute('data-tm-reveal'),'entered');
  await service.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}));await p.waitForFunction(()=>document.querySelector('.glass-service-tile').dataset.tmReveal==='entered');
  await p.waitForFunction(()=>document.querySelector('.glass-service-card').classList.contains('is-art-visible'));assert.equal(await blog.getAttribute('data-tm-reveal'),'pending');
  await method.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}));await p.waitForFunction(()=>document.querySelector('.why-card').dataset.tmReveal==='entered');assert.equal(await blog.getAttribute('data-tm-reveal'),'pending');
  await blog.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}));await p.waitForFunction(()=>document.querySelector('.blog-header').dataset.tmReveal==='entered');await p.waitForTimeout(900);
  assert.equal(await blog.evaluate(e=>getComputedStyle(e).opacity),'1');assert.equal(await blog.evaluate(e=>e.style.getPropertyValue('translate')),'','temporary styles cleaned up');
  await p.locator('#inicio').evaluate(e=>e.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(150);await blog.evaluate(e=>e.scrollIntoView({behavior:'instant'}));assert.equal(await blog.getAttribute('data-tm-reveal'),'entered','entrance does not restart while navigating');
  await p.screenshot({path:path.join(root,'.validation',`viewport-arrival-${lang}-${width}.png`)});assert.deepEqual(errors,[]);await p.close();console.log(lang+' '+width+': intro gate, on-arrival text/cards/art, cleanup and one-shot entry passed');
 }
 const p=await b.newPage({reducedMotion:'reduce'});await p.goto(srv.url+'/index.html');await p.waitForTimeout(200);assert.equal(await p.locator('.blog-header').evaluate(e=>getComputedStyle(e).opacity),'1');await p.close();
 const staticPage=await b.newPage({javaScriptEnabled:false});await staticPage.goto(srv.url+'/index.html');assert.equal(await staticPage.locator('.blog-header').evaluate(e=>getComputedStyle(e).opacity),'1');await staticPage.close();console.log('Reduced motion and no-JavaScript homepage remain fully visible');
}finally{await b.close();await srv.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
