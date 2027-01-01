/* Team-only enhancements: no content depends on hover, JavaScript or animation. */
(()=>{
 let cleanup=()=>{};
 function init(){
  cleanup();const main=document.querySelector('#equipo');if(!main)return;
  const cards=[...main.querySelectorAll('[data-team-motion]')],reduced=matchMedia('(prefers-reduced-motion:reduce)'),visible=new Set(),handlers=[];
  const pause=()=>cards.forEach(card=>card.classList.toggle('tm-motion-paused',document.hidden||reduced.matches||!visible.has(card)));
  cards.forEach(card=>card.classList.add('tm-motion-paused'));
  const observer='IntersectionObserver'in window?new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);});pause();},{threshold:.04}):null;
  cards.forEach(card=>{
   if(observer)observer.observe(card);else visible.add(card);
   const move=e=>{if(reduced.matches||e.pointerType==='touch')return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--purpose-light-x',`${x*100}%`);card.style.setProperty('--purpose-light-y',`${y*100}%`);card.style.setProperty('--purpose-rx',`${(y-.5)*-5}deg`);card.style.setProperty('--purpose-ry',`${(x-.5)*6}deg`);};
   const reset=()=>['--purpose-light-x','--purpose-light-y','--purpose-rx','--purpose-ry'].forEach(v=>card.style.removeProperty(v));
   card.addEventListener('pointermove',move);card.addEventListener('pointerleave',reset);handlers.push(()=>{card.removeEventListener('pointermove',move);card.removeEventListener('pointerleave',reset);});
  });
  document.addEventListener('visibilitychange',pause);reduced.addEventListener('change',pause);pause();
  cleanup=()=>{observer?.disconnect();handlers.forEach(remove=>remove());document.removeEventListener('visibilitychange',pause);reduced.removeEventListener('change',pause);};
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 new MutationObserver(()=>requestAnimationFrame(init)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
