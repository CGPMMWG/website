/* Accessible booking modal. Never reuses the unrelated 30-minute appointment. */
(function(){
 let dialog,opener,pointerStartedOutside=false;
 function outside(event){
  const rect=dialog.getBoundingClientRect();
  return event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom;
 }
 function validEvent(config){
  if(!config||config.durationMinutes!==90||config.eventConfirmed!==true||!config.calendlyUrl)return null;
  try{
   const url=new URL(config.calendlyUrl);
   if(url.protocol!=='https:'||!(url.hostname==='calendly.com'||url.hostname.endsWith('.calendly.com'))||/^\/$/.test(url.pathname))return null;
   return url;
  }catch(_){return null;}
 }
 function open(button){
  const api=window.TMAcademyCatalog;if(!api)return;
  const lang=document.documentElement.lang==='en'?'en':'es',t=api.copy[lang],event=validEvent(window.TMAcademyBooking);
  opener=button;
  if(!dialog){
   dialog=document.createElement('dialog');dialog.className='mc-booking-dialog';dialog.setAttribute('aria-labelledby','mc-booking-title');document.body.appendChild(dialog);
   dialog.addEventListener('close',()=>{pointerStartedOutside=false;dialog.querySelector('iframe')?.remove();opener?.focus({preventScroll:true});});
   dialog.addEventListener('pointerdown',e=>{pointerStartedOutside=e.target===dialog&&outside(e);});
   dialog.addEventListener('pointercancel',()=>{pointerStartedOutside=false;});
   dialog.addEventListener('click',e=>{
    const close=pointerStartedOutside&&e.target===dialog&&outside(e);
    pointerStartedOutside=false;
    if(close)dialog.close();
   });
  }
  if(dialog.open)return;
  dialog.classList.toggle('mc-booking-pending',!event);
  dialog.innerHTML=`<div class="mc-dialog-header"><h2 id="mc-booking-title">${event?t.calendarTitle:t.pendingTitle}</h2><button type="button" class="mc-dialog-close" aria-label="${t.close}">×</button></div><div class="mc-dialog-body"></div>`;
  dialog.querySelector('.mc-dialog-close').addEventListener('click',()=>dialog.close());
  const body=dialog.querySelector('.mc-dialog-body');
  if(event){
   event.searchParams.set('embed_type','Inline');event.searchParams.set('hide_gdpr_banner','0');
   if(location.protocol!=='file:')event.searchParams.set('embed_domain',location.hostname);
   const frame=document.createElement('iframe');frame.src=event.href;frame.title=t.calendarTitle;frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow='fullscreen';body.appendChild(frame);
  }else{
   const subject=lang==='en'?'Availability for the free 90-minute CEO masterclass':'Disponibilidad para la Masterclass gratuita de 90 minutos para CEOs';
   body.innerHTML=`<p>${t.pendingText}</p><a class="mc-primary" href="mailto:info@trendmakers.agency?subject=${encodeURIComponent(subject)}">${t.pendingCta} <span aria-hidden="true">→</span></a>`;
  }
  dialog.showModal();dialog.querySelector('.mc-dialog-close').focus({preventScroll:true});
 }
 document.addEventListener('click',e=>{const button=e.target.closest('[data-masterclass-booking]');if(!button)return;e.preventDefault();open(button);});
 function animateBanner(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('mc-is-visible');observer.unobserve(entry.target);}}),{threshold:.2});
  document.querySelectorAll('.mc-banner').forEach(el=>observer.observe(el));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',animateBanner);else animateBanner();
 window.TMAcademyBookingUI={validEvent,open};
})();
