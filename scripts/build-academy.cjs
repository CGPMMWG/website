/* Build only Academy and its course/masterclass pages. Other site pages are untouched. */
const fs=require('node:fs/promises'),path=require('node:path'),vm=require('node:vm');
const {browser,root,origin}=require('./site-tools.cjs');
const api=require('../js/academy-catalog.js');
const stamp='20261223-academy-edges';
const route=file=>'/'+file.replace(/index\.html$/,'');
async function main(){
 const pagesFile=path.join(root,'scripts/seo-pages.json'),pages=JSON.parse(await fs.readFile(pagesFile,'utf8'));
 const newFile='academy-cursos/academy-automatizacion-procesos-comerciales.html';
 let newPage=pages.find(p=>p.file===newFile);
 if(!newPage){newPage={file:newFile,type:'Course',image:'logo_academy.png'};pages.push(newPage);}
 for(const lang of ['es','en']){
  const t=api.copy[lang],home=pages.find(p=>p.file==='academy/index.html');
  home[lang]={title:lang==='es'?'Cursos profesionales y Masterclass para CEOs | TrendMakers Academy':'Professional Courses & CEO Masterclass | TrendMakers Academy',description:lang==='es'?'Seis cursos de marketing, tecnología e inteligencia artificial y una Masterclass gratuita, personalizada 1:1 de 90 minutos para CEOs y empresarios.':'Six courses in marketing, technology and artificial intelligence, plus a free, personalized 90-minute 1:1 masterclass for CEOs and business owners.'};
  for(const course of api.courses){const p=pages.find(p=>p.file==='academy-cursos/'+course.file);p.type='Course';p[lang]={title:course[lang].title+' | TrendMakers Academy',description:course[lang].description};}
  const master=pages.find(p=>p.file==='academy-cursos/'+api.masterFile);master.type='WebPage';master[lang]={title:t.masterTitle+' · '+(lang==='es'?'Masterclass gratuita 1:1':'Free 1:1 Masterclass')+' | TrendMakers Academy',description:t.masterSubtitle+' '+t.note};
 }
 const inventories={pages:pages.map(p=>route(p.file)),english:pages.filter(p=>p.en).map(p=>route(p.file))};
 const chrome=await browser();
 try{
  const parser=await chrome.newPage();
  const targets=['academy/index.html',...api.courses.map(c=>'academy-cursos/'+c.file),'academy-cursos/'+api.masterFile];
  for(const lang of ['es','en'])for(const file of targets){
   const out=(lang==='en'?'en/':'')+file,base=lang==='en'?'../../':'../',page=pages.find(p=>p.file===file),meta=page[lang];
   let source;
   try{source=await fs.readFile(path.join(root,out),'utf8');}
   catch(e){if(e.code!=='ENOENT')throw e;source=await fs.readFile(path.join(root,lang==='en'?'en':'','academy-cursos/academy-ai-business-marketing.html'),'utf8');}
   const isHome=file==='academy/index.html',isMaster=file==='academy-cursos/'+api.masterFile;
   const course=api.courses.find(c=>file==='academy-cursos/'+c.file);
   if(isHome){
    const re=/const copy = (\{[\s\S]*?\n\s*\});/;
    const match=source.match(re);if(!match)throw Error('Academy translation dictionary missing');
    const dict=vm.runInNewContext('('+match[1]+')');
    for(const l of ['es','en']){
     const t=api.copy[l];Object.assign(dict[l],{programsKicker:t.kicker,programsTitle:t.title,programsText:t.description,panelStat1:t.stats[0],panelStat2:t.stats[1],panelStat3:t.stats[2],comingSoon:l==='es'?'Cursos: próximamente':'Courses: coming soon'});
     dict[l].tracks=api.courses.map(c=>[c[l].title,c[l].description,`Online · ${c.hours} h · ${c[l].level}`,c[l].tags,c[l].audience]);
    }
    source=source.replace(re,()=> 'const copy = '+JSON.stringify(dict,null,4)+';');
   }
   const content=isHome?api.courses.map((c,i)=>api.card(c,i,lang,base)).join(''):isMaster?api.masterclass(lang,base):api.coursePage(course,lang,base);
   const result=await parser.evaluate(({source,file,lang,base,meta,isHome,isMaster,course,content,banner,stamp,inventories,origin,masterFile,courses,t})=>{
    const doc=new DOMParser().parseFromString(source,'text/html');
    const canonical=origin+(lang==='en'?'/en':'')+'/'+file.replace(/index\.html$/,'');
    const previousCanonical=doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
    const preserved=isHome?[...doc.querySelectorAll('main>section:not(#programas):not(#academy-inicio)')].map(el=>({id:el.id,html:el.outerHTML})):[];
    if(isHome){
     const section=doc.querySelector('#programas');if(!section)throw Error('Catalogue missing');
     section.querySelector('.track-grid').innerHTML=content;
     for(const el of section.querySelectorAll('.mc-banner'))el.remove();
     section.querySelector('.track-grid').insertAdjacentHTML('afterend',banner);
     for(const [id,text]of [['programs-kicker',t.kicker],['programs-title',t.title],['programs-text',t.description]])doc.getElementById(id).textContent=text;
     [6,1,'100%'].forEach((value,i)=>{const label=doc.getElementById('panel-stat-'+(i+1));label.textContent=t.stats[i];label.parentElement.querySelector('strong').textContent=value;});
     const soon=doc.getElementById('academy-coming-soon');if(soon)soon.textContent=lang==='es'?'Cursos: próximamente':'Courses: coming soon';
     for(const original of preserved){const current=original.id?doc.getElementById(original.id):[...doc.querySelectorAll('main>section')].find(el=>el.outerHTML===original.html);if(!current||current.outerHTML!==original.html)throw Error('Unrelated Academy section changed: '+original.id);}
    }else{
     const main=doc.querySelector('main.course-shell');main.innerHTML=content;main.dataset.courseLanguage=lang;
     main.classList.toggle('mc-master-page',isMaster);
     doc.querySelectorAll('script[src*="academy_course_i18n"],script[src*="academy_course_mailto"]').forEach(el=>el.remove());
    }
    doc.documentElement.lang=lang;doc.documentElement.dataset.siteLanguage=lang;
    doc.title=meta.title;
    const put=(kind,key,value)=>{let el=doc.querySelector(`meta[${kind}="${key}"]`);if(!el){el=doc.createElement('meta');el.setAttribute(kind,key);doc.head.appendChild(el);}el.content=value;};
    put('name','description',meta.description);put('property','og:title',meta.title);put('property','og:description',meta.description);put('property','og:url',canonical);put('property','og:image:alt',isHome?'TrendMakers Academy':isMaster?t.masterTitle:course[lang].title);put('name','twitter:title',meta.title);put('name','twitter:description',meta.description);put('name','twitter:image:alt',isHome?'TrendMakers Academy':isMaster?t.masterTitle:course[lang].title);
    const canon=doc.querySelector('link[rel="canonical"]');if(canon)canon.href=canonical;
    const alternates={es:routeFor(file),en:'/en'+routeFor(file)};
    function routeFor(f){return '/'+f.replace(/index\.html$/,'');}
    for(const code of ['es','en','x-default']){const el=doc.querySelector(`link[hreflang="${code}"]`);if(el)el.href=origin+alternates[code==='en'?'en':'es'];}
    doc.querySelectorAll('a.lang-option[data-lang]').forEach(el=>el.href=(el.dataset.lang==='en'?(lang==='en'?'../../en/':'../en/'):(lang==='en'?'../../':'../'))+file);
    const seo=doc.querySelector('#page-seo');if(seo){let data=JSON.parse(seo.textContent);Object.assign(data,{title:meta.title,description:meta.description,alternates,pages:inventories.pages,english:inventories.english});seo.textContent=JSON.stringify(data);}
    const schema=doc.querySelector('#seo-entity-schema');
    if(schema){
     let json=schema.textContent;if(previousCanonical&&previousCanonical!==canonical)json=json.split(previousCanonical).join(canonical);
     const data=JSON.parse(json);let graph=data['@graph'];
     graph=graph.filter(e=>!['Course','Service','ItemList'].includes(e['@type']));
     for(const entity of graph){
      if(entity['@id']===canonical+'#webpage'){entity.name=meta.title;entity.description=meta.description;entity.inLanguage=lang;entity.url=canonical;if(!isHome)entity.mainEntity={'@id':canonical+'#primary'};}
      if(entity['@type']==='BreadcrumbList'){entity.itemListElement.at(-1).name=isHome?'Academy':isMaster?t.masterTitle:course[lang].title;entity.itemListElement.at(-1).item=canonical;}
     }
     if(isHome){
      graph.push({'@type':'ItemList','@id':canonical+'#contents',itemListElement:courses.map((c,i)=>({'@type':'ListItem',position:i+1,name:c[lang].title,url:origin+(lang==='en'?'/en':'')+'/academy-cursos/'+c.file}))});
     }else{
      const entity={'@type':isMaster?'Service':'Course','@id':canonical+'#primary',name:isMaster?t.masterTitle:course[lang].title,description:meta.description,url:canonical,provider:{'@id':origin+'/#organization'}};
      if(isMaster)entity.serviceType=lang==='es'?'Masterclass gratuita individual de 90 minutos':'Free individual 90-minute masterclass';
      else Object.assign(entity,{inLanguage:lang,timeRequired:'PT'+course.hours+'H',educationalLevel:course[lang].level});
      graph.push(entity);
     }
     data['@graph']=graph;schema.textContent=JSON.stringify(data);
    }
    doc.querySelectorAll('link[href*="academy-catalog.css"],script[src*="academy-catalog.js"],script[src*="academy-booking-config.js"],script[src*="academy-booking.js"]').forEach(el=>el.remove());
    const css=doc.createElement('link');css.rel='stylesheet';css.href=base+'css/academy-catalog.css?v='+stamp;doc.head.appendChild(css);
    if(!doc.querySelector('link[href*="academy-launch-status.css"]')){const launch=doc.createElement('link');launch.rel='stylesheet';launch.href=base+'css/academy-launch-status.css?v=20261230-ribbon';doc.head.appendChild(launch);}
    for(const name of ['academy-catalog.js',...(!isHome?['academy_course_i18n.js',...(!isMaster?['academy_course_mailto.js']:[])]:[]),'academy-booking-config.js','academy-booking.js']){
     const script=doc.createElement('script');script.src=base+'js/'+name+'?v='+stamp;doc.body.appendChild(script);
    }
    return '<!DOCTYPE html>\n'+doc.documentElement.outerHTML+'\n';
   },{source,file,lang,base,meta,isHome,isMaster,course:course||null,content,banner:isHome?api.banner(lang,base):'',stamp,inventories,origin,masterFile:api.masterFile,courses:api.courses,t:api.copy[lang]});
   await fs.mkdir(path.dirname(path.join(root,out)),{recursive:true});await fs.writeFile(path.join(root,out),result);console.log('Academy: '+out);
  }
  await parser.close();
 }finally{await chrome.close();}
 await fs.writeFile(pagesFile,JSON.stringify(pages,null,2)+'\n');
 const sitemapFile=path.join(root,'sitemap.xml');let xml=await fs.readFile(sitemapFile,'utf8');
 for(const lang of ['es','en']){
  const canonical=origin+(lang==='en'?'/en':'')+'/'+newFile;
  if(!xml.includes('<loc>'+canonical+'</loc>')){
   const alternates=['es','en','x-default'].map(code=>`    <xhtml:link rel="alternate" hreflang="${code}" href="${origin+(code==='en'?'/en':'')+'/'+newFile}"/>`).join('\n');
   xml=xml.replace('</urlset>',`  <url>\n    <loc>${canonical}</loc>\n${alternates}\n  </url>\n</urlset>`);
  }
 }
 await fs.writeFile(sitemapFile,xml);
 console.log('Academy catalogue, course metadata and the new course sitemap entries updated.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
