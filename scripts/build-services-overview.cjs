/* Only the ES/EN services index is rebuilt. Homepage and individual divisions are untouched. */
const fs=require('node:fs'),{render}=require('../js/services-overview-render.js');
const stamp='20261229-services-ai-lab';
for(const lang of ['es','en']){
 const file=(lang==='en'?'en/':'')+'servicios/index.html',base=lang==='en'?'../../':'../',source=fs.readFileSync(file,'utf8');
 let head=source.match(/^[\s\S]*?<\/head>/)[0];
 head=head.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g,'').replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g,'');
 head=head.replace('</head>',['fonts','social-footer','navigation','services-overview','services-ai-lab'].map(name=>`<link rel="stylesheet" href="${base}css/${name}.css?v=${stamp}">`).join('')+'</head>');
 const nav=source.match(/<nav\b[^>]*class="tm-floating-nav"[\s\S]*?<\/nav>/)[0];
 const footer=source.match(/<footer\b[\s\S]*?<\/footer>/)?.[0]||fs.readFileSync((lang==='en'?'en/':'')+'equipo/index.html','utf8').match(/<footer\b[\s\S]*?<\/footer>/)[0];
 const floating=[...source.matchAll(/<a\b[^>]*class="(?:whatsapp-button|email-button)[^"]*"[\s\S]*?<\/a>/g)].map(m=>m[0]).join('');
 const social=/class="footer-social-row"/.test(footer)?'':source.match(/<div class="tm-footer-social-inline">[\s\S]*?<\/div>/)?.[0]||'';
 const scripts=['script.js','navigation.js','services-overview-data.js','services-ai-lab-data.js','services-ai-lab-art.js','services-overview-render.js','services-overview.js','services-ai-lab-pdf.js','services-ai-lab.js'].map(name=>`<script src="${base}js/${name}?v=${stamp}"></script>`).join('');
 const markup=render(lang,base).replace(/href="[^\"]*index.html#contact-form"(?=>[^<]*Agendar|>[^<]*Book)/,'href="https://calendly.com/trendmakers/30min" target="_blank" rel="noopener noreferrer"');
 fs.writeFileSync(file,head+`<body class="services-overview-page"><div class="content">${nav}<main id="services-overview" data-services-overview data-language="${lang}" data-base="${base}">${markup}</main>${footer}</div>${floating}${social}${scripts}<script type="module" src="${base}js/services-overview-3d.js?v=${stamp}"></script></body></html>\n`);
 console.log('Updated only '+file);
}
