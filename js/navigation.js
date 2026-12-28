/* Shared TrendMakers navigation. Academy keeps its independent header. */
(()=>{
 const assetRoot=new URL('../',document.currentScript.src).href;
 function init(){
  const nav=document.querySelector('nav.tm-floating-nav');if(!nav||nav.dataset.navigationBound)return;nav.dataset.navigationBound='1';
  const mobile=nav.querySelector('.tm-mobile-panel'),toggle=nav.querySelector('.tm-nav-toggle'),dropdown=nav.querySelector('.about-dropdown'),about=dropdown?.querySelector('.dropdown-toggle'),menu=dropdown?.querySelector('.dropdown-menu');
  const localized=()=>document.documentElement.lang==='en',academy=nav.classList.contains('tm-academy-floating');
  // Expand each pill once, after the loading screen has cleared.
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&nav.animate){
   const bubbles=[nav.querySelector('.tm-header-badge'),nav.querySelector('.desktop-menu'),...nav.querySelectorAll('.tm-nav-actions > *')].filter(Boolean);
   const entrances=bubbles.map((el,i)=>{
    const pill=el.classList.contains('desktop-menu');
    return el.animate(pill?[
     {opacity:0,clipPath:'inset(0 48% round 999px)',scale:'.96 .25',offset:0},
     {opacity:1,clipPath:'inset(0 46% round 999px)',scale:'1 1',offset:.2},
     {opacity:1,clipPath:'inset(0 0 round 999px)',scale:'1 1',offset:1}
    ]:[{opacity:0,scale:'.78'},{opacity:1,scale:'1'}],
    {duration:pill?1000:650,delay:pill?0:220+i*65,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
   });
   nav.querySelectorAll('.desktop-menu > li').forEach((el,i)=>entrances.push(el.animate([
    {opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}
   ],{duration:360,delay:550+i*45,easing:'ease-out',fill:'both'})));
   entrances.forEach(a=>a.pause());
   let started=false,watcher,timer;
   const start=()=>{if(started)return;started=true;watcher?.disconnect();clearTimeout(timer);entrances.forEach(a=>{a.play();a.finished.then(()=>a.cancel()).catch(()=>{});});};
   const loader=document.getElementById('preloader');
   if(loader&&!loader.classList.contains('hide')&&getComputedStyle(loader).display!=='none'){
    watcher=new MutationObserver(()=>{if(loader.classList.contains('hide')||getComputedStyle(loader).display==='none')start();});
    watcher.observe(loader,{attributes:true,attributeFilter:['class','style']});timer=setTimeout(start,3000);
   }else start();
   nav.addEventListener('focusin',()=>{start();entrances.forEach(a=>{if(a.playState!=='idle')a.finish();a.cancel();});},{once:true});
  }
  function labels(){const en=localized(),label=en?"Let's Talk":'Hablemos';if(!academy)nav.querySelectorAll('.nav-cta').forEach(a=>{if(a.textContent!==label)a.textContent=label;});
   if(academy)nav.querySelectorAll('.agency-return').forEach(a=>{const text=en?'Back to agency':'Volver a la agencia';if(!a.querySelector('.tm-agency-mark')){const img=document.createElement('img');img.className='tm-agency-mark';img.src=assetRoot+'img/logo1.png';img.alt='';img.width=36;img.height=36;img.decoding='async';const span=document.createElement('span');span.className='tm-agency-label';span.textContent=text;a.replaceChildren(img,span);}else{const span=a.querySelector('.tm-agency-label');if(span&&span.textContent!==text)span.textContent=text;}});
   if(about&&!about.querySelector('.caret')){const caret=document.createElement('span');caret.className='caret';caret.setAttribute('aria-hidden','true');about.appendChild(caret);}nav.querySelectorAll('.caret,.lang-caret').forEach(e=>{if(!e.querySelector('.tm-chevron'))e.innerHTML='<svg class="tm-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>';});toggle?.setAttribute('aria-label',en?'Toggle navigation':'Abrir o cerrar navegación');nav.setAttribute('aria-label',academy?(en?'TrendMakers Academy navigation':'Navegación de TrendMakers Academy'):(en?'Main navigation':'Navegación principal'));}
  function setMobile(open){nav.classList.toggle('is-mobile-open',open);toggle?.setAttribute('aria-expanded',String(open));if(open)reveal();if(!open&&mobile?.contains(document.activeElement))toggle?.focus({preventScroll:true});}
  let aboutCloseTimer,aboutOpenSource=null;
  function setAbout(open,source='click'){clearTimeout(aboutCloseTimer);dropdown?.classList.toggle('is-open',open);about?.setAttribute('aria-expanded',String(open));aboutOpenSource=open?source:null;if(open){nav.querySelectorAll('.language-selector.open').forEach(s=>{s.classList.remove('open');s.querySelector('button')?.setAttribute('aria-expanded','false');});reveal();}}
  toggle?.addEventListener('click',()=>{setMobile(!nav.classList.contains('is-mobile-open'));setAbout(false);});
  mobile?.addEventListener('click',e=>{if(e.target.closest('a'))setMobile(false);});
  about?.addEventListener('click',e=>{const open=dropdown.classList.contains('is-open');setAbout(open&&aboutOpenSource==='hover'&&e.detail>0?true:!open,e.detail===0?'keyboard':'click');});
  dropdown?.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){keyboardNavigation=false;clearTimeout(aboutCloseTimer);if(!dropdown.classList.contains('is-open'))setAbout(true,'hover');}});
  dropdown?.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')keyboardNavigation=false;});
  dropdown?.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;clearTimeout(aboutCloseTimer);aboutCloseTimer=setTimeout(()=>{if(!keyboardNavigation||!dropdown.contains(document.activeElement))setAbout(false);},180);});
  menu?.addEventListener('pointerenter',()=>clearTimeout(aboutCloseTimer));
  menu?.addEventListener('click',e=>{if(e.target.closest('a'))setAbout(false);});
  nav.querySelectorAll('.desktop-menu > li').forEach(item=>{if(item!==dropdown)item.addEventListener('pointerenter',()=>setAbout(false));});
  nav.querySelector('.tm-nav-actions')?.addEventListener('pointerenter',()=>setAbout(false));
  dropdown?.addEventListener('focusout',e=>{if(!dropdown.contains(e.relatedTarget))setAbout(false);});
  dropdown?.addEventListener('keydown',e=>{const links=[...(menu?.querySelectorAll('a[href]')||[])];if(e.key==='Escape'){e.preventDefault();setAbout(false);about.focus({preventScroll:true});}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setAbout(true,'keyboard');const i=links.indexOf(document.activeElement),next=e.key==='ArrowDown'?(i+1)%links.length:(i<=0?links.length-1:i-1);links[next]?.focus();}});
  document.addEventListener('click',e=>{if(!dropdown?.contains(e.target))setAbout(false);if(!nav.contains(e.target))setMobile(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('is-mobile-open')){setMobile(false);toggle?.focus({preventScroll:true});}nav.querySelectorAll('.language-selector.open').forEach(s=>{s.classList.remove('open');s.querySelector('button')?.setAttribute('aria-expanded','false');});}});
  // Existing language handlers remain authoritative; supply a fallback on older pages.
  nav.querySelectorAll('.language-selector').forEach(selector=>{if(selector.dataset.bound)return;const button=selector.querySelector('.lang-toggle');button?.addEventListener('click',e=>{e.stopPropagation();const open=selector.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});document.addEventListener('click',e=>{if(!selector.contains(e.target)){selector.classList.remove('open');button?.setAttribute('aria-expanded','false');}});selector.dataset.bound='1';});
  function active(){const current=new URL(location.href),normalize=p=>p.replace(/index\.html$/,'');nav.querySelectorAll('.desktop-menu > li > a').forEach(a=>{const u=new URL(a.href),same=normalize(u.pathname)===normalize(current.pathname);let selected=same&&(!u.hash||u.hash===location.hash);if(a.id==='nav-inicio')selected=same&&!['#casos-exito','#contact-form'].includes(location.hash);if(a.id==='nav-servicios')selected=/\/servicios\//.test(current.pathname);a.classList.toggle('is-active',selected);if(selected)a.setAttribute('aria-current',u.hash&&location.hash?'location':'page');else a.removeAttribute('aria-current');});about?.classList.toggle('is-active',/\/(equipo|blog)\//.test(current.pathname));}
  const darkHero=!!document.querySelector('header .hero-main,header.tm-cinema');nav.classList.toggle('is-light-surface',!darkHero);
  const scrollPosition=()=>Math.max(0,window.scrollY,document.documentElement.scrollTop,document.body.scrollTop,document.querySelector('.content')?.scrollTop||0);
  let queued=false,previousY=scrollPosition(),direction=0,distance=0,keyboardNavigation=false;
  function reveal(){nav.classList.remove('is-scroll-hidden');}
  function inUse(){return nav.classList.contains('is-mobile-open')||dropdown?.classList.contains('is-open')||!!nav.querySelector('.language-selector.open')||(keyboardNavigation&&nav.contains(document.activeElement));}
  function updateScroll(){
   queued=false;const y=scrollPosition(),delta=y-previousY;previousY=y;nav.classList.toggle('is-scrolled',y>28);
   if(y<=100||inUse()){reveal();direction=0;distance=0;return;}
   if(Math.abs(delta)<.5)return;
   const next=delta>0?1:-1;if(next!==direction){direction=next;distance=0;}distance+=Math.abs(delta);
   if(direction===1&&distance>=28)nav.classList.add('is-scroll-hidden');
   else if(direction===-1&&distance>=10)reveal();
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(updateScroll);}}
  document.addEventListener('scroll',schedule,{capture:true,passive:true});window.addEventListener('scroll',schedule,{passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='Tab'||nav.contains(document.activeElement))keyboardNavigation=true;},true);
  document.addEventListener('pointerdown',()=>{keyboardNavigation=false;},true);nav.addEventListener('focusin',reveal);
  window.addEventListener('resize',()=>{if(innerWidth>1180)setMobile(false);else setAbout(false);previousY=scrollPosition();direction=0;distance=0;reveal();schedule();});window.addEventListener('hashchange',()=>{active();reveal();});
  new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});new MutationObserver(labels).observe(nav,{childList:true,subtree:true});labels();active();updateScroll();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
