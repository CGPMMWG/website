const {browser,server,fs,path,root}=require('./site-tools.cjs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
(async()=>{const b=await browser(),srv=await server();try{
 const p=await b.newPage();
 // When a before snapshot exists, check that the requested expansion is the only content change.
 const baseline=path.join(root,'.validation/team-scope-before.json');
 try{const hashes=JSON.parse(await fs.readFile(baseline,'utf8'));for(const [file,hash]of Object.entries(hashes))assert.equal(crypto.createHash('sha256').update(await fs.readFile(path.join(root,file))).digest('hex'),hash,file+' unchanged');
 for(const lang of ['es','en']){const before=await fs.readFile(path.join(root,`.validation/team-before-${lang}.html`),'utf8'),after=await fs.readFile(path.join(root,(lang==='en'?'en/':'')+'equipo/index.html'),'utf8');const result=await p.evaluate(({before,after})=>{const parser=new DOMParser(),old=parser.parseFromString(before,'text/html'),now=parser.parseFromString(after,'text/html');function normalized(el){const copy=el.cloneNode(true);copy.querySelectorAll('.tm-team-eyebrow>span').forEach(n=>n.textContent='NUMBER /');return copy.outerHTML;}return {chrome:['nav','footer'].every(s=>old.querySelector(s).outerHTML===now.querySelector(s).outerHTML),sections:[...old.querySelectorAll('#equipo>section')].filter(n=>!n.classList.contains('tm-culture')).every(n=>{const cls=[...n.classList].find(v=>v.startsWith('tm-')&&v!=='tm-team-section');return normalized(n)===normalized(now.querySelector('#equipo>.'+cls));}),values:[...old.querySelectorAll('.tm-principle')].every((n,i)=>['h3','p'].every(s=>n.querySelector(s).textContent===now.querySelectorAll('.tm-principle')[i].querySelector(s).textContent)),seo:['#page-seo','#seo-entity-schema'].every(s=>JSON.stringify(JSON.parse(old.querySelector(s).textContent))===JSON.stringify(JSON.parse(now.querySelector(s).textContent)))};},{before,after});assert.deepEqual(result,{chrome:true,sections:true,values:true,seo:true},lang+' preserves all original content, chrome and SEO');}
 console.log('Scope passed: other pages, navigation, footer, biography, images, tools, links, existing values and SEO preserved');
 }catch(e){if(e.code!=='ENOENT')throw e;}
 for(const lang of ['es','en'])for(const width of [375,768,1024,1440,1920]){
  await p.setViewportSize({width,height:1000});await p.goto(srv.url+'/'+(lang==='en'?'en/':'')+'equipo/');await p.addStyleTag({content:'.tm-consent{display:none!important}'});
  const numbers=await p.locator('#equipo>section .tm-team-eyebrow>span, #equipo>section .tmw-section-number').allTextContents();assert.deepEqual(numbers.map(v=>v.trim()),['01 /','02 /','03 /','04 /','05 /','06 /','07 /','08 /','09 /']);
  assert.equal(await p.locator('.tm-purpose-card').count(),2);assert.equal(await p.locator('.tm-purpose-card button,.tm-purpose-card a').count(),0);
  const grid=await p.locator('.tm-principles').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);assert.equal(grid,width>1050?3:width>480?2:1);
  const boxes=await p.locator('.tm-purpose-card').evaluateAll(nodes=>nodes.map(n=>({height:n.getBoundingClientRect().height,y:n.getBoundingClientRect().y})));if(width>700){assert.equal(boxes[0].y,boxes[1].y);assert.ok(Math.abs(boxes[0].height-boxes[1].height)<1);}
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  const duplicates=await p.locator('#equipo [id]').evaluateAll(nodes=>{const ids=nodes.map(n=>n.id);return ids.filter((id,i)=>ids.indexOf(id)!==i);});assert.deepEqual(duplicates,[]);
  await p.locator('.tm-purpose').scrollIntoViewIfNeeded();await p.waitForTimeout(200);assert.equal(await p.locator('.tm-purpose-card').first().evaluate(e=>e.classList.contains('tm-motion-paused')),false);
  await p.locator('.tm-purpose-card').first().hover();await p.mouse.move(width/2,500);await p.locator('.tm-purpose').screenshot({path:path.join(root,'.validation',`team-purpose-final-${lang}-${width}.png`)});
  await p.locator('.tm-careers').scrollIntoViewIfNeeded();await p.waitForTimeout(150);assert.equal(await p.locator('.tm-purpose-card').first().evaluate(e=>e.classList.contains('tm-motion-paused')),true);
  await p.locator('.tm-culture').screenshot({path:path.join(root,'.validation',`team-culture-final-${lang}-${width}.png`)});
  console.log(lang+' '+width+': nine sections, balanced cards, responsive values, animation pause and unique SVG IDs passed');
 }
 await p.emulateMedia({reducedMotion:'reduce'});await p.goto(srv.url+'/equipo/');assert.equal(await p.locator('.tm-purpose-float').first().evaluate(e=>getComputedStyle(e).animationName),'none');await p.close();
 const staticPage=await b.newPage({javaScriptEnabled:false,viewport:{width:375,height:900}});await staticPage.goto(srv.url+'/equipo/');assert.equal(await staticPage.locator('.tm-purpose-card').count(),2);assert.equal(await staticPage.locator('.tm-principle').count(),6);await staticPage.close();console.log('Reduced motion and complete no-JavaScript content passed');
}finally{await b.close();await srv.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
