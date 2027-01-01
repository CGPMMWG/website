/* Keep layout stable while the caret follows the actual visible characters. */
(()=>{
 const heading=document.querySelector('.ai-hero .ai-question'),wrapper=heading?.querySelector(':scope > span'),caret=heading?.querySelector(':scope > i');
 if(!wrapper||!caret)return;
 const full=wrapper.textContent,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 heading.setAttribute('aria-label',full);wrapper.setAttribute('aria-hidden','true');
 const space=document.createElement('span');space.className='ai-type-space';space.textContent=full;
 const visible=document.createElement('span');visible.className='ai-typed-string';
 const text=document.createTextNode(reduce?full:'');visible.append(text,caret);wrapper.replaceChildren(space,visible);caret.hidden=!reduce;
 function positionCaret(){
  const range=document.createRange();range.selectNodeContents(text);
  const last=[...range.getClientRects()].at(-1),box=visible.getBoundingClientRect(),size=parseFloat(getComputedStyle(visible).fontSize);
  caret.style.left=(last?last.right-box.left:0)+'px';caret.style.top=(last?last.top-box.top+size*.06:0)+'px';
 }
 window.addEventListener('resize',positionCaret,{passive:true});document.fonts.ready.then(positionCaret);
 if(reduce)return;
 let started=false;
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 async function start(){
  if(started)return;started=true;observer.disconnect();await document.fonts.ready;
  const loader=document.getElementById('preloader');
  while(loader&&getComputedStyle(loader).display!=='none'&&getComputedStyle(loader).visibility!=='hidden'&&Number(getComputedStyle(loader).opacity)>.01)await wait(100);
  await wait(1200);caret.hidden=false;heading.classList.add('ai-is-typing');
  const letters=Array.from(full);
  for(let i=1;i<=letters.length;i++){
   while(document.hidden)await wait(100);
   text.textContent=letters.slice(0,i).join('');positionCaret();await wait(1000/letters.length);
  }
  heading.classList.remove('ai-is-typing');heading.classList.add('ai-typing-complete');
 }
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))start();},{threshold:.5});observer.observe(heading);
})();
