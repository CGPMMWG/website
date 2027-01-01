/* Replace only the homepage contact section. Keep the existing Formspree configuration. */
const fs=require('node:fs'),{render}=require('../js/home-contact-data.js');
const stamp='20261230-contact-final';
for(const lang of ['es','en']){
 const file=(lang==='en'?'en/':'')+'index.html',base=lang==='en'?'../':'./';let source=fs.readFileSync(file,'utf8');
 const old=source.match(/<section id="contact-form"[\s\S]*?<\/section>/)?.[0];if(!old)throw Error('Contact section missing: '+file);
 const form=old.match(/<form\b([^>]*)>([\s\S]*?)<\/form>/);if(!form||!form[1].includes('https://formspree.io/f/xyzwvwop'))throw Error('Unexpected form endpoint');
 const attrs=form[1].replace(/\sdata-home-contact-form(?:="[^"]*")?/g,'').replace(/\saria-labelledby="hc-form-title"/g,'');
 const hidden=(form[2].match(/<input\b[^>]*>/g)||[]).filter(tag=>/type="hidden"/.test(tag)&&!tag.includes('data-hc-services-summary')).join('');
 const whatsapp=source.match(/<a\b[^>]*href="(https:\/\/wa\.me\/[^\"]+)"[^>]*class="whatsapp-button"/)?.[1];if(!whatsapp)throw Error('Existing WhatsApp link missing');
 source=source.replace(old,render(lang,base,attrs,hidden,whatsapp.replace(/&amp;/g,'&')));
 source=source.replace(/<link[^>]*href="[^"]*css\/home-contact\.css[^\"]*"[^>]*>/g,'').replace(/<script[^>]*src="[^"]*js\/home-contact(?:-data)?\.js[^\"]*"[^>]*><\/script>/g,'');
 source=source.replace('</head>',`<link rel="stylesheet" href="${base}css/home-contact.css?v=${stamp}"></head>`).replace('</body>',`<script src="${base}js/home-contact-data.js?v=${stamp}"></script><script src="${base}js/home-contact.js?v=${stamp}"></script></body>`);
 source=source.replace(/(src="[^"]*js\/(?:script|analytics)\.js)(?:\?[^"]*)?"/g,'$1?v='+stamp+'"');
 fs.writeFileSync(file,source);console.log('Updated only contact and its assets: '+file);
}
