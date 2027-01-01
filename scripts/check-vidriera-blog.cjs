const assert=require('node:assert/strict');
const fs=require('node:fs');
const {browser,server}=require('./site-tools.cjs');
const route='/blog/web-vidriera-o-vendedor.html';
(async()=>{
 const s=await server();let b;
 try{
  b=await browser();
  for(const width of [1440,390]){
   const p=await b.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.url().startsWith(s.url)&&r.status()>=400)errors.push(r.status()+' '+r.url());});
   await p.route('**/*',r=>r.request().url().startsWith(s.url)?r.continue():r.abort());
   await p.goto(s.url+route);
   await p.evaluate(()=>document.fonts.ready);
   await p.addStyleTag({content:'.tm-consent{display:none!important}'});
   assert.equal(await p.locator('h1').count(),1);
   assert.equal(await p.locator('.article-image img').evaluate(i=>i.complete&&i.naturalWidth>0),true);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'horizontal overflow at '+width);
   const box=p.locator('#prueba'),fields=box.locator('fieldset');
   assert.equal(await fields.count(),6);
   for(let i=0;i<6;i++)await fields.nth(i).locator('input[value="0"]').check();
   assert.match(await box.locator('output').textContent(),/6 de 6 respuestas/);
   assert.match(await box.locator('output').textContent(),/El recorrido funcion/);
   await fields.nth(5).locator('input[value="1"]').check();
   assert.match(await box.locator('output').textContent(),/punto 6/);
   await box.locator('button').click();
   assert.equal(await box.locator('input:checked').count(),0);
   assert.match(await box.locator('output').textContent(),/0 de 6 respuestas/);
   await p.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';document.body.style.scrollBehavior='auto';document.body.scrollTop=0;document.documentElement.scrollTop=0;window.scrollTo({top:0,behavior:'instant'});});
   await p.waitForTimeout(150);
   fs.mkdirSync('.validation',{recursive:true});
   await p.screenshot({path:'.validation/vidriera-'+width+'.png'});
   await p.goto(s.url+'/blog/');
   for(const slug of ['marketing-para-pymes-acciones-concretas-para-crecer-es','marketing-para-pymes-con-acciones-concretas','digital-marketing-for-pymes','guia-marketing-pymes'])assert.equal(await p.locator('#blog-list a[href*="'+slug+'"]').count(),0);
   assert.equal(await p.locator('#blog-list > .blog-card').first().getAttribute('href'),route);
   await p.locator('#blog-list > .blog-card').first().click();
   assert.equal(new URL(p.url()).pathname,route);
   await p.goto(s.url+'/');
   const feature=p.locator('.home-blog-layout > a').first();
   assert.equal(await p.locator('.home-blog-layout > a, .home-blog-mini').count(),3);
   assert.equal(new URL(await feature.getAttribute('href'),p.url()).pathname,route);
   assert.match(await p.locator('#blog-article-title').textContent(),/vidriera/);
   await p.goto(s.url+'/en/');
   assert.equal(new URL(await p.locator('.home-blog-layout > a').first().getAttribute('href'),p.url()).pathname,route);
   assert.match(await p.locator('#blog-article-title').textContent(),/storefront/);
   assert.deepEqual(errors,[]);
   await p.close();console.log('PASS '+width+': article, image, responsive layout, checklist, reset and featured links');
  }
 }finally{await b?.close();await s.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
