const assert = require('node:assert/strict');
const {fs,path,root,pages,browser,server} = require('./site-tools.cjs');
const names=['Marketing & Growth','Digital Development','Business Consulting & Data','AI & Automation'];
const slugs=['marketing-automation','web-ecommerce','data-analytics','ia-hub'];
async function main(){
  assert.equal(pages.filter(p=>p.type==='Service').length,4);
  const chrome=await browser(),local=await server();
  const view=await chrome.newPage({reducedMotion:'reduce'});
  await view.route('**/*',r=>r.request().url().startsWith(local.url)?r.continue():r.abort());
  const errors=[];view.on('pageerror',e=>errors.push(e.message));
  try {
    for(const lang of ['es','en'])for(const width of [390,768,1440]){
      await view.setViewportSize({width,height:960});
      const prefix=lang==='en'?'/en/':'/';
      for(const file of ['index.html','servicios/index.html',...slugs.map(s=>'servicios/'+s+'.html')]){
        await view.goto(local.url+prefix+file,{waitUntil:'load'});
        await view.waitForTimeout(350);
        const reject=view.getByRole('button',{name:/^(Rechazar analítica|Reject analytics)$/});
        if(await reject.isVisible())await reject.click();
        const data=await view.evaluate(()=>({
          cards:[...document.querySelectorAll('#servicios .service-card h3,.services-grid .service-tile h3')].map(el=>el.textContent.trim()),
          related:[...document.querySelectorAll('.mini-card h3')].map(el=>el.textContent.trim()),
          links:[...document.querySelectorAll('#servicios .service-card,.services-grid .service-tile,.mini-card')].map(el=>el.getAttribute('href')),
          overflow:document.documentElement.scrollWidth-innerWidth,
          text:document.body.innerText,
          graph:JSON.parse(document.querySelector('#seo-entity-schema').textContent)['@graph'],
          grid:[...document.querySelectorAll('#servicios .service-card,.services-grid .service-tile')].map(el=>({x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth}))
        }));
        const label=lang+' '+width+' '+file;
        assert.ok(data.overflow<=1,label+': horizontal overflow');
        assert.ok(!/Marketing Automation & Growth|AI & Innovation Hub|Consulting, Data & Strategy|Web & E-Commerce Development/.test(data.text),label+': old division name');
        assert.ok(!data.links.some(h=>h.includes('branding-communication.html')),label+': legacy internal link');
        if(file.endsWith('index.html')){
          assert.deepEqual(data.cards,names,label+': four cards in order');
          const list=data.graph.find(e=>e['@type']==='ItemList');
          assert.equal(list.itemListElement.length,4,label+': four services in schema');
          if(width===1440){assert.equal(data.grid[0].y,data.grid[1].y,label+': first row');assert.equal(data.grid[2].y,data.grid[3].y,label+': second row');}
        }else{
          const index=slugs.indexOf(file.split('/').pop().replace('.html',''));
          assert.deepEqual(data.related,names.filter((_,i)=>i!==index),label+': other three divisions');
        }
        if(width===390||width===1440){
          await fs.mkdir(path.join(root,'.validation'),{recursive:true});
          if(file.endsWith('index.html')){
            const section=view.locator(file.startsWith('servicios')?'.services-grid':'#servicios');
            for(const card of await section.locator('.service-card,.service-tile').all()){
              await card.scrollIntoViewIfNeeded();
              await view.waitForTimeout(200);
            }
            await section.scrollIntoViewIfNeeded();
            await view.waitForTimeout(800);
            await section.screenshot({path:path.join(root,'.validation',lang+'-'+width+'-'+(file.startsWith('servicios')?'portfolio':'home')+'.png')});
          }
        }
      }
      await view.goto(local.url+prefix+'servicios/branding-communication.html');
      await view.waitForURL('**/marketing-automation.html#branding');
      assert.equal(await view.locator('#branding').count(),1,'legacy branding anchor');
      assert.ok(view.url().includes(prefix+'servicios/marketing-automation.html'),'legacy language');
    }
    // Old query-based links still select the requested language.
    await view.goto(local.url+'/servicios/branding-communication.html?lang=en');
    await view.waitForURL('**/en/servicios/marketing-automation.html#branding');
    assert.deepEqual(errors,[],'browser exceptions');
    // The removal persists in static HTML with JavaScript disabled.
    const noJS=await chrome.newPage({javaScriptEnabled:false});
    for(const lang of ['es','en']){
      await noJS.goto(local.url+(lang==='en'?'/en/':'/')+'index.html');
      assert.deepEqual(await noJS.locator('#servicios .service-card h3').allTextContents(),names);
    }
    await noJS.close();
    console.log('Divisions: four cards, four schemas, cross-links, legacy redirects, ES/EN and responsive layouts passed (36 page renders).');
  }finally{await chrome.close();await local.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
