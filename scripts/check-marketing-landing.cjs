const assert=require('node:assert/strict');
const {browser,server,fs,path,root}=require('./site-tools.cjs');
async function main(){const local=await server(),chrome=await browser();const errors=[];
 try{
  for(const lang of ['es','en']){
   const prefix=lang==='en'?'en/':'';
   for(const width of [1920,1440,1366,1024,768,390,375]){
    const view=await chrome.newPage({viewport:{width,height:1000}}),pageErrors=[];
    view.on('pageerror',e=>pageErrors.push(e.message));view.on('response',r=>{if(r.url().startsWith(local.url)&&r.status()>=400)pageErrors.push(r.status()+' '+r.url());});
    await view.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
    await view.goto(local.url+'/'+prefix+'servicios/marketing-automation.html');
    await view.waitForTimeout(1600);await view.addStyleTag({content:'.tm-consent{display:none!important}'});
    assert.equal(await view.locator('h1').count(),1);assert.equal(await view.locator('.ml-specialty').count(),6);assert.equal(await view.locator('.ml-faq-list details').count(),8);
    assert.equal(await view.locator('.ml-problem.is-selected').count(),1);assert.equal(await view.locator('.ml-faq-list details[open]').count(),1);
    assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+lang+width);
    const columns=await view.locator('.ml-specialties').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);assert.equal(columns,width>900?3:width>600?2:1);
    await view.waitForFunction(()=>document.querySelector('[data-counter="leads"]').textContent==='320',{},{timeout:7000});
    await view.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
    assert.deepEqual(await view.locator('img').evaluateAll(es=>es.filter(i=>!i.naturalWidth).map(i=>i.src)),[]);
    const links=await view.locator('a[href]').evaluateAll(es=>es.map(e=>e.href));for(const href of links){const u=new URL(href);if(u.origin!==local.url)continue;const file=path.join(root,decodeURIComponent(u.pathname),u.pathname.endsWith('/')?'index.html':'');assert((await fs.stat(file)).isFile(),'missing link '+href);}
    await view.locator('.ml-specialty').first().scrollIntoViewIfNeeded();await view.waitForFunction(()=>Number(getComputedStyle(document.querySelector('.ml-specialty')).opacity)>.999,{},{timeout:5000});
    // Functional interactions on desktop and small mobile in both locales.
    if([1440,375].includes(width)){
     await view.locator('[data-problem="0"]').click();const status=view.locator('[data-status="0"]');const before=await status.textContent();await status.click();assert.notEqual(await view.locator('[data-status="0"]').textContent(),before);
     for(let i=0;i<4;i++){await view.locator(`[data-crm="${i}"]`).click();assert.equal(await view.locator('[data-crm][aria-selected="true"]').getAttribute('data-crm'),String(i));}
     await view.locator('[data-problem="1"]').click();await view.locator('[data-funnel="3"]').click();assert.equal(await view.locator('[data-funnel="3"]').getAttribute('aria-pressed'),'true');
     await view.locator('[data-problem="2"]').click();const value=await view.locator('.ml-demo-stats strong').first().textContent();await view.locator('[data-campaign-platform]').selectOption('google');assert.notEqual(await view.locator('.ml-demo-stats strong').first().textContent(),value);await view.locator('[data-campaign-days]').selectOption('7');assert.equal(await view.locator('[data-campaign-days]').inputValue(),'7');
     await view.locator('[data-problem="3"]').click();await view.locator('[data-brand="2"]').click();assert.equal(await view.locator('[data-brand="2"]').getAttribute('aria-pressed'),'true');assert.equal(await view.locator('[data-problem][aria-expanded="true"]').count(),1);
     if(width===375)assert(await view.locator('[data-problem="3"]').evaluate(b=>b.closest('.ml-problem').contains(document.querySelector('.ml-demo-frame'))));
     for(let i=0;i<6;i++){const card=view.locator(`[data-specialty="${i}"]`);await card.click();await view.waitForTimeout(380);assert(await view.locator('dialog').evaluate(e=>e.open));assert(await view.locator('dialog ul li').count()>=9);await view.keyboard.press('Shift+Tab');assert(await view.locator('dialog').evaluate(e=>e.contains(document.activeElement)));await view.keyboard.press('Escape');await view.waitForTimeout(320);assert.equal(await view.locator('dialog').evaluate(e=>e.open),false);assert(await card.evaluate(e=>e===document.activeElement));}
     await view.locator('[data-specialty="0"]').click();await view.waitForTimeout(380);await view.locator('.ml-drawer-close').click();await view.waitForTimeout(320);assert.equal(await view.locator('dialog').evaluate(e=>e.open),false);
     await view.locator('[data-case-next]').click();assert.match(await view.locator('.ml-case-controls output').textContent(),/02/);await view.locator('.ml-case-carousel').focus();await view.keyboard.press('ArrowRight');assert.match(await view.locator('.ml-case-controls output').textContent(),/03/);await view.locator('[data-case-next]').click();assert.match(await view.locator('.ml-case-controls output').textContent(),/01/);
     if(width===375){await view.locator('.ml-case-carousel').dispatchEvent('pointerdown',{pointerType:'touch',clientX:300,clientY:300});await view.locator('.ml-case-carousel').dispatchEvent('pointerup',{pointerType:'touch',clientX:100,clientY:300});assert.match(await view.locator('.ml-case-controls output').textContent(),/02/);}
     for(let i=0;i<8;i++){if(!await view.locator('.ml-faq-list details').nth(i).evaluate(e=>e.open))await view.locator('.ml-faq-list summary').nth(i).click();assert.equal(await view.locator('.ml-faq-list details[open]').count(),1);}
     await view.locator('[data-problem="0"]').click();
    }
    await view.evaluate(()=>{document.querySelectorAll('.ml-reveal,.ml-timeline').forEach(e=>e.classList.add('is-visible'));});await view.waitForTimeout(1200);await view.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    if([1920,1440,768,390].includes(width))await view.screenshot({path:path.join(root,'.validation',`marketing-final-${lang}-${width}.png`),fullPage:true});
    assert.deepEqual(pageErrors,[]);console.log(`PASS Marketing & Growth ${lang} ${width}px`);await view.close();
   }
  }
  const reduced=await chrome.newPage({reducedMotion:'reduce'});await reduced.goto(local.url+'/servicios/marketing-automation.html');assert.equal(await reduced.locator('.mp-stage animateMotion').count(),0);assert.equal(await reduced.locator('.ml-specialty').first().evaluate(e=>getComputedStyle(e).opacity),'1');await reduced.close();console.log('PASS reduced motion');
 }finally{await chrome.close();await local.close();}
}
main().catch(e=>{console.error(e);process.exit(1);});
