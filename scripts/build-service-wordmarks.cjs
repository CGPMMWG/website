/* Four matching transparent service wordmarks, using the site's local Inter font. */
const fs=require('node:fs/promises'),path=require('node:path');
const {browser,root}=require('./site-tools.cjs');
const services=[
 {slug:'marketing-growth',route:'marketing-automation',name:'Marketing & Growth',lines:['MARKETING','& GROWTH']},
 {slug:'digital-development',route:'web-ecommerce',name:'Digital Development',lines:['DIGITAL','DEVELOPMENT']},
 {slug:'business-consulting-data',route:'data-analytics',name:'Business Consulting & Data',lines:['BUSINESS CONSULTING','& DATA']},
 {slug:'ai-automation',route:'ia-hub',name:'AI & Automation',lines:['AI','& AUTOMATION']}
];
const esc=s=>s.replace(/&/g,'&amp;');
async function main(){
 const dir=path.join(root,'img/services');await fs.mkdir(dir,{recursive:true});
 const font=(await fs.readFile(path.join(root,'fonts/inter-600.ttf'))).toString('base64');
 const chrome=await browser();
 try{
  const page=await chrome.newPage({viewport:{width:2000,height:666},deviceScaleFactor:1});
  for(const service of services){
   let icon=await fs.readFile(path.join(root,'img/'+service.slug+'-icon.svg'),'utf8');
   icon=icon.replace(/stroke="#[^"]+"/g,'stroke="#315dff"');
   const html=`<!DOCTYPE html><html><head><meta charset="UTF-8"><style>@font-face{font-family:Inter;src:url(data:font/ttf;base64,${font});font-weight:600}*{box-sizing:border-box}html,body{margin:0;width:2000px;height:666px;background:transparent}body{display:grid;place-items:center}.lockup{width:1660px;display:grid;grid-template-columns:96px 1fr;gap:58px;align-items:center}.icon svg{display:block;width:96px;height:96px}.name{font-family:Inter,Arial,sans-serif;font-weight:600;letter-spacing:1px;line-height:1.16;color:#0b1728}.first{font-size:100px;white-space:nowrap}.second{font-size:88px;color:#315dff;white-space:nowrap;margin-top:8px}</style></head><body><div class="lockup"><div class="icon">${icon}</div><div class="name"><div class="first">${esc(service.lines[0])}</div><div class="second">${esc(service.lines[1])}</div></div></div></body></html>`;
   await page.setContent(html);await page.evaluate(()=>document.fonts.ready);
   const overflow=await page.locator('.name').evaluate(el=>el.scrollWidth>el.clientWidth);
   if(overflow)throw Error('Wordmark overflow: '+service.slug);
   await page.screenshot({path:path.join(dir,service.slug+'-wordmark.png'),omitBackground:true});
   for(const lang of ['es','en']){
    const file=path.join(root,lang==='en'?'en':'','servicios',service.route+'.html');
    let source=await fs.readFile(file,'utf8');
    source=source.replace(/(<div class="hero-visual">\s*)<img[^>]*>/,(_,open)=>open+`<img src="${lang==='en'?'../../':'../'}img/services/${service.slug}-wordmark.png" alt="${esc(service.name)}" width="2000" height="666" decoding="async" loading="eager" data-service-wordmark="${service.slug}">`);
    source=source.replace(/css\/divisions\.css\?v=[^"\s]+/g,'css/divisions.css?v=20261223-wordmarks');
    await fs.writeFile(file,source);
   }
   console.log('Wordmark: img/services/'+service.slug+'-wordmark.png');
  }
  await page.close();
 }finally{await chrome.close();}
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={services};
