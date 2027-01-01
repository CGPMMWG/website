/* Homepage presentation adapter. The existing analytics/Formspree transport owns POST. */
(()=>{
 const section=document.querySelector('[data-home-contact]');if(!section)return;
 const form=section.querySelector('[data-home-contact-form]'),card=section.querySelector('.hc-card'),formView=section.querySelector('.hc-form-view'),success=section.querySelector('.hc-success'),button=form.querySelector('[type=submit]'),summary=form.querySelector('[data-hc-services-summary]'),errorPanel=form.querySelector('.hc-error-panel'),spinner=button.querySelector('.hc-spinner'),submitLabel=button.querySelector('[data-hc-submit-label]');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),fields=[form.elements.name,form.elements.email,form.elements.project];let lang='es',c,firstName='',switchTimer=0;
 form.noValidate=true;summary.disabled=false;
 function services(){summary.value=[...form.querySelectorAll('[data-hc-service]:checked')].map(input=>input.dataset.hcService==='other'?c.other:input.value).join(' · ');}
 function validation(input){if(!input.value.trim())return input.name==='name'?c.requiredName:input.name==='email'?c.requiredEmail:c.requiredMessage;if(input.type==='email'&&input.validity.typeMismatch)return c.invalidEmail;return '';}
 function showFieldError(input,message){const node=form.querySelector('#hc-error-'+input.id);if(!node)return;node.textContent=message;node.hidden=!message;if(message)input.setAttribute('aria-invalid','true');else input.removeAttribute('aria-invalid');}
 function localize(){lang=document.documentElement.lang==='en'?'en':'es';c=TMHomeContact.copy[lang];section.querySelectorAll('[data-hc-text]').forEach(n=>n.textContent=c[n.dataset.hcText]);section.querySelectorAll('[data-hc-title]').forEach(n=>n.textContent=c.title[+n.dataset.hcTitle]);section.querySelectorAll('[data-hc-placeholder]').forEach(n=>n.placeholder=c[n.dataset.hcPlaceholder]);submitLabel.textContent=card.dataset.hcState==='pending'?c.sending:c.send;if(card.dataset.hcState==='success')section.querySelector('#hc-success-title').textContent=firstName?c.thanks.replace('{name}',firstName):c.thanksGeneric;fields.forEach(input=>{if(input.getAttribute('aria-invalid')==='true')showFieldError(input,validation(input));});services();}
 function changeView(toSuccess){clearTimeout(switchTimer);const height=card.getBoundingClientRect().height,style=getComputedStyle(card);card.style.setProperty('--hc-confirm-height',Math.max(380,height-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom))+'px');card.classList.add('hc-changing');switchTimer=setTimeout(()=>{formView.hidden=toSuccess;success.hidden=!toSuccess;card.classList.remove('hc-changing');if(toSuccess)success.focus({preventScroll:true});else{card.style.removeProperty('--hc-confirm-height');form.elements.name.focus({preventScroll:true});}},reduced.matches?0:200);}
 form.addEventListener('submit',event=>{
  if(card.dataset.hcState==='pending'){event.preventDefault();return;}
  fields.forEach(input=>showFieldError(input,validation(input)));const invalid=fields.find(input=>validation(input));
  if(invalid){event.preventDefault();invalid.focus();return;}
  services();
 },true);
 fields.forEach(input=>{input.addEventListener('blur',()=>showFieldError(input,validation(input)));input.addEventListener('input',()=>{if(input.getAttribute('aria-invalid')==='true')showFieldError(input,validation(input));});});
 form.addEventListener('change',services);
 form.addEventListener('tm-form-state',event=>{
  const state=event.detail.state;if(state!=='settled')card.dataset.hcState=state;
  if(state==='pending'){firstName=form.elements.name.value.trim().split(/\s+/)[0].slice(0,80);spinner.hidden=false;submitLabel.textContent=c.sending;errorPanel.hidden=true;}
  if(state==='success'){spinner.hidden=true;submitLabel.textContent=c.send;section.querySelector('#hc-success-title').textContent=firstName?c.thanks.replace('{name}',firstName):c.thanksGeneric;changeView(true);}
  if(state==='error'){spinner.hidden=true;submitLabel.textContent=c.send;errorPanel.hidden=false;}
  if(state==='settled'){spinner.hidden=true;submitLabel.textContent=c.send;}
 });
 section.querySelector('[data-hc-retry]').addEventListener('click',()=>{if(card.dataset.hcState!=='pending')form.requestSubmit(button);});
 section.querySelector('[data-hc-again]').addEventListener('click',()=>{form.reset();firstName='';card.dataset.hcState='idle';errorPanel.hidden=true;fields.forEach(input=>showFieldError(input,''));const status=form.querySelector('.tm-form-status');if(status)status.textContent='';services();changeView(false);});
 section.querySelector('[data-hc-top]').addEventListener('click',event=>{event.preventDefault();const hero=document.querySelector('#tm-cinema-hero')||document.body;hero.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});hero.querySelector('a,button')?.focus({preventScroll:true});});
 localize();new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 if(!reduced.matches)section.classList.add('hc-motion-ready');
 function updateVisibility(){const visible=!document.hidden&&(!window.TMScrollMotion||TMScrollMotion.ready())&&section.getBoundingClientRect().top<innerHeight*.9&&section.getBoundingClientRect().bottom>0;section.classList.toggle('hc-paused',!visible);document.body.classList.toggle('hc-contact-active',visible);if(visible)section.classList.add('hc-arrived');const r=form.getBoundingClientRect();if(visible&&r.top<innerHeight*.9&&r.bottom>0&&form.dataset.tmReveal!=='pending')section.classList.add('hc-fields-arrived');}
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(updateVisibility,{threshold:[0,.05,.15]});observer.observe(section);observer.observe(form);}else section.classList.add('hc-arrived','hc-fields-arrived');
 form.addEventListener('tm:reveal',updateVisibility);form.addEventListener('focusin',()=>section.classList.add('hc-fields-arrived'));
 document.addEventListener('visibilitychange',updateVisibility);document.addEventListener('tm-motion-ready',updateVisibility);updateVisibility();
 card.addEventListener('pointermove',event=>{if(reduced.matches||event.pointerType==='touch')return;const r=card.getBoundingClientRect();card.style.setProperty('--hc-light-x',`${(event.clientX-r.left)/r.width*100}%`);card.style.setProperty('--hc-light-y',`${(event.clientY-r.top)/r.height*100}%`);});
 section.addEventListener('pointermove',event=>{if(reduced.matches||event.pointerType==='touch')return;const r=section.getBoundingClientRect();section.style.setProperty('--hc-world-x',`${((event.clientX-r.left)/r.width-.5)*8}px`);section.style.setProperty('--hc-world-y',`${((event.clientY-r.top)/r.height-.5)*5}px`);});
 section.addEventListener('pointerleave',()=>{section.style.removeProperty('--hc-world-x');section.style.removeProperty('--hc-world-y');});
})();
