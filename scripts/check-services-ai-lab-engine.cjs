const assert=require('node:assert/strict'),D=require('../js/services-ai-lab-data.js');
let checked=0;
for(const lang of ['es','en'])for(let industry=0;industry<11;industry++)for(let size=0;size<6;size++)for(let task=0;task<11;task++){
 const answer={industry,size,task,customIndustry:industry===10?'Estudio especializado':'',detail:''},r=D.recommend(answer,lang);
 assert.equal(r.language,lang);assert.equal(r.flow.length,5);assert.equal(r.benefits.length,4);assert.ok(r.technologies.length>=3);assert.ok(r.nextStep.length>30);assert.ok(r.solution.context.includes(r.summary.activity));assert.equal(r.summary.size,D.copy[lang].sizes[size]);assert.equal(r.category,D.categories[task]);assert.ok(!/\{domain\}|undefined|NaN|\d+%|garantiz|guaranteed/.test([r.solution.name,r.solution.description,...r.benefits].join(' ')));if(industry===8)assert.match(r.review,lang==='es'?/clínic/:/Clinical/);checked++;
}
const sample=D.recommend({industry:1,size:2,task:0,detail:'Consultas por WhatsApp sobre stock y disponibilidad.'},'es');assert.match(sample.solution.name,/Agente inteligente de atención/);assert.match(sample.solution.context,/pedidos/);assert.ok(sample.technologies.includes('WhatsApp Business'));assert.ok(sample.technologies.includes('Plataforma e-commerce'));assert.match(sample.flow[0].description,/WhatsApp/);
const changedSize=D.recommend({industry:1,size:5,task:0},'es');assert.notEqual(sample.solution.scope,changedSize.solution.scope);
const changedSector=D.recommend({industry:3,size:2,task:0},'es');assert.notEqual(sample.solution.context,changedSector.solution.context);
for(const [detail,category]of [['Procesar facturas PDF','documents'],['Preparar contenido para publicaciones','content'],['Gestionar oportunidades en CRM','crm'],['Clasificar correo entrante','email'],['Preparar presupuestos','quotes'],['Medir reportes de analytics','analytics'],['Hacer seguimiento de propuestas','sales'],['Clasificar leads entrantes','leads'],['Responder consultas en WhatsApp','service'],['Ordenar tareas administrativas','admin']])assert.equal(D.recommend({industry:0,size:1,task:10,detail},'es').category,category,detail);
assert.equal(D.recommend({industry:10,customIndustry:'Actividad nueva',size:0,task:10,detail:'Un proceso que todavía no definimos'},'es').category,'exploratory');
const documentContext=D.recommend({industry:0,size:1,task:9,detail:'Facturas PDF en el ERP'},'es');assert.ok(documentContext.technologies.includes('OCR'));assert.match(documentContext.solution.context,/ERP/);
assert.match(D.message(sample,'es'),/Actividad: E-commerce/);assert.match(D.message(sample,'en'),/Hello, TrendMakers/);
console.log(`${checked} industry/size/task combinations, keywords, exploratory fallback and message drafts passed`);
