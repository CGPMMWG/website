const {browser,server}=require('./site-tools.cjs'),assert=require('node:assert/strict');
(async()=>{const s=await server(),b=await browser();try{
 await Promise.all([{file:'index.html',width:1440},{file:'en/index.html',width:390}].map(async({file,width})=>{
  const p=await b.newPage({viewport:{width,height:900}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  let release;const assets=new Promise(r=>release=r);
  await p.route('**/img/home-cinema/*.webp',async r=>{await assets;await r.continue();});
  await p.route('**/index.html',async r=>{const response=await r.fetch();let html=await response.text();if(!html.includes('id="preloader"'))html=html.replace(/<body[^>]*>/,'const response=await r.fetch();await r.fulfill({response,body:(await response.text()).replace<div id="preloader"></div>');await r.fulfill({response,body:html.replace('</head>','<style id=timing-loader-hold>#preloader{display:flex!important;visibility:visible!important;opacity:1!important}.tm-consent{display:none!important}</style></head>')});});
  await p.goto(s.url+'/'+file,{waitUntil:'domcontentloaded'});
  const hold=p.locator('#timing-loader-hold');
  await p.waitForTimeout(1800);
  assert.equal(await p.locator('.tmc-waiting').count(),1,'wait for loader');
  release();await p.waitForFunction(()=>[...document.querySelectorAll('.tmc-background img')].every(i=>i.complete));
  await p.waitForTimeout(1000);assert.equal(await p.locator('.tmc-waiting').count(),1,'loaded images must not start before loader clears');
  await p.addStyleTag({content:'.tm-consent{display:none!important}'});await hold.evaluate(e=>e.remove());
  await p.waitForFunction(()=>!document.querySelector('.tmc-waiting'));
  const hero=p.locator('#tm-cinema-hero');
  assert.equal(await hero.getAttribute('data-scene'),'0');
  await p.waitForTimeout(1600);assert.equal(await hero.getAttribute('data-scene'),'0','first phrase gets 2.05 seconds');
  await p.waitForFunction(()=>document.querySelector('#tm-cinema-hero').dataset.scene==='1',{},{timeout:5000});
  await p.waitForTimeout(1600);assert.equal(await hero.getAttribute('data-scene'),'1','second phrase stays readable');
  await p.waitForFunction(()=>document.querySelector('#tm-cinema-hero').dataset.scene==='2',{},{timeout:5000});
  await p.waitForTimeout(2200);assert.equal(await hero.getAttribute('data-scene'),'2','longest phrase gets 2.65 seconds');
  await p.waitForFunction(()=>document.querySelector('#tm-cinema-hero').dataset.scene==='3',{},{timeout:5000});
  await p.locator('[data-cinema-replay]').click();await p.waitForFunction(()=>document.querySelector('#tm-cinema-hero').dataset.scene==='0');assert.equal(await hero.getAttribute('data-scene'),'0');
  await p.locator('[data-cinema-skip]').click();assert.equal(await hero.getAttribute('data-scene'),'3');
  await p.locator('[data-cinema-replay]').click();await p.waitForFunction(()=>document.querySelector('#tm-cinema-hero').dataset.scene==='0');await p.evaluate(()=>{document.body.scrollTop=200;window.scrollTo(0,200)});await p.waitForFunction(()=>document.querySelector('#tm-cinema-hero').dataset.scene==='3');assert.ok(await p.evaluate(()=>Math.max(scrollY,document.body.scrollTop)>50),'scroll remains free');await p.reload();assert.equal(await hero.getAttribute('data-scene'),'3','intro does not repeat this session');assert.deepEqual(errors,[]);await p.close();console.log(file+' '+width+': loader gate, assets, reading time, replay and skip passed');
 }));
 const p=await b.newPage({reducedMotion:'reduce'});await p.goto(s.url+'/index.html');assert.equal(await p.locator('#tm-cinema-hero').getAttribute('data-scene'),'3');assert.equal(await p.locator('.tmc-waiting').count(),0);await p.close();console.log('Reduced motion passed');
}finally{await b.close();await s.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
