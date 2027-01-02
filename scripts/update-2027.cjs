const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const articles=['web-vidriera-o-vendedor','ventas-b2b-inteligencia-artificial','marketing-industrial-b2b-ferias'];
const latest=new Set(articles.map(s=>'blog/'+s+'.html'));
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.name.startsWith('.')||['node_modules','vendor','output'].includes(e.name)?[]:e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);}
let count=0;
for(const file of walk('.').filter(f=>/\.(html|js|cjs)$/.test(f)&&!f.endsWith('update-2027.cjs'))){
 const normalized=file.replaceAll('\\','/');let s=fs.readFileSync(file,'utf8'),before=s;
 s=s.replace(/((?:©|&copy;|&#169;)\s*)2026(?=\s+TrendMakers)/g,'$12027');
 if(latest.has(normalized)){
  s=s.replace(/(property="article:(?:published|modified)_time" content=")2026-12-3[01]/g,'$12027-01-02');
  s=s.replace(/<time datetime="2026-12-3[01]">Diciembre 2026<\/time>/g,'<time datetime="2027-01-02">Enero 2027</time>');
  s=s.replace(/(content:"TrendMakers \/ [^"\n]*\/ )2026/g,'$12027');
  s=s.replace(/(<script[^>]+type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g,(m,a,json,b)=>{const schema=JSON.parse(json);for(const node of schema['@graph']||[])if(node['@type']==='BlogPosting'){node.datePublished='2027-01-02';node.dateModified='2027-01-02';}return a+JSON.stringify(schema)+b;});
 }
 if(normalized==='blog/index.html'||normalized==='en/blog/index.html')s=s.replace(/<a\b[^>]*class="blog-card[^\"]*"[^>]*>[\s\S]*?<\/a>/g,card=>articles.some(slug=>card.includes('/'+slug+'.html"')||card.includes('href="'+slug+'.html"'))?card.replace(/2026/g,'2027'):card);
 if(['index.html','en/index.html','js/script.js','js/blog_i18n.js','scripts/build-vidriera-blog.cjs'].includes(normalized)){
  s=s.replaceAll('Digital Development · Diciembre 2026','Digital Development · Enero 2027').replaceAll('Digital Development · December 2026','Digital Development · January 2027');
  if(normalized==='scripts/build-vidriera-blog.cjs'){
   s=s.replaceAll('20261231-vidriera','20270102-year-update').replaceAll('20261231-latest-three','20270102-year-update');
   s=s.replaceAll('Desarrollo web · Conversión · 2026','Desarrollo web · Conversión · 2027').replaceAll('Web development · Conversion · 2026','Web development · Conversion · 2027');
   s=s.replaceAll('<lastmod>2026-12-31</lastmod>','<lastmod>2027-01-02</lastmod>');
  }
 }
 if(s!==before){
  if(normalized.endsWith('.html'))s=s.replace(/(js\/(?:script|blog_i18n)\.js)\?v=[^"']+/g,'$1?v=20270102-year-update');
  if(/\.(js|cjs)$/.test(file))new vm.Script(s,{filename:file});
  fs.writeFileSync(file,s);count++;
 }
}
let sitemap=fs.readFileSync('sitemap.xml','utf8');sitemap=sitemap.replace(/<url>[\s\S]*?<\/url>/g,entry=>articles.some(slug=>entry.includes('/blog/'+slug+'.html'))?entry.replace(/<lastmod>[^<]*<\/lastmod>/g,'<lastmod>2027-01-02</lastmod>'):entry);fs.writeFileSync('sitemap.xml',sitemap);
console.log('Updated footer and latest article dates in '+count+' files. CyberMonday dates preserved.');
