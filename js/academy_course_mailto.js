/* Information requests for upcoming courses; never changes masterclass booking buttons. */
(function(){
 function apply(){
  const api=window.TMAcademyCatalog;if(!api)return;
  const course=api.courses.find(c=>c.file===location.pathname.split('/').pop());if(!course)return;
  const lang=document.documentElement.lang==='en'?'en':'es',name=course[lang].title;
  const subject=(lang==='en'?'Information about the course: ':'Consulta sobre el curso: ')+name+' | TrendMakers Academy';
  const body=lang==='en'?`Hi TrendMakers Academy,\n\nI would like information about the upcoming course “${name}”, its launch and availability.\n\nName:\nCompany:\nComments:`:`Hola TrendMakers Academy,\n\nQuiero recibir información sobre el próximo curso “${name}”, su lanzamiento y disponibilidad.\n\nNombre:\nEmpresa:\nComentarios:`;
  document.querySelectorAll('[data-course-enquiry]').forEach(link=>link.href='mailto:info@trendmakers.agency?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body));
 }
 document.addEventListener('DOMContentLoaded',apply);
 window.addEventListener('academyCourseLanguageChanged',apply);
})();
