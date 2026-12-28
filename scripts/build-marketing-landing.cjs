const fs=require('node:fs'),path=require('node:path');
const D=require('../js/marketing-landing-data.js'),R=require('../js/marketing-landing-render.js');
const stamp='20261227-marketing-landing',root=path.resolve(__dirname,'..');
function retarget(html,from,to){return html.replace(/\b(href|src)="([^"]+)"/g,(all,attr,raw)=>{if(/^(?:[a-z]+:|#|\/\/)/i.test(raw))return all;const url=new URL(raw,'https://local/'+from),relative=path.posix.relative(path.posix.dirname(to),url.pathname.slice(1));return `${attr}="${relative||'./'}${url.search}${url.hash}"`;});}
for(const lang of ['es','en']){
 const file=(lang==='en'?'en/':'')+'servicios/marketing-automation.html',base=lang==='en'?'../../':'../',source=fs.readFileSync(path.join(root,file),'utf8'),homeFile=lang==='en'?'en/index.html':'index.html',home=fs.readFileSync(path.join(root,homeFile),'utf8');
 const nav=source.match(/<nav\b[^>]*class="[^"]*tm-floating-nav[\s\S]*?<\/nav>/)?.[0];if(!nav)throw Error('Navigation not found');
 let head=source.slice(0,source.indexOf('</head>'));
 head=head.replace(/<link[^>]*rel="stylesheet"[^>]*>/g,'').replace(/<noscript id="seo-noscript">[\s\S]*?<\/noscript>/g,'');
 const title=lang==='es'?'Marketing & Growth: más consultas y ventas | TrendMakers':'Marketing & Growth: more inquiries and sales | TrendMakers',description=lang==='es'?D.copy.es.intro+' Estrategia, campañas, branding, SEO y CRM para empresas B2B.':D.copy.en.intro+' Strategy, campaigns, branding, SEO and CRM for B2B businesses.';
 head=head.replace(/<title>[\s\S]*?<\/title>/,`<title>${R.esc(title)}</title>`).replace(/(<meta\b[^>]*(?:name="description"|property="og:description"|name="twitter:description")[^>]*content=")[^"]*/g,'$1'+R.esc(description)).replace(/(<meta\b[^>]*(?:property="og:title"|name="twitter:title")[^>]*content=")[^"]*/g,'$1'+R.esc(title));
 head=head.replace(/(<script id="page-seo"[^>]*>)([\s\S]*?)(<\/script>)/,(all,a,json,z)=>{const d=JSON.parse(json);d.title=title;d.description=description;return a+JSON.stringify(d)+z;});
 const preview='https://trendmakers.agency/img/services/marketing-growth-dashboard.png';
 head=head.replace(/https:\/\/trendmakers\.agency\/img\/(?:optimized\/mafoto1\.webp|services\/marketing-growth-dashboard\.png)/g,preview).replace(/(<meta property="og:image:type" content=")[^"]*/,'$1image/png').replace(/(<meta property="og:image:width" content=")[^"]*/,(all,prefix)=>prefix+'1200').replace(/(<meta property="og:image:height" content=")[^"]*/,(all,prefix)=>prefix+'630');
 const imageAlt=lang==='es'?'Dashboard de rendimiento de campañas con datos ilustrativos':'Campaign performance dashboard with illustrative data';
 head=head.replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g,'$1'+imageAlt);
 head=head.replace(/(<script id="seo-entity-schema"[^>]*>)([\s\S]*?)(<\/script>)/,(all,a,json,z)=>{const d=JSON.parse(json);d['@graph']=d['@graph'].filter(e=>e['@type']!=='FAQPage');d['@graph'].forEach(e=>{if(e['@type']==='WebPage'){e.name=title;e.description=description;}if(e['@type']==='Service')e.description=description;if(e['@type']==='ImageObject'&&e['@id']?.endsWith('#image')){e.url=preview;e.width=1200;e.height=630;}});d['@graph'].push({'@type':'FAQPage','@id':'https://trendmakers.agency/'+file+'#faq',inLanguage:lang,mainEntity:D.copy[lang].faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});return a+JSON.stringify(d)+z;});
 head=head.replace(/<script id="marketing-faq-schema"[^>]*>[\s\S]*?<\/script>/g,'');
 head+=['fonts.css','social-footer.css','navigation.css','marketing-dashboard.css','marketing-landing.css'].map(css=>`<link rel="stylesheet" href="${base}css/${css}?v=${stamp}">`).join('');
 let footer=retarget(home.match(/<footer>[\s\S]*?<\/footer>/)[0],homeFile,file);
 const c=D.copy[lang],linkBase=base+(lang==='en'?'en/':'');
 footer=footer.replace('<footer>',`<footer><div class="ml-footer-top"><a href="${linkBase}index.html"><img src="${base}img/optimized/trendmakers-header.webp" alt="TrendMakers — Your Growth Partner" width="1024" height="229" loading="lazy"></a><a href="mailto:info@trendmakers.agency">info@trendmakers.agency</a></div><nav class="ml-footer-nav" aria-label="${lang==='es'?'Navegación del footer':'Footer navigation'}">${[[c.services,'servicios/'],[lang==='es'?'Equipo':'Team','equipo/'],[lang==='es'?'Academia':'Academy','academy/'],[c.contact,'index.html#contact-form']].map(([name,url])=>`<a href="${linkBase}${url}">${name}</a>`).join('')}</nav>`);
 const scripts=['script.js','navigation.js','marketing-landing-data.js','marketing-landing-render.js','marketing-landing.js','marketing-dashboard.js'].map(js=>`<script src="${base}js/${js}?v=${stamp}"></script>`).join('');
 const output=head+`</head><body class="marketing-page"><div class="content">${nav}<main id="marketing-growth" data-marketing-landing data-language="${lang}" data-base="${base}">${R.page(lang,base)}</main>${footer}</div>${scripts}</body></html>`;
 fs.writeFileSync(path.join(root,file),output);console.log('Built '+file);
}
