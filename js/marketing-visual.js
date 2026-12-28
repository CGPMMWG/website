/* A single intro followed by an abstract, gently animated growth symbol. */
(()=>{
 const stage=document.querySelector('.hero-visual:has([data-service-wordmark])');
 if(!stage)return;
 const kind=stage.querySelector('[data-service-wordmark]').dataset.serviceWordmark;
 const variants={
  'digital-development':{name:'Digital Development',lines:['DIGITAL','DEVELOPMENT'],art:'<rect class="sv-draw" pathLength="1" x="89" y="107" width="222" height="182" rx="18"/><path class="sv-draw sv-delay-1" pathLength="1" d="M89 148h222"/><g class="sv-code"><path class="sv-draw sv-delay-2" pathLength="1" d="m156 184-31 31 31 31m88-62 31 31-31 31m-35-71-20 82"/></g><g fill="#6581fa" stroke="none"><circle cx="111" cy="128" r="4"/><circle cx="126" cy="128" r="4"/><circle cx="141" cy="128" r="4"/></g>'},
  'business-consulting-data':{name:'Business Consulting & Data',lines:['BUSINESS CONSULTING','& DATA'],art:'<rect class="sv-draw" pathLength="1" x="89" y="107" width="222" height="182" rx="18"/><path class="sv-draw sv-delay-1" pathLength="1" d="M89 150h222M115 128h38"/><path class="sv-draw sv-delay-2" pathLength="1" d="M126 253v-43m39 43v-64m39 64v-35"/><circle class="sv-draw sv-delay-2" pathLength="1" cx="263" cy="211" r="26"/><path class="sv-draw sv-delay-3" pathLength="1" d="M263 185v26h26"/>'},
  'ai-automation':{name:'AI & Automation',lines:['AI','& AUTOMATION'],art:'<rect class="sv-draw" pathLength="1" x="116" y="139" width="168" height="128" rx="34"/><path class="sv-draw sv-delay-1" pathLength="1" d="M200 106v33M94 181v43m212-43v43"/><circle class="sv-draw sv-delay-1" pathLength="1" cx="200" cy="95" r="9"/><g class="sv-eyes" fill="#526cff" stroke="none"><rect x="154" y="181" width="17" height="22" rx="8"/><rect x="229" y="181" width="17" height="22" rx="8"/></g><path class="sv-draw sv-delay-3" pathLength="1" d="M169 235h62"/>'}
 };
 const variant=variants[kind];
 stage.classList.add('mg-stage');
 stage.dataset.visualKind=kind;
 stage.innerHTML=`<div class="mg-intro" aria-hidden="true"><span>MARKETING</span><span>&amp; GROWTH</span></div><svg class="mg-art" viewBox="0 0 400 400" role="img" aria-label="Marketing &amp; Growth"><defs><linearGradient id="mg-ink" gradientUnits="userSpaceOnUse" x1="100" y1="280" x2="290" y2="90"><stop stop-color="#2258df"/><stop offset="1" stop-color="#8c6aff"/></linearGradient></defs><circle class="mg-orbit" cx="200" cy="200" r="153"/><circle class="mg-inner" cx="200" cy="200" r="117"/><g class="mg-symbol" fill="none" stroke="url(#mg-ink)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path class="mg-bar mg-b1" d="M115 270v-34"/><path class="mg-bar mg-b2" d="M171 270v-62"/><path class="mg-bar mg-b3" d="M227 270V178"/><path class="mg-bar mg-b4" d="M283 270V146"/><path class="mg-line" pathLength="1" d="m107 188 66-48 53 10 69-63m-43 0h43v43"/></g><g fill="#526cff"><circle class="mg-dot mg-d1" cx="47" cy="200" r="5"/><circle class="mg-dot mg-d2" cx="307" cy="91" r="4"/><circle class="mg-dot mg-d3" cx="264" cy="339" r="3"/></g><path class="mg-spark" d="M85 94v14m-7-7h14M321 279v10m-5-5h10" stroke="#8a71df" stroke-width="2" stroke-linecap="round"/></svg>`;
 if(variant){
  stage.querySelector('.mg-intro').innerHTML=variant.lines.map(line=>`<span>${line.replace('&','&amp;')}</span>`).join('');
  stage.querySelector('.mg-symbol').innerHTML=variant.art;
  stage.querySelector('.mg-symbol').setAttribute('stroke-width','8');
  stage.querySelector('.mg-art').setAttribute('aria-label',variant.name);
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){stage.classList.add('mg-ready');return;}
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){stage.classList.toggle('mg-running',entry.isIntersecting);if(entry.isIntersecting&&!stage.dataset.started){stage.dataset.started='1';stage.classList.add('mg-enter');setTimeout(()=>stage.classList.add('mg-ready'),2200);}}},{threshold:.25});observer.observe(stage);
 stage.addEventListener('pointerenter',()=>{if(!stage.classList.contains('mg-ready'))return;stage.classList.remove('mg-replay');void stage.offsetWidth;stage.classList.add('mg-replay');});
})();
