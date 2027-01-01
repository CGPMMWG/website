const assert=require('node:assert/strict');
const {fs,path,root,browser,server}=require('./site-tools.cjs');
const {copy}=require('../js/team-i18n.js');
async function main(){
 const chrome=await browser(),local=await server();const errors=[],missing=[];
 try{
  const page=await chrome.newPage({reducedMotion:'reduce'});
  await page.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.url().startsWith(local.url)&&r.status()>=400)missing.push(r.url());});
  for(const lang of ['es','en'])for(const width of [375,768,1024,1440,1920]){
   await page.setViewportSize({width,height:1000});
   const route=(lang==='en'?'/en':'')+'/equipo/';
   await page.goto(local.url+route,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
   await page.evaluate(async()=>{document.querySelectorAll('img').forEach(img=>img.loading='eager');await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});
   const result=await page.evaluate(()=>({
    sections:[...document.querySelectorAll('#equipo>section')].map(el=>el.className),
    h1:document.querySelectorAll('h1').length,
    hero:document.querySelector('h1').textContent,
    disciplines:document.querySelectorAll('.tm-discipline').length,
    cols:getComputedStyle(document.querySelector('.tm-discipline-grid')).gridTemplateColumns.split(' ').length,
    principles:document.querySelectorAll('.tm-principle').length,
    logos:document.querySelectorAll('.tm-tools img').length,
    members:document.querySelectorAll('.tm-member').length,
    linkedin:document.querySelector('.tm-founder-link').href,
    career:document.querySelector('.tm-team-button').getAttribute('href'),
    broken:[...document.images].filter(img=>!img.naturalWidth).map(img=>img.src),
    overflow:document.documentElement.scrollWidth-innerWidth,
    text:document.querySelector('#equipo').textContent,
    font:getComputedStyle(document.querySelector('h1')).fontFamily,
    title:document.title,description:document.querySelector('meta[name="description"]').content,
    person:JSON.parse(document.querySelector('#seo-entity-schema').textContent)['@graph'].find(e=>e['@type']==='Person'),
    portraitWidth:document.querySelector('.tm-founder-photo').offsetWidth,
    photoX:document.querySelector('.tm-founder-photo').getBoundingClientRect().left,
    nameX:document.querySelector('#team-leadership-title').getBoundingClientRect().left,
    links:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')),
    alt:[...document.querySelectorAll('#equipo img')].every(img=>!!img.alt)
   }));
   const label=lang+' '+width;
   assert.equal(result.sections.length,9,label+': nine sections');
   for(const [i,name]of ['hero','expertise','ecosystem','purpose','culture','worldwide','leadership','people','careers'].entries())assert.ok(result.sections[i].includes('tm-'+(i===0?'team-':'')+name),label+': ordered section '+name);
   assert.equal(result.h1,1);assert.equal(result.disciplines,4);assert.equal(result.cols,width>700?2:1,label+': discipline grid');assert.equal(result.principles,6);assert.equal(result.logos,30);assert.equal(result.members,0);
   assert.equal(result.hero,lang==='es'?'Mentes distintas.Una visión.':'Different minds.One vision.',label+': translated hero');
   if(lang==='es')assert.ok(!/OUR EXPERTISE|OUR DNA|TECHNOLOGY ECOSYSTEM|Great things|Founder & Managing Director/.test(result.text),label+': untranslated headings');
   assert.equal(result.linkedin,'https://www.linkedin.com/in/gottler/');assert.equal(decodeURIComponent(result.career),'mailto:info@trendmakers.agency?subject=Trabajá con nosotros');
   assert.equal(result.title,copy[lang].metaTitle);assert.equal(result.description,copy[lang].metaDescription);
   assert.equal(result.person.name,'Matías Gottler');assert.deepEqual(result.person.sameAs,['https://www.linkedin.com/in/gottler/']);
   assert.equal(result.portraitWidth,width<=700?88:180,label+': discreet portrait');
   assert.ok(result.nameX>result.photoX,label+': portrait beside name');
   assert.ok(result.text.includes(lang==='es'?'firmas multinacionales':'multinational firms'),label+': multinational experience');
   assert.ok(result.text.includes(lang==='es'?'adopción de nuevas tecnologías':'adopting new technologies'),label+': technology adoption');
   assert.deepEqual(result.broken,[],label+': images');assert.ok(result.overflow<=1,label+': overflow '+result.overflow);assert.ok(result.alt);assert.ok(result.font.includes('Inter'));
   assert.ok(!/\uFFFD|M\?s|Dise\?o|Contador P\?blico/.test(result.text),label+': encoding');
   for(const href of result.links){
    const url=new URL(href,local.url+route);if(url.origin!==local.url)continue;
    if(url.hash&&url.pathname===route)assert.ok(await page.locator('[id="'+decodeURIComponent(url.hash.slice(1))+'"]').count(),label+': anchor '+href);
    const target=decodeURIComponent(url.pathname).replace(/^\//,'').replace(/\/$/,'/index.html');
    await fs.access(path.join(root,target));
   }
   if(width===375||width===1440){
    const reject=page.getByRole('button',{name:/^(Rechazar analítica|Reject analytics)$/});if(await reject.isVisible())await reject.click();
    await fs.mkdir(path.join(root,'.validation'),{recursive:true});
    await page.screenshot({path:path.join(root,'.validation','team-'+lang+'-'+width+'.png'),fullPage:true});
    if(lang==='es'){
     await page.locator('.tm-leadership').scrollIntoViewIfNeeded();
     await page.screenshot({path:path.join(root,'.validation','team-leadership-'+width+'.png')});
    }
   }
  }
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
  // Static HTML remains usable and translated with JavaScript disabled.
  const staticPage=await chrome.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
  await staticPage.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  for(const lang of ['es','en']){await staticPage.goto(local.url+(lang==='en'?'/en':'')+'/equipo/');assert.equal(await staticPage.locator('#equipo>section').count(),9);assert.equal(await staticPage.locator('.tm-founder-link').getAttribute('href'),'https://www.linkedin.com/in/gottler/');}
  await staticPage.close();await page.close();
  console.log('PASS: nine ordered sections, four disciplines, six values, thirty tools, real founder photo, LinkedIn, careers CTA, ES/EN, 375-1920px, static HTML, assets and local links.');
 }finally{await chrome.close();await local.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
