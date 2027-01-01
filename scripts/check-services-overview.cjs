const assert=require('node:assert/strict'),crypto=require('node:crypto');
const {browser,server,fs,path,root}=require('./site-tools.cjs');
const D=require('../js/services-overview-data.js');
(async()=>{const srv=await server(),b=await browser();try{
 for(const lang of ['es','en'])for(const width of [375,768,1024,1440,1920]){
  const page=await b.newPage({viewport:{width,height:1000},reducedMotion:'reduce'}),errors=[],missing=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(srv.url))missing.push(r.url());});
  await page.goto(srv.url+(lang==='en'?'/en':'')+'/servicios/');await page.addStyleTag({content:'.tm-consent{display:none!important}'});
  await page.waitForFunction(()=>document.querySelector('[data-so-visual]').dataset.webgl==='ready');
  assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('[data-so-need]').count(),6);assert.equal(await page.locator('.so-division').count(),4);assert.equal(await page.locator('[data-so-node]').count(),4);assert.equal(await page.locator('footer').count(),1);
  assert.equal(await page.locator('[data-so-visual]').getAttribute('data-logo-bars'),'4');assert.equal(await page.locator('.detail-back').count(),0);
  assert.equal(await page.locator('.language-selector .lang-menu').isVisible(),false,'language menu initially closed');
  const recommendations=page.locator('[data-so-recommendation]'),buttons=page.locator('[data-so-need]');
  for(let i=0;i<6;i++){
   await buttons.nth(i).click();assert.equal(await buttons.nth(i).getAttribute('aria-checked'),'true');assert.equal(await page.locator('[data-so-need][aria-checked=true]').count(),1);
   const division=D.divisions[D.needs[i].division];assert.equal(await recommendations.locator('h3').textContent(),division.name);assert.equal(await recommendations.locator('[data-so-description]').textContent(),D.copy[lang].recommendations[i]);
   const href=await recommendations.locator('[data-so-link]').getAttribute('href');assert.ok(href.endsWith(division.slug));assert.ok(href.includes(lang==='en'?'/en/servicios/':'/servicios/'));assert.equal((await page.request.get(new URL(href,page.url()).href)).status(),200);
   assert.equal(await page.locator('[data-so-secondary]').isVisible(),i===5);
  }
  await buttons.first().focus();await page.keyboard.press('End');assert.equal(await buttons.nth(5).getAttribute('aria-checked'),'true');await page.keyboard.press('ArrowRight');assert.equal(await buttons.first().getAttribute('aria-checked'),'true');await page.keyboard.press('ArrowDown');assert.equal(await buttons.nth(2).getAttribute('aria-checked'),'true');await page.keyboard.press('Home');
  await page.locator('[data-so-step="3"]').click();assert.equal(await page.locator('[data-so-step="3"]').getAttribute('aria-pressed'),'true');
  const booking=await page.locator('.so-closing .so-button').getAttribute('href');assert.equal(booking,'https://calendly.com/trendmakers/30min');
  for(const a of await page.locator('[data-so-node],.so-division .so-explore').all()){const href=await a.getAttribute('href');assert.equal((await page.request.get(new URL(href,page.url()).href)).status(),200);}
  await page.locator('main').evaluate(async main=>{await Promise.all([...main.querySelectorAll('img')].map(img=>{img.loading='eager';return img.decode();}));});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'no horizontal overflow');
  const initial=await page.locator('nav.tm-floating-nav').evaluate(n=>({links:[...n.querySelectorAll('a')].map(a=>a.getAttribute('href')),services:getComputedStyle(n.querySelector('#nav-servicios')).backgroundColor}));assert.equal(initial.services,'rgba(0, 0, 0, 0)');
  await page.evaluate(()=>{window.scrollTo(0,0);document.body.scrollTop=0;});await page.locator('.so-discover').click();await page.waitForTimeout(150);assert.ok(await page.locator('#service-needs').evaluate(e=>e.getBoundingClientRect().top<200));
  await page.evaluate(()=>{window.scrollTo(0,0);document.body.scrollTop=0;});await page.waitForTimeout(150);
  await page.screenshot({path:path.join(root,'.validation',`services-overview-${lang}-${width}.png`),fullPage:true});
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);await page.close();console.log(lang+' '+width+': six recommendations, links, keyboard, 3D, layout passed');
 }
 const p=await b.newPage({viewport:{width:1440,height:1000}});await p.goto(srv.url+'/servicios/');await p.addStyleTag({content:'.tm-consent{display:none!important}'});await p.waitForTimeout(1600);await p.locator('[data-so-node="0"]').hover();assert.equal(await p.locator('[data-connection="0"]').evaluate(e=>e.classList.contains('is-active')),true);await p.locator('.about-dropdown>.dropdown-toggle').click();await p.locator('.about-dropdown .dropdown-menu a').first().hover();assert.equal(await p.locator('.about-dropdown .dropdown-menu').isVisible(),true);await p.mouse.click(20,180);await p.locator('nav .lang-toggle').click();await p.locator('nav a.lang-option[data-lang="en"]').click();await p.waitForURL('**/en/servicios/');assert.match(await p.locator('h1').innerText(),/business need/);await p.close();console.log('Motion, hover connection, Nosotros and language switching passed');
 const fallback=await b.newPage({reducedMotion:'reduce'});await fallback.route('**/services-overview-3d.js*',r=>r.abort());await fallback.goto(srv.url+'/servicios/');assert.equal(await fallback.locator('.so-isotype-fallback').isVisible(),true);await fallback.locator('[data-so-need="4"]').click();assert.match(await fallback.locator('[data-so-link]').getAttribute('href'),/data-analytics/);await fallback.close();
 const noJS=await b.newPage({javaScriptEnabled:false,reducedMotion:'reduce'});await noJS.goto(srv.url+'/servicios/');assert.equal(await noJS.locator('.so-division .so-explore,.ail-feature .ail-explore').count(),4);assert.equal(await noJS.locator('.so-isotype-fallback').isVisible(),true);await noJS.close();console.log('Reduced motion, blocked WebGL and no-JS navigation passed');
}finally{await b.close();await srv.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
