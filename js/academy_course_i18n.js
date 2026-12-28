/* Course pages share the same ES/EN catalogue as the Academy landing page. */
(function(){
 const base=new URL('../',document.currentScript.src).href;
 function apply(){
  const api=window.TMAcademyCatalog;if(!api)return;
  const file=location.pathname.split('/').pop(),lang=document.documentElement.lang==='en'?'en':'es';
  const main=document.querySelector('.course-shell');if(!main)return;
  if(main.dataset.courseLanguage!==lang){
   const course=api.courses.find(c=>c.file===file);
   main.innerHTML=file===api.masterFile?api.masterclass(lang,base):course?api.coursePage(course,lang,base):main.innerHTML;
   main.dataset.courseLanguage=lang;
  }
  window.dispatchEvent(new CustomEvent('academyCourseLanguageChanged',{detail:{lang}}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
 new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
