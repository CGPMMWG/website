const fs=require('node:fs');
const slug='web-vidriera-o-vendedor',route='/blog/'+slug+'.html',origin='https://trendmakers.agency';
const title='¿Tu web es una vidriera o un vendedor? Qué cambiar para recibir consultas';
const description='Cómo detectar dónde se pierden consultas en tu web. Datos sobre compradores B2B, ejemplos de formularios y una prueba interactiva para revisar tu sitio.';
const article='blog/'+slug+'.html';
if(!fs.existsSync(article)||!fs.existsSync('img/optimized/'+slug+'.webp'))throw Error('Missing article or image from the supplied ZIP');
let html=fs.readFileSync(article,'utf8').replace('TrendMakers ? Your Growth Partner','TrendMakers · Your Growth Partner');
if(!html.includes('hreflang="es"'))html=html.replace('</head>',`<link rel="alternate" hreflang="es" href="${origin}${route}"><link rel="alternate" hreflang="x-default" href="${origin}${route}"></head>`);
fs.writeFileSync(article,html);
const catalogue='scripts/seo-pages.json',pages=JSON.parse(fs.readFileSync(catalogue,'utf8'));
if(!pages.some(p=>p.file===article))pages.push({file:article,type:'BlogPosting',image:'optimized/'+slug+'.webp',es:{title:title+' | TrendMakers',description},relatedFiles:['servicios/marketing-automation.html','servicios/web-ecommerce.html','casos-exito/caso-prontoled.html']});
fs.writeFileSync(catalogue,JSON.stringify(pages,null,2)+'\n');
const copy={
 es:{meta:'Por TrendMakers · Digital Development · Diciembre 2026',title:'¿Tu web es una vidriera o un vendedor?',excerpt:'Detectá dónde se pierden consultas en tu web y qué mejorar. Incluye ejemplos concretos y una prueba interactiva para revisar tu sitio.',cta:'Leer artículo',eyebrow:'Artículo destacado',alt:'Ficha de una bomba industrial en la pantalla de una computadora portátil',topics:['Experiencia de usuario','Consultas comerciales','Prueba interactiva']},
 en:{meta:'By TrendMakers · Digital Development · December 2026',title:'Is your website a storefront or a salesperson?',excerpt:'Find where your website loses inquiries and what to improve. Includes practical examples and an interactive website review.',cta:'Read article (Spanish)',eyebrow:'Featured article',alt:'An industrial pump product page on a laptop screen',topics:['User experience','Sales inquiries','Interactive review']}
};
for(const lang of ['es','en']){
 const file=lang==='es'?'blog/index.html':'en/blog/index.html',base=lang==='es'?'../':'../../';let s=fs.readFileSync(file,'utf8');
 const c=lang==='es'?{title,meta:'Desarrollo web · Conversión · 2026',excerpt:'Revisá el recorrido de tu web con ejemplos de formularios, datos sobre compradores B2B y una prueba interactiva de seis puntos.',cta:'Leer artículo',alt:copy.es.alt}:{title:copy.en.title,meta:'Web development · Conversion · 2026',excerpt:'Review your website journey with B2B examples and an interactive six-point checklist. Article in Spanish.',cta:copy.en.cta,alt:copy.en.alt};
 const card=`<a class="blog-card" href="${base}blog/${slug}.html"><div class="blog-card__media"><img src="${base}img/optimized/${slug}.webp" alt="${c.alt}" width="1672" height="941" loading="lazy" decoding="async"></div><div class="blog-card__content"><p class="blog-card__meta">${c.meta}</p><h2 class="blog-card__title">${c.title}</h2><p class="blog-card__excerpt">${c.excerpt}</p><span class="blog-card__cta">${c.cta}</span></div></a>`;
 if(!s.includes(`href="${base}blog/${slug}.html"`))s=s.replace(/(<section class="blog-grid" id="blog-list">)/,'$1\n'+card);
 s=s.replace(/(<script id="seo-entity-schema" type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,(m,a,json,b)=>{const schema=JSON.parse(json),list=schema['@graph'].find(n=>n['@type']==='ItemList');if(list&&!list.itemListElement.some(n=>n.url===origin+route)){list.itemListElement.unshift({'@type':'ListItem',name:c.title,url:origin+route});list.itemListElement.forEach((n,i)=>n.position=i+1);}return a+JSON.stringify(schema)+b;});
 fs.writeFileSync(file,s);
}
for(const lang of ['es','en']){
 const file=lang==='es'?'index.html':'en/index.html',base=lang==='es'?'./':'../',c=copy[lang];let s=fs.readFileSync(file,'utf8');
 const card=`<a class="blog-card home-featured-article animate__animated" href="${base}blog/${slug}.html"><div class="blog-card__media"><img src="${base}img/optimized/${slug}.webp" width="1672" height="941" alt="${c.alt}" loading="lazy" decoding="async"></div><div class="blog-card__content"><p class="blog-card__meta" id="blog-meta">${c.meta}</p><p class="blog-card__eyebrow" id="blog-eyebrow">${c.eyebrow}</p><h3 class="blog-card__title" id="blog-article-title">${c.title}</h3><p class="blog-card__excerpt" id="blog-excerpt">${c.excerpt}</p><ul class="home-featured-topics">${c.topics.map((v,i)=>`<li id="blog-topic${i+1}">${v}</li>`).join('')}</ul><span class="blog-card__cta" id="blog-cta">${c.cta}</span></div></a>`;
 if(!s.includes('class="home-blog-layout"'))throw Error('Missing home blog layout: '+file);
 s=s.replace(/(<div class="home-blog-layout">\s*)<a\b[\s\S]*?<\/a>/,'$1'+card);
 s=s.replace(/((?:js\/(?:blog_i18n|script)\.js|css\/home-featured-article\.css))\?v=[^"']+/g,'$1?v=20261231-vidriera');fs.writeFileSync(file,s);
}
for(const [file,map]of [['js/script.js',{blogMeta:'meta',blogArticleTitle:'title',blogExcerpt:'excerpt',blogCta:'cta'}],['js/blog_i18n.js',{meta:'meta',articleTitle:'title',excerpt:'excerpt',cta:'cta'}]]){
 let s=fs.readFileSync(file,'utf8');for(const [key,field]of Object.entries(map)){let i=0;s=s.replace(new RegExp('('+key+':\\s*)"[^"\\n]*"','g'),(match,prefix)=>prefix+JSON.stringify(copy[i++===0?'es':'en'][field]));}
 if(file.endsWith('blog_i18n.js'))s=s.replace(/const topics = lang === 'en' \? \[[^\n]+;/,'const topics = lang === \'en\' ? '+JSON.stringify(copy.en.topics)+' : '+JSON.stringify(copy.es.topics)+';');
 fs.writeFileSync(file,s);
}
const css='css/home-featured-article.css';fs.writeFileSync(css,fs.readFileSync(css,'utf8').replaceAll('home-cybermonday-feature','home-featured-article'));
// Keep exactly three recent articles: the main feature and two supporting cards.
const recent={
 es:{heading:'Artículos destacados',subtitle:'Las últimas ideas y herramientas para mejorar tu negocio con marketing, datos y tecnología.',kicker:'Últimas publicaciones',more:'Más para descubrir',items:[['ventas-b2b-inteligencia-artificial','ventas-b2b-inteligencia-artificial-480','B2B · IA · Automatización','El futuro de las ventas B2B: inteligencia artificial, datos y automatización'],['marketing-industrial-b2b-ferias','marketing-industrial-ferias-480','Marketing industrial · B2B','Marketing industrial B2B: cómo ganar pedidos rentables']]},
 en:{heading:'Featured articles',subtitle:'The latest ideas and practical tools to improve your business with marketing, data and technology.',kicker:'Latest articles',more:'More to discover',items:[['ventas-b2b-inteligencia-artificial','ventas-b2b-inteligencia-artificial-480','B2B · AI · Automation · Spanish','The future of B2B sales: AI, data and automation'],['marketing-industrial-b2b-ferias','marketing-industrial-ferias-480','Industrial marketing · B2B · Spanish','Industrial B2B marketing: how to win valuable orders']]}
};
for(const lang of ['es','en']){
 const file=lang==='es'?'index.html':'en/index.html',base=lang==='es'?'./':'../',c=recent[lang];let s=fs.readFileSync(file,'utf8');
 for(const [id,text]of [['blog-title',c.heading],['blog-subtitle',c.subtitle],['home-blog-more-kicker',c.kicker],['home-blog-more-title',c.more]])s=s.replace(new RegExp('(<[^>]+id="'+id+'"[^>]*>)[^<]*'),(_,prefix)=>prefix+text);
 const cards=c.items.map(([post,image,meta,title],i)=>`<a class="home-blog-mini" href="${base}blog/${post}.html"><img src="${base}img/optimized/${image}.webp" alt="" width="480" height="270" loading="lazy" decoding="async"><span><small id="home-blog-mini${i+1}-meta">${meta}</small><strong id="home-blog-mini${i+1}-title">${title}</strong><em aria-hidden="true">→</em></span></a>`).join('\n');
 s=s.replace(/(<div class="home-blog-more__list">)[\s\S]*?<\/div>/,'$1\n'+cards+'\n</div>');
 s=s.replace(/(js\/(?:blog_i18n|script)\.js)\?v=[^"']+/g,'$1?v=20261231-latest-three');fs.writeFileSync(file,s);
}
for(const file of ['js/blog_i18n.js','js/script.js']){
 let s=fs.readFileSync(file,'utf8');const map=file.endsWith('blog_i18n.js')?{title:'heading',subtitle:'subtitle',moreKicker:'kicker',moreTitle:'more',mini1Meta:c=>c.items[0][2],mini1Title:c=>c.items[0][3],mini2Meta:c=>c.items[1][2],mini2Title:c=>c.items[1][3]}:{blogTitle:'heading',blogSubtitle:'subtitle'};
 for(const [key,field]of Object.entries(map)){let i=0;s=s.replace(new RegExp('(\\b'+key+':\\s*)"[^"\\n]*"','g'),(_,prefix)=>{const c=recent[i++===0?'es':'en'];return prefix+JSON.stringify(typeof field==='function'?field(c):c[field]);});}
 s=s.replace(/^\s*,mini3(?:Meta|Title):[^\n]*\n/gm,'');fs.writeFileSync(file,s);
}
for(const file of ['index.html','en/index.html','blog/index.html','en/blog/index.html',article]){
 let s=fs.readFileSync(file,'utf8');s=s.replace(/(<script id="page-seo" type="application\/json">)([\s\S]*?)(<\/script>)/,(m,a,json,b)=>{const config=JSON.parse(json);if(!config.pages.includes(route))config.pages.push(route);return a+JSON.stringify(config)+b;});fs.writeFileSync(file,s);
}
let sitemap=fs.readFileSync('sitemap.xml','utf8');if(!sitemap.includes(origin+route))sitemap=sitemap.replace('</urlset>',`<url><loc>${origin}${route}</loc><lastmod>2026-12-31</lastmod></url>\n</urlset>`);fs.writeFileSync('sitemap.xml',sitemap);
console.log('Vidriera article integrated into homepages, blog lists, SEO catalogue and sitemap.');
