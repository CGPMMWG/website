/* Static-host-compatible legacy URL. Branding belongs to Marketing & Growth. */
const {fs,path,root,origin} = require('./site-tools.cjs');
async function writeServiceRedirects() {
  for (const lang of ['es','en']) {
    const target='marketing-automation.html#branding';
    const canonical=origin+(lang==='en'?'/en':'')+'/servicios/marketing-automation.html';
    const text=lang==='es'?'Branding y comunicación ahora forman parte de Marketing & Growth.':'Branding and communication are now part of Marketing & Growth.';
    const other=lang==='es'?'../en/servicios/marketing-automation.html#branding':'../../servicios/marketing-automation.html#branding';
    const html=`<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Marketing &amp; Growth | TrendMakers</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0;url=${target}"><script>const requested=new URLSearchParams(location.search).get('lang');location.replace(requested&&requested!=='${lang}'&&/^(en|es)$/.test(requested)?'${other}':'${target}');</script></head><body><p>${text.replace(/&/g,'&amp;')}</p><a href="${target}">Marketing &amp; Growth</a></body></html>\n`;
    await fs.writeFile(path.join(root,lang==='en'?'en/servicios/branding-communication.html':'servicios/branding-communication.html'),html);
  }
}
module.exports={writeServiceRedirects};
