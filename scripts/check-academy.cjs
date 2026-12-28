const assert=require('node:assert/strict');
const {fs,path,root,browser,server}=require('./site-tools.cjs');
const api=require('../js/academy-catalog.js');
async function main(){
 const chrome=await browser(),local=await server();const errors=[],missing=[];
 try{
  const page=await chrome.newPage({reducedMotion:'reduce'});
  await page.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(local.url)&&r.status()>=400)missing.push(r.url());});
  for(const lang of ['es','en'])for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:1000});
   const prefix=lang==='en'?'/en/':'/';
   await page.goto(local.url+prefix+'academy/',{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(150);
   const data=await page.evaluate(()=>({
    cards:[...document.querySelectorAll('#programas .track-card')].map(card=>({title:card.querySelector('h3').textContent,description:card.querySelector('.track-description').textContent,meta:card.querySelector('.track-meta').textContent,tags:[...card.querySelectorAll('li')].map(el=>el.textContent),fit:card.querySelector('.track-fit').textContent,cta:card.querySelector('.track-cta').textContent.trim(),href:card.href,image:card.querySelectorAll('img').length,soon:!!card.querySelector('.track-status'),rows:[...card.children].map(el=>el.getBoundingClientRect().top)})),
    stats:[...document.querySelectorAll('.panel-footer .panel-stat strong')].map(el=>el.textContent),
    columns:getComputedStyle(document.querySelector('.track-grid')).gridTemplateColumns.split(' ').length,
    banner:document.querySelectorAll('.mc-banner').length,
    immediatelyAfter:document.querySelector('.track-grid').nextElementSibling.classList.contains('mc-banner'),
    bannerHeight:document.querySelector('.mc-banner').offsetHeight,
    school:/School of|Escuela de/.test(document.querySelector('main').textContent),
    removed:/Administración y Gestión de Empresas|Finanzas para Emprendedores|Creación de Contenido con IA|AI Content Creation/.test(document.querySelector('main').textContent),
    overflow:document.documentElement.scrollWidth-innerWidth,
    title:document.getElementById('programs-title').textContent,
    booking:document.querySelector('[data-masterclass-booking]').textContent,
    second:document.querySelector('.mc-secondary').href
   }));
   const label=lang+' '+width;
   assert.equal(data.cards.length,6,label+': six courses');assert.deepEqual(data.stats,['6','1','100%']);assert.equal(data.columns,width>1050?3:width>700?2:1);assert.equal(data.banner,1);assert.ok(data.immediatelyAfter);assert.ok(!data.school&&!data.removed);assert.ok(data.overflow<=1,label+': Academy overflow '+data.overflow);assert.equal(data.title,api.copy[lang].title);
   data.cards.forEach((card,i)=>{
    const expected=api.courses[i][lang];assert.equal(card.title,expected.title);assert.equal(card.description,expected.description);assert.equal(card.meta,`Online · ${api.courses[i].hours} h · ${expected.level}`);assert.deepEqual(card.tags,expected.tags);assert.equal(card.fit,expected.audience);assert.equal(card.image,0);assert.ok(card.soon);assert.ok(card.href.includes(prefix+'academy-cursos/'+api.courses[i].file));
   });
   if(width===1440){
    for(const start of [0,3])for(let i=start+1;i<start+3;i++)data.cards[start].rows.forEach((y,index)=>assert.ok(Math.abs(y-data.cards[i].rows[index])<2,label+': aligned course rows '+index));
    assert.ok(data.bannerHeight>=320&&data.bannerHeight<=410,'desktop banner height '+data.bannerHeight);
   }
   const primary=page.locator('.mc-banner [data-masterclass-booking]');await primary.click();
   assert.ok(await page.locator('.mc-booking-dialog').evaluate(el=>el.open));assert.equal(await page.locator('.mc-booking-dialog iframe').count(),0,'do not load unconfirmed 30-minute booking');assert.equal(await page.locator('.mc-booking-dialog a[href^="mailto:"]').count(),1);
   await page.keyboard.press('Escape');assert.ok(await primary.evaluate(el=>document.activeElement===el),'dialog returns focus');
   if(width===390||width===1440){
    const reject=page.getByRole('button',{name:/^(Rechazar analítica|Reject analytics)$/});if(await reject.isVisible())await reject.click();
    await fs.mkdir(path.join(root,'.validation'),{recursive:true});
    await page.locator('.mc-banner').screenshot({path:path.join(root,'.validation','academy-banner-'+lang+'-'+width+'.png')});
    await page.locator('.track-card').first().scrollIntoViewIfNeeded();await page.screenshot({path:path.join(root,'.validation','academy-courses-'+lang+'-'+width+'.png')});
   }
   await page.locator('.mc-secondary').click();await page.waitForURL('**/'+api.masterFile);
   const master=await page.evaluate(()=>({text:document.querySelector('main').textContent,faqs:document.querySelectorAll('.mc-faq details').length,ctas:document.querySelectorAll('[data-masterclass-booking]').length,h1:document.querySelector('h1').textContent,overflow:document.documentElement.scrollWidth-innerWidth,schemas:JSON.parse(document.querySelector('#seo-entity-schema').textContent)['@graph']}));
   assert.equal(master.h1,api.copy[lang].masterTitle);assert.equal(master.faqs,7);assert.equal(master.ctas,2);assert.ok(!/20\s*(?:h\b|hours|horas)|certificad|certificate|USD\s*\d|completion certificate/i.test(master.text));assert.ok(master.overflow<=1,label+': masterclass overflow '+master.overflow);assert.ok(!master.schemas.some(e=>e['@type']==='Course'));
   await page.locator('.mc-faq summary').first().click();assert.ok(await page.locator('.mc-faq details').first().evaluate(el=>el.open));
   await page.locator('[data-masterclass-booking]').first().click();assert.ok(await page.locator('.mc-booking-dialog').evaluate(el=>el.open));await page.keyboard.press('Escape');
   if(width===390||width===1440){await page.locator('h1').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(root,'.validation','academy-masterclass-'+lang+'-'+width+'.png')});}
  }
  // Every individual course keeps its school and its declared duration.
  for(const lang of ['es','en'])for(const course of api.courses){
   const prefix=lang==='en'?'/en/':'/';await page.goto(local.url+prefix+'academy-cursos/'+course.file);await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('h1').textContent(),course[lang].title);assert.equal(await page.locator('.course-school').textContent(),course.school);assert.equal(await page.locator('.course-availability').textContent(),api.copy[lang].soon);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=1),lang+' '+course.file+': course overflow');
   assert.ok((await page.locator('[data-course-enquiry]').first().getAttribute('href')).startsWith('mailto:info@trendmakers.agency?'));
   const links=await page.locator('a[href]').evaluateAll(els=>els.map(a=>a.href));
   for(const href of links){const url=new URL(href);if(url.origin!==local.url)continue;let file=decodeURIComponent(url.pathname.slice(1));if(file.endsWith('/'))file+='index.html';await fs.access(path.join(root,file));}
  }
  const staticPage=await chrome.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await staticPage.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  for(const lang of ['es','en']){
   const prefix=lang==='en'?'/en/':'/';await staticPage.goto(local.url+prefix+'academy/');assert.equal(await staticPage.locator('.track-card').count(),6);assert.equal(await staticPage.locator('.mc-banner').count(),1);assert.ok((await staticPage.locator('.mc-secondary').getAttribute('href')).includes((lang==='en'?'en/':'')+'academy-cursos/'+api.masterFile));
  }
  await staticPage.close();assert.deepEqual(errors,[],'JavaScript errors');assert.deepEqual(missing,[],'missing local resources');await page.close();
  console.log('PASS: six aligned courses, exact ES/EN content, full-width masterclass, independent CTAs, safe booking state, FAQ, schools, course links, 320–1440px and static HTML.');
 }finally{await chrome.close();await local.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
