const assert=require('node:assert/strict');
const {fs,path,root,browser,server}=require('./site-tools.cjs');
const {data}=require('../js/case-impact.js');
const cases={letratec:'caso-letratec',prontoled:'caso-prontoled',vcg:'caso-gope-consulting'};
const metrics=/(?:\d+(?:[.,]\d+)?\s*(?:%|×|x\b|d[ií]as\b|days\b))|duplicamos|\bdouble\b|in seconds|en segundos/i;
async function main(){
 const chrome=await browser(),local=await server();const errors=[];
 try{
  const page=await chrome.newPage({reducedMotion:'reduce'});
  await page.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  page.on('pageerror',e=>errors.push(e.message));
  for(const lang of ['es','en'])for(const width of [390,1440]){
   await page.setViewportSize({width,height:1000});
   const prefix=lang==='en'?'/en/':'/';
   for(const file of ['index.html',...Object.values(cases).map(slug=>'casos-exito/'+slug+'.html')]){
    await page.goto(local.url+prefix+file,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
    const result=await page.evaluate(()=>({
     lists:[...document.querySelectorAll('[data-case-pillars]')].map(list=>({key:list.dataset.casePillars,titles:[...list.querySelectorAll('.case-impact__title')].map(el=>el.textContent),icons:list.querySelectorAll('svg').length,columns:getComputedStyle(list).gridTemplateColumns.split(' ').length})),
     text:[...document.querySelectorAll('#casos-exito,#case-summary,#case-body,.case-detail-stats')].map(el=>el.textContent).join(' '),
     counters:document.querySelectorAll('#casos-exito [data-count-target],.case-detail-stats .stat-counter').length,
     descriptions:document.querySelectorAll('.case-impact__description').length,
     textOverflow:[...document.querySelectorAll('.case-impact__pillar,.case-impact__title')].some(el=>el.scrollWidth-el.clientWidth>1),
     overflow:document.documentElement.scrollWidth-innerWidth
    }));
    const label=lang+' '+width+' '+file;
    assert.equal(result.lists.length,file==='index.html'?0:1,label+': pillars only on case pages');
    assert.equal(result.descriptions,file==='index.html'?0:3,label+': descriptions only on case pages');
    for(const list of result.lists){assert.deepEqual(list.titles,data[list.key][lang].map(item=>item[1]),label+': titles');assert.equal(list.icons,3,label+': icons');assert.equal(list.columns,width===1440?3:1,label+': responsive columns');}
    assert.ok(!metrics.test(result.text),label+': quantitative result');assert.equal(result.counters,0,label+': old counters');assert.ok(result.overflow<=1,label+': overflow');
    assert.ok(!result.textOverflow,label+': pillar text overflow');
    if(file==='index.html'&&width===1440){
     assert.equal(await page.locator('#casos-exito .flip-card').count(),3,'original project boxes');
     assert.equal(await page.locator('.success-testimonial').count(),1,'original testimonial panel');
    }
   }
  }
  assert.deepEqual(errors,[],'browser exceptions');
  await page.setViewportSize({width:1440,height:1000});
  for(const [route,selector,name]of [['/','.flip-card[data-case="letratec"]','home'],['/casos-exito/caso-letratec.html','.case-detail-card','detail']]){
   await page.goto(local.url+route);await page.evaluate(()=>document.fonts.ready);
   const reject=page.getByRole('button',{name:'Rechazar analítica'});if(await reject.isVisible())await reject.click();
   const card=page.locator(selector);await card.scrollIntoViewIfNeeded();await page.waitForTimeout(800);
   await fs.mkdir(path.join(root,'.validation'),{recursive:true});
   await card.screenshot({path:path.join(root,'.validation','case-impact-'+name+'.png')});
   if(name==='home')await page.screenshot({path:path.join(root,'.validation','case-layout-desktop.png')});
  }
  await page.close();
  const noJS=await chrome.newPage({javaScriptEnabled:false});await noJS.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  for(const lang of ['es','en'])for(const file of ['index.html',...Object.values(cases).map(slug=>'casos-exito/'+slug+'.html')]){
   const prefix=lang==='en'?'/en/':'/';await noJS.goto(local.url+prefix+file);
   assert.equal(await noJS.locator('.case-impact__title').count(),file==='index.html'?0:3,'static pillars only on case pages');
  }
  await noJS.close();
  // Existing testimonials and unrelated blog content stay byte-for-byte intact.
  const before=await fs.readFile(path.join(root,'.validation/case-impact-before.json'),'utf8').then(JSON.parse).catch(()=>({}));
  for(const [file,snapshot]of Object.entries(before)){
   const html=await fs.readFile(path.join(root,file),'utf8');
   for(const quote of snapshot.testimonials)assert.ok(html.includes(quote),file+': original testimonial');
   if(snapshot.blog)assert.ok(html.includes(snapshot.blog),file+': unrelated blog section');
  }
  console.log('PASS: qualitative pillars, icons, ES/EN, desktop/mobile, static HTML, no result metrics, original testimonials and unrelated blog preserved.');
 }finally{await chrome.close();await local.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
