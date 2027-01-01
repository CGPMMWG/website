/* Second homepage section: shared static renderer and accessible interactions. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;
 if(!root?.document)return;
 const section=document.querySelector('#inicio.tm-impact');if(!section)return;
 const base=new URL('../',document.currentScript.src).href;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let observer,cycleSvg,glowAnimation,clearTimer,hoveredKey='';
 function syncCycle(visible){
  const ecosystem=section.querySelector('.impact-ecosystem');visible=visible&&!document.hidden&&(!root.TMScrollMotion||root.TMScrollMotion.ready()&&root.TMScrollMotion.inView(ecosystem))&&ecosystem.dataset.tmReveal!=='pending';
  const svg=section.querySelector('.impact-connections');if(!svg)return;
  if(svg!==cycleSvg){
   glowAnimation?.cancel();cycleSvg=svg;svg.pauseAnimations?.();svg.setCurrentTime?.(0);
   const glow=section.querySelector('.impact-arrival-glow');
   if(!reduced&&glow?.animate){glowAnimation=glow.animate([{opacity:0,offset:0},{opacity:0,offset:.75},{opacity:.65,offset:.78},{opacity:.85,offset:.82},{opacity:0,offset:.98},{opacity:0,offset:1}],{duration:4000,iterations:Infinity,easing:'linear'});glowAnimation.pause();glowAnimation.currentTime=0;}
  }
  if(visible&&!reduced){svg.unpauseAnimations?.();glowAnimation?.play();}else{svg.pauseAnimations?.();glowAnimation?.pause();}
 }
 function updateVisibility(intersecting){const visible=intersecting&&!document.hidden&&(!root.TMScrollMotion||root.TMScrollMotion.ready());section.classList.toggle('impact-visible',visible);if(visible)section.classList.add('impact-formed');syncCycle(visible);}
 section.addEventListener('tm:reveal',e=>{if(e.target.classList.contains('impact-ecosystem'))syncCycle(true);});
 document.addEventListener('tm-motion-ready',()=>updateVisibility(root.TMScrollMotion.inView(section)));document.addEventListener('visibilitychange',()=>updateVisibility(root.TMScrollMotion?.inView(section)??false));
 function bind(){
  const lang=document.documentElement.lang==='en'?'en':'es';
  if(section.dataset.impactLanguage!==lang){clearTimeout(clearTimer);hoveredKey='';section.dataset.active='';section.innerHTML=api.render(lang,base);section.dataset.impactLanguage=lang;}
  if(!reduced&&'IntersectionObserver'in window)section.classList.add('impact-motion-ready');
  syncCycle(section.classList.contains('impact-visible'));
  if(!observer&&'IntersectionObserver'in window){observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.target===section)updateVisibility(e.isIntersecting);else syncCycle(e.isIntersecting);});},{threshold:[0,.01,.08]});observer.observe(section);observer.observe(section.querySelector('.impact-ecosystem'));}else if(!('IntersectionObserver'in window))syncCycle(true);
 }
 function targetFor(node){const target=node?.closest?.('[data-impact-key]');return target&&section.contains(target)?target:null;}
 function highlight(target){clearTimeout(clearTimer);section.dataset.active=target.dataset.impactKey;}
 function releaseLater(){
  clearTimeout(clearTimer);
  clearTimer=setTimeout(()=>{
   const focused=section.querySelector('[data-impact-key]:focus-visible');
   section.dataset.active=focused?.dataset.impactKey||hoveredKey||'';
  },1500);
 }
 section.addEventListener('pointermove',e=>{const target=targetFor(e.target);if(target){hoveredKey=target.dataset.impactKey;highlight(target);}});
 section.addEventListener('pointerover',e=>{const target=targetFor(e.target);if(target&&target.dataset.impactKey===section.dataset.active){hoveredKey=target.dataset.impactKey;clearTimeout(clearTimer);}});
 section.addEventListener('pointerout',e=>{const from=targetFor(e.target),to=targetFor(e.relatedTarget);if(!from||from===to)return;hoveredKey=to?.dataset.impactKey||'';if(to)highlight(to);else releaseLater();});
 section.addEventListener('pointerleave',()=>{hoveredKey='';releaseLater();});
 section.addEventListener('focusin',e=>{const target=targetFor(e.target);if(target)highlight(target);});
 section.addEventListener('focusout',e=>{const target=targetFor(e.relatedTarget);if(target)highlight(target);else releaseLater();});
 bind();new MutationObserver(bind).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})(typeof window==='undefined'?null:window,function(){
 const icons={
 growth:'<path d="m5 30 11-11 8 6L37 9M26 9h11v11"/>',
 code:'<path d="m13 11-10 10 10 10m16-20 10 10-10 10M24 7l-7 28"/>',
 automation:'<path d="M21 3v4m0 18v5M5 35l9-10m23 10-9-10"/><circle cx="5" cy="36" r="4"/><circle cx="37" cy="36" r="4"/><circle cx="21" cy="35" r="4"/><path d="m18 7 1-3h4l1 3 3 2 3-1 2 4-2 2v4l2 2-2 4-3-1-3 2h-6l-3-2-3 1-2-4 2-2v-4l-2-2 2-4 3 1Z"/><circle cx="21" cy="15" r="4"/>',
 data:'<path d="M5 35V23h6v12Zm13 0V15h6v20Zm13 0V5h6v30Z"/>',
 megaphone:'<path d="m5 16 28-11v27L5 24Zm5 10 3 10h6l-3-10M38 13l3-2m-2 10h3m-4 8 3 2"/>',
 neural:'<path d="M21 7v8m0 12v8M8 12l8 6m10 0 8-6M8 30l8-6m10 0 8 6"/><circle cx="21" cy="4" r="3"/><circle cx="21" cy="38" r="3"/><circle cx="5" cy="10" r="3"/><circle cx="37" cy="10" r="3"/><circle cx="5" cy="32" r="3"/><circle cx="37" cy="32" r="3"/><path d="m16 17 5-3 5 3v8l-5 3-5-3Z"/>'
 };
 const svg=key=>{let step=0;const strokes=icons[key].replace(/<(path|circle) /g,(_,tag)=>`<${tag} pathLength="1" style="--stroke-step:${step++}" `);return `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${strokes}</svg>`;};
 const copy={es:{title:['¿Cómo podemos mejorar','tu empresa?'],label:'Nuestras especialidades conectadas',items:[['Atraer y convertir más clientes','Diseñamos estrategias de marketing y ventas para generar demanda, captar oportunidades y fidelizar clientes.'],['Desarrollar soluciones digitales','Creamos sitios web, plataformas e-commerce, aplicaciones y software a medida para las necesidades de tu negocio.'],['Automatizar y optimizar procesos','Implementamos inteligencia artificial y automatizaciones para reducir tareas manuales, tiempos y costos operativos.'],['Tomar mejores decisiones','Te ayudamos a definir prioridades, mejorar procesos y tomar decisiones con una visión integral de tu negocio.']]},en:{title:['How can we improve','your business?'],label:'Our connected areas of expertise',items:[['Attract and convert more customers','We design marketing and sales strategies to generate demand, capture opportunities and build customer loyalty.'],['Develop digital solutions','We create websites, e-commerce platforms, applications and custom software tailored to your business needs.'],['Automate and optimize processes','We implement artificial intelligence and automation to reduce manual tasks, time and operating costs.'],['Make better decisions','We help you define priorities, improve processes and make decisions with a comprehensive view of your business.']]}};
 const services=[{key:'marketing',name:'Marketing &amp; Growth',file:'marketing-automation.html',icon:'growth',nodeIcon:'megaphone',pos:'top',path:'M300 112 C320 154 280 195 300 237'},{key:'digital',name:'Digital Development',file:'web-ecommerce.html',icon:'code',nodeIcon:'code',pos:'right',path:'M455 290 C425 271 395 328 363 300'},{key:'ai',name:'AI &amp; Automation',file:'ia-hub.html',icon:'automation',nodeIcon:'neural',pos:'bottom',path:'M300 456 C320 425 280 394 300 363'},{key:'data',name:'Business Consulting &amp; Data',file:'data-analytics.html',icon:'data',nodeIcon:'data',pos:'left',path:'M145 290 C175 271 205 328 237 300'}];
 function render(lang,base){const t=copy[lang],url=s=>`${base}${lang==='en'?'en/':''}servicios/${s.file}`;return `<div class="impact-layout"><div class="impact-copy"><h2 id="impact-title">${t.title[0]}<span>${t.title[1]}</span></h2><div class="impact-list">${services.map((s,i)=>`<a class="impact-item" data-impact-key="${s.key}" href="${url(s)}"><span class="impact-icon">${svg(s.icon)}</span><span class="impact-item-copy"><h3>0${i+1}. ${t.items[i][0]}</h3><p>${t.items[i][1]}</p></span></a>`).join('')}</div></div><div class="impact-ecosystem" role="group" aria-label="${t.label}"><svg class="impact-connections" viewBox="0 0 600 600" aria-hidden="true"><g class="impact-orbits"><circle cx="300" cy="300" r="155"/><circle cx="300" cy="300" r="205"/><circle cx="300" cy="300" r="255"/></g>${services.map(s=>`<g class="impact-wire impact-wire-${s.key}"><path d="${s.path}"/><circle class="impact-pulse" r="4"><animateMotion dur="4s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.75;1" path="${s.path}"/><animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;.04;.73;.8;1"/></circle></g>`).join('')}</svg><div class="impact-hub"><span class="impact-arrival-glow" aria-hidden="true"></span><img src="${base}img/logo1.png" alt="TrendMakers" width="384" height="379" loading="lazy" decoding="async"></div>${services.map(s=>`<a class="impact-node impact-node-${s.pos}" data-impact-key="${s.key}" href="${url(s)}"><span class="impact-disc">${svg(s.nodeIcon)}</span><span class="impact-node-label">${s.key==='data'?'Business<br>Consulting &amp; Data':s.key==='digital'?'Digital<br>Development':s.name}</span></a>`).join('')}</div></div>`;}
 return {render,copy,services};
});
