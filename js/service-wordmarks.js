/* Lightweight animated versions of the four service wordmarks. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(!root?.document)return;
 let observer,active,timer;
 let pending=[];
 const visible=new WeakSet(),finished=new WeakSet();
 function pump(){
  if(active)return;
  while(pending.length){
   const slot=pending.shift();
   if(!slot.isConnected||!visible.has(slot)||finished.has(slot))continue;
   active=slot;
   slot.classList.add('is-wordmark-visible');
   timer=setTimeout(()=>{
    finished.add(slot);observer?.unobserve(slot);active=null;pump();
   },1400);
   return;
  }
 }
 function prioritize(slot){
  if(!observer||finished.has(slot)||active===slot)return;
  if(active){
   clearTimeout(timer);active.classList.add('is-wordmark-complete');
   finished.add(active);observer.unobserve(active);active=null;
  }
  visible.add(slot);pending=pending.filter(item=>item!==slot);pending.unshift(slot);pump();
 }
 function enhance(){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced&&!observer&&'IntersectionObserver'in window)observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    const slot=entry.target;
    if(entry.isIntersecting){
     visible.add(slot);
     if(!finished.has(slot)&&active!==slot&&!pending.includes(slot))pending.push(slot);
    }else{
     visible.delete(slot);pending=pending.filter(item=>item!==slot);
     if(active===slot){clearTimeout(timer);slot.classList.remove('is-wordmark-visible');active=null;}
    }
   });
   pending.sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
   pump();
  },{threshold:.35,rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('#servicios .service-card[data-service-id]').forEach(card=>{
   const slot=card.querySelector('.service-logo-slot');if(!slot)return;
   if(!slot.querySelector('.service-wordmark'))slot.innerHTML=api.render(card.dataset.serviceId);
   if(observer&&!slot.dataset.motionObserved){
    slot.classList.add('wordmark-motion-ready');
    observer.observe(slot);slot.dataset.motionObserved='1';
    card.addEventListener('pointerenter',()=>{slot.classList.remove('is-wordmark-complete');prioritize(slot);});
    card.addEventListener('focusin',()=>{slot.classList.remove('is-wordmark-complete');prioritize(slot);});
   }
  });
 }
 function start(){enhance();const grid=document.querySelector('#servicios .service-details');if(grid)new MutationObserver(enhance).observe(grid,{childList:true,subtree:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})(typeof window==='undefined'?null:window,function(){
 const data={
  'marketing-automation':{lines:['MARKETING','& GROWTH'],parts:['<path d="M18 78V58"/>','<path d="M36 78V50"/>','<path d="M54 78V43"/>','<path d="M72 78V35"/>','<path d="m14 44 22-18 18 5 28-21M64 10h18v18"/>']},
  'web-ecommerce':{lines:['DIGITAL','DEVELOPMENT'],parts:['<path d="m31 28-20 20 20 20"/>','<path d="m65 28 20 20-20 20"/>','<path d="M56 19 40 77"/>']},
  'consulting-data-strategy':{lines:['BUSINESS CONSULTING','& DATA'],parts:['<rect x="14" y="18" width="68" height="60" rx="8"/>','<path d="M14 36h68"/>','<path d="M28 64V53"/>','<path d="M48 64V46"/>','<path d="M68 64V56"/>']},
  'ai-innovation':{lines:['AI','& AUTOMATION'],parts:['<rect x="21" y="29" width="54" height="44" rx="12"/>','<path d="M48 16v13"/>','<path d="M12 44v14m72-14v14"/>','<circle cx="36" cy="46" r="2"/>','<circle cx="60" cy="46" r="2"/>','<path d="M35 60h26"/>']}
 };
 const esc=s=>s.replace(/&/g,'&amp;');
 function render(key){
  const item=data[key];if(!item)return '';
  const parts=item.parts.map((part,i)=>part.replace(/<(path|rect|circle) /,`<$1 class="wordmark-stroke" pathLength="1" style="--part:${i}" `)).join('');
  return `<svg class="service-wordmark" viewBox="130 205 1570 280" width="2000" height="666" aria-hidden="true" focusable="false"><g transform="translate(170 273)"><g class="wordmark-icon" fill="none" stroke="#315dff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${parts}</g></g><g class="wordmark-text" font-family="Inter,Arial,sans-serif" font-weight="600" letter-spacing="1"><text x="324" y="315" font-size="100" fill="#0b1728">${esc(item.lines[0])}</text><text x="324" y="430" font-size="88" fill="#315dff">${esc(item.lines[1])}</text></g></svg>`;
 }
 return {render,data};
});
