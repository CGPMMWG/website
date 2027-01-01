const {browser,server}=require('./site-tools.cjs'),assert=require('node:assert/strict');
(async()=>{const s=await server(),b=await browser();try{
 for(const lang of ['es','en'])for(const [width,height,dpr]of [[1692,693,1.5],[2538,1040,1],[1920,700,1],[1440,700,1],[1366,620,1],[1024,768,1],[375,812,1]]){
  const p=await b.newPage({viewport:{width,height},deviceScaleFactor:dpr,reducedMotion:'reduce'});
  await p.goto(s.url+(lang==='en'?'/en':'')+'/servicios/');await p.addStyleTag({content:'.tm-consent{display:none!important}'});
  await p.waitForFunction(()=>document.querySelector('[data-so-visual]').dataset.webgl==='ready');
  const bounds=await p.evaluate(()=>{const hero=document.querySelector('.so-hero').getBoundingClientRect();return{hero:{top:hero.top,bottom:hero.bottom},elements:[document.querySelector('.so-discover'),...document.querySelectorAll('.so-node-image')].map(e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,right:r.right,bottom:r.bottom};})};});
  for(const r of bounds.elements){assert.ok(r.bottom<=bounds.hero.bottom-15,`${lang} ${width}x${height}: element clipped below hero`);assert.ok(r.y>=bounds.hero.top&&r.right<=width&&r.x>=0,`${lang} ${width}x${height}: element outside viewport`);}
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await p.screenshot({path:`.validation/services-fit-${lang}-${width}x${height}.png`});await p.close();console.log(`${lang} ${width}x${height} @${dpr}: CTA and four graphics fit`);
 }
}finally{await b.close();await s.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
