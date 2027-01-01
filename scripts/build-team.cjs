/* Rebuild only the team subpage. Shared navigation/footer and other pages are preserved. */
const fs=require('node:fs/promises'),vm=require('node:vm');
const {browser}=require('./site-tools.cjs');
const {copy,render}=require('../js/team-i18n.js');
async function main(){
 const context={window:{}};vm.runInNewContext(await fs.readFile('js/team-config.js','utf8'),context);
 const config=context.window.TMTeamConfig;
 const chrome=await browser();
 try{
  const parser=await chrome.newPage();
  for(const lang of ['es','en']){
   const file=(lang==='en'?'en/':'')+'equipo/index.html',base=lang==='en'?'../../':'../',t=copy[lang];
   const source=await fs.readFile(file,'utf8');
   const main=render(lang,base,config);
   const html=await parser.evaluate(({source,main,base,t,lang,config})=>{
    const doc=new DOMParser().parseFromString(source,'text/html');
    const nav=doc.querySelector('nav').outerHTML,footer=doc.querySelector('footer').outerHTML;
    const floating=[...doc.querySelectorAll('a.whatsapp-button,a.email-button')].map(el=>el.outerHTML).join('');
    const original={nav,footer};
    doc.body.className='team-page';
    doc.body.innerHTML=`<div class="content">${nav}<main id="equipo" data-team-language="${lang}">${main}</main>${footer}</div>${floating}<script src="${base}js/script.js?v=20261223-founder-bio"></script><script src="${base}js/team-config.js?v=20261223-founder-bio"></script><script src="${base}js/team-purpose-art.js?v=20261230-purpose"></script><script src="${base}js/team-i18n.js?v=20261230-team-order"></script><script src="${base}js/team-purpose-motion.js?v=20261230-purpose"></script><script src="${base}js/team-worldwide.js?v=20261230-worldwide"></script><script src="${base}js/navigation.js?v=20261227-center-entry"></script>`;
    doc.documentElement.lang=lang;doc.documentElement.dataset.siteLanguage=lang;
    doc.querySelectorAll('link[rel="stylesheet"]').forEach(el=>el.remove());
    for(const name of ['style','header_overrides','header_dark_global','casos_overrides','social-footer','seo','fonts','team','team-purpose','team-worldwide','navigation']){
     const link=doc.createElement('link');link.rel='stylesheet';link.href=base+'css/'+name+'.css?v='+(name==='navigation'?'20261227-center-entry':name==='team-worldwide'?'20261230-worldwide':name==='team-purpose'?'20261230-purpose':name==='team'?'20261223-executive':'20261223-founder-bio');doc.head.appendChild(link);
    }
    const icon=doc.createElement('link');icon.rel='icon';icon.type='image/png';icon.href=base+'img/logo1.png';
    if(!doc.querySelector('link[rel="icon"]'))doc.head.appendChild(icon);
    doc.title=t.metaTitle;
    for(const [selector,value]of [['meta[name="description"]',t.metaDescription],['meta[property="og:title"]',t.metaTitle],['meta[property="og:description"]',t.metaDescription],['meta[name="twitter:title"]',t.metaTitle],['meta[name="twitter:description"]',t.metaDescription]]){
     let el=doc.querySelector(selector);if(!el){el=doc.createElement('meta');const m=selector.match(/\[(name|property)="([^"]+)"\]/);el.setAttribute(m[1],m[2]);doc.head.appendChild(el);}el.content=value;
    }
    for(const [selector,value]of [['meta[property="og:image"]','https://trendmakers.agency/img/team/founder.webp'],['meta[property="og:image:secure_url"]','https://trendmakers.agency/img/team/founder.webp'],['meta[property="og:image:type"]','image/webp'],['meta[property="og:image:width"]','676'],['meta[property="og:image:height"]','676'],['meta[property="og:image:alt"]',t.founderAlt],['meta[name="twitter:image"]','https://trendmakers.agency/img/team/founder.webp'],['meta[name="twitter:image:alt"]',t.founderAlt]]){
     let el=doc.querySelector(selector);if(!el){el=doc.createElement('meta');const m=selector.match(/\[(name|property)="([^"]+)"\]/);el.setAttribute(m[1],m[2]);doc.head.appendChild(el);}el.content=value;
    }
    const seo=doc.querySelector('#page-seo');if(seo){const data=JSON.parse(seo.textContent);data.title=t.metaTitle;data.description=t.metaDescription;seo.textContent=JSON.stringify(data);}
    const schema=doc.querySelector('#seo-entity-schema');
    if(schema){
     const data=JSON.parse(schema.textContent),canonical=doc.querySelector('link[rel="canonical"]').href;
     const graph=data['@graph'];
     const personId=canonical+'#founder';
     for(const entity of graph){
      if(entity['@type']==='AboutPage'){entity.name=t.metaTitle;entity.description=t.metaDescription;entity.mainEntity={'@id':personId};}
      if(entity['@type']==='ImageObject'){entity.url='https://trendmakers.agency/img/team/founder.webp';entity.width=676;entity.height=676;}
      if(entity['@type']==='BreadcrumbList'){entity.itemListElement.at(-1).name=lang==='en'?'Team':'Equipo';}
     }
     data['@graph']=graph.filter(e=>e['@type']!=='Person');
     data['@graph'].push({'@type':'Person','@id':personId,name:'Matías Gottler',jobTitle:'Founder & Managing Director',description:t.bio.join(' '),image:'https://trendmakers.agency/img/team/founder.webp',sameAs:[config.founderLinkedIn],worksFor:{'@id':'https://trendmakers.agency/#organization'}});
     schema.textContent=JSON.stringify(data);
    }
    if(doc.querySelector('nav').outerHTML!==original.nav||doc.querySelector('footer').outerHTML!==original.footer)throw Error('Shared chrome changed');
    return '<!DOCTYPE html>\n'+doc.documentElement.outerHTML+'\n';
   },{source,main,base,t,lang,config});
   await fs.writeFile(file,html);console.log('Team: '+file);
  }
 }finally{await chrome.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
