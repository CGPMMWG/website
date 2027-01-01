// Initialize touch service-card behavior (idempotent)
const serviceAssetBase = new URL('../', document.currentScript.src);
function serviceAssetURL(name) {
  const asset = new URL(name.replace(/^\//, ''), serviceAssetBase);
  return asset.protocol === 'file:' ? asset.href : asset.pathname;
}

function initMobileServiceCards(){
  try {
    const cards = Array.from(document.querySelectorAll('#servicios .service-card'));
    if (!cards.length) return;

    const isTouch = () => (('ontouchstart' in window) || navigator.maxTouchPoints > 0 || window.matchMedia('(hover: none)').matches);
    const clearArmed = (except) => {
      cards.forEach((card) => {
        if (card === except) return;
        card.classList.remove('armed');
        delete card.dataset.armed;
      });
    };

    cards.forEach((card) => {
      if (card.dataset.tapBound === '1') return;

      card.addEventListener('click', () => {
        clearArmed();
        // Sin preventDefault: cualquier toque (desktop o móvil) sigue el enlace inmediatamente
      }, { passive: true });

      card.dataset.tapBound = '1';
    });

    if (!document.body.dataset.cardDeselectBound) {
      document.addEventListener('click', (evt) => {
        if (evt.target.closest && evt.target.closest('#servicios .service-card')) return;
        document.querySelectorAll('#servicios .service-card.armed').forEach((card) => {
          card.classList.remove('armed');
          delete card.dataset.armed;
        });
      });
      document.body.dataset.cardDeselectBound = '1';
    }
  } catch (e) { /* noop */ }
}

// Snapshot store for restoring original ES content
if (!window.__i18nOrig) window.__i18nOrig = { snapTaken: false, elems: {}, serviceDetailsHTML: '', teamDetailsHTML: '', detailGridHTML: '' };
const __orig = window.__i18nOrig;

function takeI18nSnapshot(){
  if (__orig.snapTaken) return;
  try {
    const ids = [
      'nav-inicio','nav-acerca','nav-servicios','nav-contacto','nav-equipo','nav-equipo-mobile','nav-nosotros','nav-nosotros-mobile','nav-academy','nav-academy-mobile','nav-casos-exito','nav-problema',
      'intro-title','intro-text','about-title','about-text','about-team-button','services-title','services-text','services-portfolio-cta','team-eyebrow','team-title','team-subtitle','team-support-text','team-cta-text',
      'hero-contact-cta','hero-cases-cta','hero-kicker','hero-academy-link','hero-partners-label','hero-scroll-label','hero-stage-diagnostic','hero-stage-prioritization','hero-stage-implementation','hero-stage-optimization','hero-metric-industries','hero-metric-result','hero-metric-data','hero-metric-automation',
      'blog-view-all-text',
      'contact-title','contact-microcopy','schedule-call','show-popup','popup-title','label-email','label-problema','submit-button',
      'footer-text','about-us-text','label-name','label-company','label-project','submit-contact-form','contact-soon',
      'closing-cta-title',
      'success-intro','success-title','success-case1','success-case2','success-case3',
      'detail-hero-title','detail-hero-text','detail-back-link','detail-back-button',
      'blog-kicker','blog-title','blog-subtitle','blog-meta','blog-eyebrow','blog-article-title','blog-excerpt','blog-cta',
      'blog-stat1','blog-stat2','blog-stat3','blog-stat4','blog-stat5','blog-stat6','blog-stat7','blog-stat8','blog-stat9'
    ];
    ['about-method-kicker','about-subtitle','why0-step','why0-title','why0-text','why0-time','why1-step','why1-title','why1-text','why1-time','why2-step','why2-title','why2-text','why2-time','why3-step','why3-title','why3-text','why3-time'].forEach(function(id){
      ids.push(id);
    });

    ids.forEach(id=>{ const el=document.getElementById(id); if(el&&!el.closest('[data-home-contact]')) __orig.elems[id]=el.innerHTML; });

    const svc = document.querySelector('.service-details');
    if (svc) __orig.serviceDetailsHTML = svc.innerHTML;

    const team = document.querySelector('.team-details');
    if (team) __orig.teamDetailsHTML = team.innerHTML;

    const detailGrid = document.querySelector('.detail-grid');
    if (detailGrid) __orig.detailGridHTML = detailGrid.innerHTML;

    __orig.snapTaken = true;
  } catch(e) { /* noop */ }
}

const translations = {
  es: {
    title: "<span class=\"hero-title-line\">Tu empresa creció.</span><span class=\"hero-title-line hero-title-accent\">Tus procesos también deberían hacerlo.</span>",
    heroDescription: "Analizamos tu negocio, identificamos oportunidades de mejora y desarrollamos soluciones que impulsan su crecimiento.",
    heroContactCta: "Solicitar diagn&oacute;stico gratuito",
    heroCasesCta: "Ver casos de &eacute;xito",
    heroKicker: "<span></span> Your Growth Partner",
    heroAcademyLink: "Conoc&eacute; nuestra academia <span aria-hidden=\"true\">-&gt;</span>",
    heroPartnersLabel: "Partners",
    heroScrollLabel: "Desliz&aacute;",
    heroStageDiagnostic: "Diagn&oacute;stico",
    heroStagePrioritization: "Priorizaci&oacute;n",
    heroStageImplementation: "Implementaci&oacute;n",
    heroStageOptimization: "Optimizaci&oacute;n",
    heroMetricIndustries: "An&aacute;lisis inicial del negocio y sus oportunidades",
    heroMetricResult: "Definici&oacute;n de objetivos y l&iacute;neas de acci&oacute;n",
    heroMetricData: "Ejecuci&oacute;n progresiva de iniciativas estrat&eacute;gicas",
    heroMetricAutomation: "Medici&oacute;n, aprendizaje y mejora continua",
    navInicio: "Inicio",
    navAcerca: "Nosotros",
    navServicios: "Servicios",
    navContacto: "Contacto",
    navEquipo: "Equipo",
    navNosotros: "Nosotros",
    navAcademy: "Academia",
    navcasosexito: "Casos de &eacute;xito",
    blogNav: "Blog",
    introTitle: "Consultoría de negocios, marketing y tecnología",
    introTagline: "Más ingresos, menos costos y equipos más productivos.",
    introText: "Analizamos los problemas de tu negocio y conectamos estrategia, marketing y tecnología para mejorar ventas, procesos y rentabilidad.",
    aboutTitle: "C&oacute;mo trabajamos",
    aboutMethodKicker: "Nuestra metodolog&iacute;a",
    aboutSubtitle: "No arrancamos a ejecutar sin entender primero. Cada proyecto empieza por un diagn&oacute;stico real, sin supuestos ni plantillas gen&eacute;ricas.",
    aboutTeamButton: "Conoc&eacute; a nuestro equipo",
    aboutText: "Trabajamos con sistemas, datos y disciplina en la ejecuci&oacute;n.",
    why0Step: "Paso 00",
    why0Title: "Diagn&oacute;stico",
    why0Text: "Analizamos ingresos, costos, procesos y oportunidades comerciales para identificar dónde se frena el crecimiento.",
    why0Time: "Semana 1",
    why1Step: "Paso 01",
    why1Title: "Estrategia y Visi&oacute;n",
    why1Text: "Definimos objetivos claros, KPIs medibles y una hoja de ruta alineada con tu modelo de negocio. Nada se ejecuta sin una direcci&oacute;n validada.",
    why1Time: "Semanas 2-3",
    why2Step: "Paso 02",
    why2Title: "Ejecuci&oacute;n y Tecnolog&iacute;a",
    why2Text: "Implementamos las mejoras priorizadas: campañas, software, integraciones, análisis de datos y automatización, según el problema de negocio.",
    why2Time: "Mes 1-3",
    why3Step: "Paso 03",
    why3Title: "Crecimiento y Optimizaci&oacute;n",
    why3Text: "Medimos resultados y ajustamos las acciones para mejorar ingresos, eficiencia operativa y rentabilidad con datos reales.",
    why3Time: "Mes 3 en adelante",
    servicesTitle: "Nuestras <span class=\"solutions-heading-accent\">soluciones</span>",
    servicesPortfolio: "Ver portfolio completo <span aria-hidden=\"true\">↗</span>",
    successtitle: "Experiencia aplicada en negocios reales",
    successIntro: "Estrategia y ejecución aplicadas a cada negocio.",
    successCardHint: "Explorar caso &#8594;",
    successDescProntoled: "Estrategia digital, performance y crecimiento comercial.",
    successDescLetratec: "Redise&ntilde;o web, posicionamiento y optimizaci&oacute;n digital.",
    successDescVcg: "Branding, presencia digital y activaci&oacute;n online.",
    successTestimonialEyebrow: "La experiencia del cliente",
    successTestimonialNote: "Caso seleccionado",
    successTestimonialProntoled: "Una base de clientes inactiva se transform&oacute; en un canal comercial que volvi&oacute; a generar oportunidades y ventas reales.",
    successTestimonialLetratec: "La nueva web dej&oacute; de ser una simple vidriera: hoy comunica mejor, genera consultas claras y sostiene una base real para crecer.",
    successTestimonialVcg: "El proceso orden&oacute; nuestro mensaje y consolid&oacute; una identidad profesional que transmite confianza desde el primer contacto.",
    successCtaButton: "Ver todos los casos",
    successCase1: "ProntoLED: Segmentamos la base de clientes, diseñamos campañas de email y configuramos flujos de reactivación y seguimiento. Las comunicaciones acompañaron el recorrido comercial y la relación con los clientes.",
    successCase2: "Letratec: Estructuramos los contenidos y el SEO técnico, desarrollamos el sitio web y organizamos el recorrido de consulta. El trabajo conectó la presentación de la oferta con la captación y el seguimiento comercial.",
    successCase3: "GOPE Consulting: Definimos la identidad visual y los mensajes de la consultora. Diseñamos y desarrollamos un sitio web que presenta sus servicios, comunica su especialización y facilita el contacto comercial.",
    servicesText: "Combinamos las especialidades que tu proyecto necesita, desde el diagnóstico hasta la implementación.",
    closingCtaTitle: "<span>No trabajamos con intuici&oacute;n.</span><span>Trabajamos con sistemas.</span>",
    blogKicker: "Marketing &middot; Datos &middot; automatizaci&oacute;n",
    blogTitle: "Artículos destacados",
    blogSubtitle: "Las últimas ideas y herramientas para mejorar tu negocio con marketing, datos y tecnología.",
    blogMeta: "Por TrendMakers · Digital Development · Diciembre 2026",
    blogEyebrow: "Art&iacute;culo destacado",
    blogArticleTitle: "¿Tu web es una vidriera o un vendedor?",
    blogExcerpt: "Detectá dónde se pierden consultas en tu web y qué mejorar. Incluye ejemplos concretos y una prueba interactiva para revisar tu sitio.",
    blogCta: "Leer artículo",
    blogViewAll: "Ver todos los art&iacute;culos",
    blogStat1: "De los usuarios juzga la credibilidad por el dise&ntilde;o visual",
    blogStat2: "De ingresos al mantener identidad consistente",
    blogStat3: "De interacci&oacute;n al publicar sin objetivo",
    blogStat4: "M&aacute;s leads con un calendario estrat&eacute;gico",
    blogStat5: "No vuelve a un sitio con mala experiencia",
    blogStat6: "Conversiones con CTA claro",
    blogStat7: "Crecimiento con inversi&oacute;n constante en anuncios",
    blogStat8: "Del presupuesto se desperdicia por mala segmentaci&oacute;n",
    blogStat9: "Mejor retenci&oacute;n con contenidos personalizados",
    teamEyebrow: "Modelo operativo",
    teamTitle: "Talento multidisciplinario. Ejecuci&oacute;n integrada.",
    teamSubtitle: "Un equipo especializado que integra estrategia, datos, creatividad y tecnolog&iacute;a para escalar negocios con estructura y precisi&oacute;n.",
    teamSupportText: "Trabajamos como una extensi&oacute;n de tu negocio: diagnosticamos oportunidades, priorizamos acciones y ejecutamos con foco en indicadores comerciales reales.",
    teamCtaText: "Conoc&eacute; c&oacute;mo trabaja nuestro equipo",
    teamPageButton: "Conoce nuestro equipo",
    contactKicker: "DIAGN&Oacute;STICO GRATUITO",
    contactTitle: "Inici&aacute; tu proceso de crecimiento",
    contactMicrocopy: "Complet&aacute; el formulario y en menos de 48hs te enviamos un diagn&oacute;stico inicial.",
    contactBenefit1: "Sin compromiso",
    contactBenefit2: "Respuesta en 48hs",
    contactBenefit3: "Comunicaci&oacute;n confidencial",
    contactAssurance1: "Sin compromiso",
    contactAssurance2: "100% confidencial",
    contactAssurance3: "Diagn&oacute;stico sin costo",
    scheduleCall: "Agenda una Llamada",
    problemaButton: "Solicitar diagn&oacute;stico",
    popupTitle: "Solicitar diagn&oacute;stico",
    labelEmail: "Email de contacto",
    labelProblema: "Proyecto:",
    submitButton: "Enviar",
    footerText: "&copy; 2026 TrendMakers. Todos los derechos reservados.",

    teamDetails: `
      <div class="team-card animate__animated">
        <h3>Estrategia &amp; Crecimiento</h3>
        <p>Consultores en marketing y performance que dise&ntilde;an roadmaps claros y objetivos de negocio medibles. Ordenamos prioridades para que cada acci&oacute;n tenga impacto comercial.</p>
      </div>
      <div class="team-card animate__animated">
        <h3>Dise&ntilde;o Digital &amp; Desarrollo Web</h3>
        <p>Dise&ntilde;adores UX/UI, visuales, multimedia y desarrolladores web enfocados en conversi&oacute;n, usabilidad, rendimiento y consistencia de marca. Creamos activos digitales pensados para escalar.</p>
      </div>
      <div class="team-card animate__animated">
        <h3>Datos &amp; Business Intelligence</h3>
        <p>Analistas de datos y especialistas en BI que transforman m&eacute;tricas en informaci&oacute;n accionable para la toma de decisiones. Convertimos performance, clientes y canales en aprendizaje continuo.</p>
      </div>
      <div class="team-card animate__animated">
        <h3>Activaci&oacute;n &amp; Performance</h3>
        <p>Especialistas en campa&ntilde;as digitales, SEO y contenidos orientados a resultados sostenibles y escalables. Probamos, medimos y optimizamos para mejorar volumen, eficiencia y calidad de leads.</p>
      </div>
    `,

    aboutUsText: "Somos una consultora de negocios, marketing y tecnología. Ayudamos a empresas a identificar qué limita su crecimiento, priorizar inversiones y ejecutar mejoras en ventas, procesos y productividad. Integramos estrategia, creatividad, desarrollo, datos e IA con foco en rentabilidad.",

    serviceDetails: `
<a class="service-card animate__animated" href="/servicios/marketing-automation.html" data-service-id="marketing-automation" data-hover-label="Explorar división"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/marketing-growth-wordmark.png')}" alt="Marketing &amp; Growth"></span><h3>Marketing &amp; Growth</h3><p>Atraé clientes y convertí oportunidades en ingresos con una marca clara, campañas y seguimiento comercial.</p></a>
<a class="service-card animate__animated" href="/servicios/web-ecommerce.html" data-service-id="web-ecommerce" data-hover-label="Explorar división"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/digital-development-wordmark.png')}" alt="Digital Development"></span><h3>Digital Development</h3><p>Resolvé tareas manuales y sistemas desconectados con software, aplicaciones, sitios web e integraciones.</p></a>
<a class="service-card animate__animated" href="/servicios/data-analytics.html" data-service-id="consulting-data-strategy" data-hover-label="Explorar división"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/business-consulting-data-wordmark.png')}" alt="Business Consulting &amp; Data"></span><h3>Business Consulting &amp; Data</h3><p>Impulsá tu negocio con una mirada integral: estrategia, mejora de procesos, gestión y decisiones basadas en datos.</p></a>
<a class="service-card animate__animated" href="/servicios/ia-hub.html" data-service-id="ai-innovation" data-hover-label="Explorar división"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/ai-automation-wordmark.png')}" alt="AI &amp; Automation"></span><h3>AI &amp; Automation</h3><p>Reducí trabajo repetitivo y mejorá la productividad con agentes de IA, asistentes y automatización de procesos.</p></a>
    `,

    contactFormTitle: "Inici&aacute; tu proceso de crecimiento",
    labelName: "Tu nombre",
    labelCompany: "Empresa o marca",
    labelProject: "&iquest;En qu&eacute; podemos ayudarte?",
    submitContactForm: "Empezar el proceso",

    // ✅ FIX: coma faltante acá
    contactSoon: "Si tu negocio ya factura y necesit&aacute;s escalar con orden, datos y tecnolog&iacute;a, este es el pr&oacute;ximo paso.",

    detailBackButton: "&#8592; Volver",
    detailHeroTitle: "Nuestros servicios en detalle",
    detailHeroText: "Explor&aacute; cada soluci&oacute;n que usamos para acelerar resultados. Esta p&aacute;gina se abre desde las cards para que te enfoques en la oferta que m&aacute;s te interesa.",
    detailBackLink: "Volver a las cards",
    detailBackButton: "&#8592; Volver"
  },

  en: {
    title: "<span class=\"hero-title-line\">Your company has grown.</span><span class=\"hero-title-line hero-title-accent\">Your processes should grow with it.</span>",
    heroDescription: "We analyze your business, identify opportunities for improvement and develop solutions that drive its growth.",
    heroContactCta: "Request a free diagnosis",
    heroCasesCta: "View success stories",
    heroKicker: "<span></span> Your Growth Partner",
    heroAcademyLink: "Explore our academy <span aria-hidden=\"true\">-&gt;</span>",
    heroPartnersLabel: "Partners",
    heroScrollLabel: "Scroll",
    heroStageDiagnostic: "Diagnosis",
    heroStagePrioritization: "Prioritization",
    heroStageImplementation: "Implementation",
    heroStageOptimization: "Optimization",
    heroMetricIndustries: "Initial analysis of the business and its opportunities",
    heroMetricResult: "Definition of objectives and lines of action",
    heroMetricData: "Progressive execution of strategic initiatives",
    heroMetricAutomation: "Measurement, learning and continuous improvement",
    navInicio: "Home",
    navAcerca: "About us",
    navServicios: "Services",
    navContacto: "Contact",
    navEquipo: "Team",
    navNosotros: "About us",
    navAcademy: "Academy",
    navcasosexito: "Success Stories",
    blogNav: "Blog",
    introTitle: "Business, Marketing &amp; Technology Consulting",
    introTagline: "More revenue, lower costs and more productive teams.",
    introText: "We analyze your business challenges and connect strategy, marketing and technology to improve sales, processes and profitability.",
    aboutTitle: "How we work",
    aboutMethodKicker: "Our methodology",
    aboutSubtitle: "We do not start executing before understanding first. Every project begins with a real diagnosis, without assumptions or generic templates.",
    aboutTeamButton: "Meet our team",
    aboutText: "We work with systems, data and execution discipline.",
    why0Step: "Step 00",
    why0Title: "Diagnosis",
    why0Text: "We analyze revenue, costs, processes and sales opportunities to identify what limits growth.",
    why0Time: "Week 1",
    why1Step: "Step 01",
    why1Title: "Strategy &amp; Vision",
    why1Text: "We define clear goals, measurable KPIs and a roadmap aligned with your business model. Nothing is executed without validated direction.",
    why1Time: "Weeks 2-3",
    why2Step: "Step 02",
    why2Title: "Execution &amp; Technology",
    why2Text: "We implement prioritized improvements: campaigns, software, integrations, data analysis and automation, according to the business challenge.",
    why2Time: "Months 1-3",
    why3Step: "Step 03",
    why3Title: "Growth &amp; Optimization",
    why3Text: "We measure results and adjust actions to improve revenue, operational efficiency and profitability using real data.",
    why3Time: "Month 3 onward",
    servicesTitle: "Our <span class=\"solutions-heading-accent\">solutions</span>",
    servicesPortfolio: "View full portfolio <span aria-hidden=\"true\">↗</span>",
    successtitle: "Experience applied to real businesses",
    successIntro: "Strategy and execution applied to each business.",
    successCardHint: "Explore case &#8594;",
    successDescProntoled: "Digital strategy, performance marketing and commercial growth.",
    successDescLetratec: "Website redesign, positioning and digital optimization.",
    successDescVcg: "Branding, digital presence and online activation.",
    successTestimonialEyebrow: "The client experience",
    successTestimonialNote: "Selected case",
    successTestimonialProntoled: "An inactive customer base became a commercial channel that started generating opportunities and real sales again.",
    successTestimonialLetratec: "The new website is no longer just a showcase: it communicates more clearly, generates qualified inquiries, and provides a solid foundation for growth.",
    successTestimonialVcg: "The process clarified our message and established a professional identity that builds trust from the very first interaction.",
    successCtaButton: "View all cases",
    successCase1: "ProntoLED: We segmented the customer database, designed email campaigns and configured reactivation and follow-up workflows. Communications supported the sales journey and customer relationships.",
    successCase2: "Letratec: We structured content and technical SEO, developed the website and organized the inquiry journey. The work connected the presentation of the offering with lead capture and sales follow-up.",
    successCase3: "GOPE Consulting: We defined the consultancy’s visual identity and messaging. We designed and developed a website that presents its services, communicates its specialization and makes business contact easier.",
    servicesText: "We combine the specialties your project needs, from diagnosis to implementation.",
    closingCtaTitle: "<span>We don't work on intuition.</span><span>We work with systems.</span>",
    blogKicker: "Marketing &middot; Data &middot; Automation",
    blogTitle: "Featured articles",
    blogSubtitle: "The latest ideas and practical tools to improve your business with marketing, data and technology.",
    blogMeta: "By TrendMakers · Digital Development · December 2026",
    blogEyebrow: "Featured article",
    blogArticleTitle: "Is your website a storefront or a salesperson?",
    blogExcerpt: "Find where your website loses inquiries and what to improve. Includes practical examples and an interactive website review.",
    blogCta: "Read article (Spanish)",
    blogViewAll: "View all articles",
    blogStat1: "Of users judge credibility by visual design",
    blogStat2: "Revenue uplift from a consistent identity",
    blogStat3: "Drop in engagement when posting without a goal",
    blogStat4: "More leads with a strategic content calendar",
    blogStat5: "Do not return to a site after a bad experience",
    blogStat6: "Conversion lift with a clear CTA",
    blogStat7: "Growth with consistent ad investment",
    blogStat8: "Of the budget is wasted by poor targeting",
    blogStat9: "Better retention with personalized content",
    teamEyebrow: "Operating model",
    teamTitle: "Multidisciplinary talent. Integrated execution.",
    teamSubtitle: "A specialized team that brings together strategy, data, creativity and technology to scale businesses with structure and precision.",
    teamSupportText: "We work as an extension of your business: diagnosing opportunities, prioritizing actions and executing with a focus on real commercial indicators.",
    teamCtaText: "See how our team works",
    teamPageButton: "Meet the team",
    contactKicker: "FREE DIAGNOSTIC",
    contactTitle: "Start your growth process",
    contactMicrocopy: "Complete the form and we will send you an initial diagnostic within 48 hours.",
    contactBenefit1: "No commitment",
    contactBenefit2: "Reply within 48 hours",
    contactBenefit3: "Confidential communication",
    contactAssurance1: "No commitment",
    contactAssurance2: "100% confidential",
    contactAssurance3: "No-cost diagnostic",
    scheduleCall: "Schedule a Call",
    problemaButton: "Request a diagnostic",
    popupTitle: "Request a diagnostic",
    labelEmail: "Contact email",
    labelProblema: "Project:",
    submitButton: "Submit",
    footerText: "&copy; 2026 TrendMakers. All rights reserved.",

    teamDetails: `
      <div class="team-card animate__animated">
        <h3>Strategy &amp; Growth</h3>
        <p>Marketing and performance consultants who design clear roadmaps and measurable business objectives. We organize priorities so every action has commercial impact.</p>
      </div>
      <div class="team-card animate__animated">
        <h3>Digital Design &amp; Web Development</h3>
        <p>UX/UI, visual and multimedia designers, together with web developers, focused on conversion, usability, performance and brand consistency. We create digital assets built to scale.</p>
      </div>
      <div class="team-card animate__animated">
        <h3>Data &amp; Business Intelligence</h3>
        <p>Data analysts and BI specialists who turn metrics into actionable insights for decision-making. We turn performance, customers and channels into continuous learning.</p>
      </div>
      <div class="team-card animate__animated">
        <h3>Activation &amp; Performance</h3>
        <p>Digital campaign, SEO and content specialists focused on sustainable, scalable results. We test, measure and optimize to improve volume, efficiency and lead quality.</p>
      </div>
    `,

    aboutUsText: "We are a business, marketing and technology consultancy. We help companies identify what limits growth, prioritize investment and improve sales, processes and productivity. We connect strategy, creativity, development, data and AI with a focus on profitability.",

    serviceDetails: `
<a class="service-card animate__animated" href="/servicios/marketing-automation.html?lang=en" data-service-id="marketing-automation" data-hover-label="Explore division"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/marketing-growth-wordmark.png')}" alt="Marketing &amp; Growth"></span><h3>Marketing &amp; Growth</h3><p>Attract customers and turn opportunities into revenue with clear branding, campaigns and sales follow-up.</p></a>
<a class="service-card animate__animated" href="/servicios/web-ecommerce.html?lang=en" data-service-id="web-ecommerce" data-hover-label="Explore division"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/digital-development-wordmark.png')}" alt="Digital Development"></span><h3>Digital Development</h3><p>Solve manual work and disconnected systems with software, applications, websites and integrations.</p></a>
<a class="service-card animate__animated" href="/servicios/data-analytics.html?lang=en" data-service-id="consulting-data-strategy" data-hover-label="Explore division"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/business-consulting-data-wordmark.png')}" alt="Business Consulting &amp; Data"></span><h3>Business Consulting &amp; Data</h3><p>Move your business forward with an integrated approach to strategy, process improvement, management and data-informed decisions.</p></a>
<a class="service-card animate__animated" href="/servicios/ia-hub.html?lang=en" data-service-id="ai-innovation" data-hover-label="Explore division"><span class="service-logo-slot"><img src="${serviceAssetURL('/img/services/ai-automation-wordmark.png')}" alt="AI &amp; Automation"></span><h3>AI &amp; Automation</h3><p>Reduce repetitive work and improve productivity with AI agents, assistants and process automation.</p></a>
    `,

    contactFormTitle: "Start your growth process",
    labelName: "Your name",
    labelCompany: "Company or brand",
    labelProject: "How can we help you?",
    submitContactForm: "Start the process",

    // ✅ FIX: coma faltante acá
    contactSoon: "If your business is already generating revenue and you need to scale with structure, data, and technology, this is the next step.",

    detailHeroTitle: "Our Services in Detail",
    detailHeroText: "Explore every solution we use to accelerate your business results. This page only opens from the service cards so you can focus on the offer that matters most to you.",
    detailBackLink: "Volver a las cards",
    detailBackButton: "&#8592; Back",

    detailGrid: `
      <article id="marketing-tecnologia" class="detail-card">
        <h2>Marketing & Technology</h2>
        <p>We align your commercial objectives with tech architectures that automate campaigns, nurture leads, and measure performance in real time.</p>
        <ul>
          <li>MarTech stack implementation and automation.</li>
          <li>Integrations with CRMs and journey orchestrators.</li>
          <li>Custom dashboards for leadership and operations.</li>
        </ul>
      </article>
      <article id="leads" class="detail-card">
        <h2>Lead Generation</h2>
        <p>We design funnels that attract qualified prospects for SaaS and service companies, from segmentation to the handoff with sales.</p>
        <ul>
          <li>Full-funnel campaigns across paid media, search, and outbound.</li>
          <li>Lead scoring and smart routing.</li>
          <li>Weekly optimization focused on CPL and LTV.</li>
        </ul>
      </article>
      <article id="ia" class="detail-card">
        <h2>Applied ChatGPT & AI</h2>
        <p>We train your teams to adopt generative AI across marketing, sales, and ops, creating assistants and workflows that scale productivity.</p>
        <ul>
          <li>Bespoke workshops and playbooks.</li>
          <li>Automated responses and content.</li>
          <li>Role-based internal copilots.</li>
        </ul>
      </article>
      <article id="diseno" class="detail-card">
        <h2>Design & Communications</h2>
        <p>We craft visual identities and digital experiences that stay consistent across every touchpoint to strengthen your brand perception.</p>
        <ul>
          <li>Branding, guidelines, and kits for social media.</li>
          <li>Landing page and newsletter production.</li>
          <li>End-to-end community management.</li>
        </ul>
      </article>
      <article id="ecommerce" class="detail-card">
        <h2>E-Commerce</h2>
        <p>We operate our own stores and guide yours end to end, from platform and catalog to logistics and growth.</p>
        <ul>
          <li>Platform selection and implementation (Shopify, VTEX, WooCommerce).</li>
          <li>Conversion rate and retention optimization.</li>
          <li>Automated fulfillment and reporting.</li>
        </ul>
      </article>
      <article id="consultoria" class="detail-card">
        <h2>Consulting</h2>
        <p>We help you prioritize digital and technology initiatives, define actionable roadmaps, and stay by your side through execution.</p>
        <ul>
          <li>Marketing and technology audits.</li>
          <li>KPI frameworks and governance models.</li>
          <li>PMO support for critical rollouts.</li>
        </ul>
      </article>
      <article id="datos" class="detail-card">
        <h2>Data & Analytics</h2>
        <p>We turn scattered data into actionable dashboards that unlock faster decisions and surface opportunities ahead of the competition.</p>
        <ul>
          <li>Attribution models and advanced measurement.</li>
          <li>Automated ETL and monitoring.</li>
          <li>Actionable insights for marketing and sales.</li>
        </ul>
      </article>
      <article id="estudios" class="detail-card">
        <h2>Market Research</h2>
        <p>We study audiences, behaviors, and categories so you can launch with less risk and more relevant messaging.</p>
        <ul>
          <li>Quantitative and qualitative research.</li>
          <li>Competitive and opportunity mapping.</li>
          <li>Actionable personas for campaigns.</li>
        </ul>
      </article>
      <article id="desarrollo" class="detail-card">
        <h2>Web Development</h2>
        <p>We design and build high-performance sites that are secure, scalable, and ready to plug into your digital ecosystem.</p>
        <ul>
          <li>Corporate websites and landing pages.</li>
          <li>Internal portals and tools.</li>
          <li>Ongoing testing, performance, and accessibility.</li>
        </ul>
      </article>
    `
  }
};

// Dynamic mailto builder by language
const MAILTO_ES = "mailto:info@trendmakers.agency?subject=Solicitud%20de%20informaci%C3%B3n%20sobre%20sus%20servicios&body=Hola%2C%20%C2%BFc%C3%B3mo%20est%C3%A1n%3F%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20adicional%20sobre%20los%20servicios%20que%20ofrecen.%20Muchas%20gracias.";
const MAILTO_EN = "mailto:info@trendmakers.agency?subject=Request%20for%20Information%20About%20Your%20Services&body=Hi%2C%20hope%20you're%20doing%20well.%20I'd%20like%20to%20receive%20additional%20information%20about%20the%20services%20you%20offer.%20Thank%20you.";

function applyMailtoLinks(lang){
  const href = (lang === 'en') ? MAILTO_EN : MAILTO_ES;
  document.querySelectorAll('.mailto-dynamic').forEach((a)=>{
    a.setAttribute('href', href);
  });
}

// Normalize service logos regardless of language/template swaps
function setServiceCardLogos(){
  try {
    const logos = {
      'marketing-automation': { src: '/img/services/marketing-growth-wordmark.png', alt: 'Marketing & Growth' },
      'web-ecommerce': { src: '/img/services/digital-development-wordmark.png', alt: 'Digital Development' },
      'consulting-data-strategy': { src: '/img/services/business-consulting-data-wordmark.png', alt: 'Business Consulting & Data' },
      'ai-innovation': { src: '/img/services/ai-automation-wordmark.png', alt: 'AI & Automation' }
    };
    Object.keys(logos).forEach(function(key){
      const img = document.querySelector(`.service-card[data-service-id="${key}"] img`);
      if (img) {
        // Keep the responsive logo layout when language templates replace the cards.
        if (!img.parentElement.classList.contains('service-logo-slot')) {
          const slot = document.createElement('span');
          slot.className = 'service-logo-slot';
          img.replaceWith(slot);
          slot.appendChild(img);
        }
        img.src = serviceAssetURL(logos[key].src);
        img.alt = logos[key].alt;
        img.width = 2000;
        img.height = 666;
        img.loading = 'lazy';
        img.decoding = 'async';
      }
    });
  } catch(e){ /* noop */ }
}

const LANG_STORAGE_KEY = 'trendLang';
function saveLanguagePreference(lang) {
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* noop */ }
}
function getLanguagePreference() {
  try { return localStorage.getItem(LANG_STORAGE_KEY); } catch (e) { return null; }
}
function updateDocumentLanguageAttr(lang) {
  try { document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'es'); } catch (e) { /* noop */ }
}
function updateLanguageToggleLabel(lang) {
  try {
    const code = (lang === 'en' ? 'en' : 'es').toUpperCase();
    document.querySelectorAll('.lang-toggle').forEach(function(btn){
      if (!btn.querySelector('.lang-code')) {
        btn.innerHTML = '<span class="lang-code"></span><span class="lang-caret" aria-hidden="true">v</span>';
      }
    });
    document.querySelectorAll('.lang-code').forEach(function(el){
      el.textContent = code;
    });
  } catch (e) { /* noop */ }
}
function getRequestedLanguage() {
  if (document.documentElement.dataset.siteLanguage) return document.documentElement.dataset.siteLanguage;
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q) return q.toLowerCase();
  } catch (e) { /* noop */ }
  const stored = getLanguagePreference();
  return stored ? stored.toLowerCase() : 'es';
}

// Reveal each block on arrival, after overlays and the cinematic intro have cleared.
const viewportReveals=new Map(),completedReveals=new WeakSet();
let scrollObserver,scrollRescanObserver,scrollRescanQueued=false,readinessTimer=0,motionWasReady=false;
const revealSelector='.animate__animated,.service-card,#inicio.tm-impact .impact-copy>h2,#inicio.tm-impact .impact-item,#inicio.tm-impact .impact-ecosystem,#servicios .glass-service-tile,.tm-portfolio .pf-title,.tm-portfolio .pf-client,.tm-portfolio .pf-stage,body:has(#tm-cinema-hero) #contact-form h2,body:has(#tm-cinema-hero) #contact-form form';
function scrollMotionReady(){
 if(document.hidden)return false;
 const loader=document.getElementById('preloader');
 if(loader){const style=getComputedStyle(loader);if(style.display!=='none'&&style.visibility!=='hidden'&&Number(style.opacity)>.01)return false;}
 const cinema=document.getElementById('tm-cinema-hero');
 return !cinema||(!cinema.classList.contains('tmc-waiting')&&cinema.querySelector('.tmc-intro-controls')?.hidden!==false);
}
function motionInView(el){const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.top<innerHeight*.92&&r.bottom>0;}
window.TMScrollMotion={ready:scrollMotionReady,inView:motionInView};
function restoreReveal(el,state){for(const [name,value,priority]of state.styles){if(value)el.style.setProperty(name,value,priority);else el.style.removeProperty(name);}}
function enterViewportReveal(el,immediate=false){
 const state=viewportReveals.get(el);if(!state||state.entered)return;
 state.entered=true;completedReveals.add(el);scrollObserver?.unobserve(el);el.dataset.tmReveal='entered';el.classList.add('visible');
 if(immediate){restoreReveal(el,state);viewportReveals.delete(el);return;}
 const siblings=[...el.parentElement.children].filter(n=>n.matches(revealSelector)),delay=Math.min(Math.max(0,siblings.indexOf(el))*65,195);
 el.style.setProperty('transition','opacity 600ms ease, translate 600ms cubic-bezier(.2,.65,.3,1)','important');el.style.setProperty('transition-delay',delay+'ms','important');
 // Commit the pending frame before setting the visible state.
 void el.offsetWidth;el.style.setProperty('opacity','1','important');el.style.setProperty('translate','0 0','important');el.style.setProperty('animation-play-state','running');
 el.dispatchEvent(new CustomEvent('tm:reveal',{bubbles:true}));
 state.timer=setTimeout(()=>{restoreReveal(el,state);viewportReveals.delete(el);},650+delay);
}
function pumpViewportReveals(){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,ready=scrollMotionReady();
 if(ready&&!motionWasReady){motionWasReady=true;document.dispatchEvent(new CustomEvent('tm-motion-ready'));}
 if(!ready)motionWasReady=false;
 for(const [el,state]of viewportReveals){if(!el.isConnected){clearTimeout(state.timer);viewportReveals.delete(el);scrollObserver?.unobserve(el);continue;}if(!state.entered&&(reduced||(ready&&state.intersecting&&motionInView(el))))enterViewportReveal(el,reduced);}
 clearTimeout(readinessTimer);if(!ready&&!document.hidden)readinessTimer=setTimeout(pumpViewportReveals,120);
}
function setupScrollAnimations(){
 if(!document.getElementById('tm-viewport-animation-gate')){const style=document.createElement('style');style.id='tm-viewport-animation-gate';style.textContent='[data-tm-reveal=\"pending\"] *{animation-play-state:paused!important}';document.head.appendChild(style);}
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!scrollObserver&&'IntersectionObserver'in window)scrollObserver=new IntersectionObserver(entries=>{for(const entry of entries){const state=viewportReveals.get(entry.target);if(state)state.intersecting=entry.isIntersecting;}pumpViewportReveals();},{root:null,rootMargin:'0px 0px -8% 0px',threshold:.08});
 document.querySelectorAll(revealSelector).forEach(el=>{
  if(el.closest('nav,footer,dialog,#tm-cinema-hero')||completedReveals.has(el)||viewportReveals.has(el))return;
  // A parent reveal owns its content, avoiding stacked fades on nested cards.
  if(el.parentElement.closest(revealSelector))return;
  if(reduced||!scrollObserver){el.classList.add('visible');completedReveals.add(el);return;}
  const styles=['opacity','translate','transition','transition-delay','animation-play-state'].map(name=>[name,el.style.getPropertyValue(name),el.style.getPropertyPriority(name)]);
  viewportReveals.set(el,{styles,entered:false,intersecting:false});el.dataset.tmReveal='pending';
  // The viewport transition replaces legacy load-time keyframes, avoiding a second fade.
  if(el.classList.contains('animate__animated'))el.style.setProperty('animation','none','important');
  el.style.setProperty('transition','none','important');el.style.setProperty('opacity','0','important');el.style.setProperty('translate','0 16px','important');el.style.setProperty('animation-play-state','paused');
  // Rewind finite CSS details (rings, strokes, etc.) while their parent is still hidden.
  el.getAnimations({subtree:true}).forEach(animation=>{if(typeof CSSAnimation!=='undefined'&&animation instanceof CSSAnimation&&animation.effect?.getTiming().iterations!==Infinity)animation.currentTime=0;});scrollObserver.observe(el);
 });
 if(!scrollRescanObserver){scrollRescanObserver=new MutationObserver(entries=>{if(scrollRescanQueued||!entries.some(e=>[...e.addedNodes].some(n=>n.nodeType===1)))return;scrollRescanQueued=true;requestAnimationFrame(()=>{scrollRescanQueued=false;setupScrollAnimations();});});scrollRescanObserver.observe(document.querySelector('.content')||document.body,{childList:true,subtree:true});document.addEventListener('visibilitychange',pumpViewportReveals);document.addEventListener('focusin',e=>{for(const [el,state]of viewportReveals)if(!state.entered&&el.contains(e.target))enterViewportReveal(el,true);});matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',pumpViewportReveals);}
 pumpViewportReveals();
}

// Conteo animado para stats del blog
let countObserver;
function initCountUps() {
  const counters = document.querySelectorAll('[data-count-target]');
  if (!counters.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counters.forEach(el => {
      el.textContent = (el.dataset.countPrefix || '') + el.dataset.countTarget + (el.dataset.countSuffix || '');
    });
    return;
  }

  if (!countObserver) {
    countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          observer.unobserve(el);
          const target = parseFloat(el.dataset.countTarget || '0');
          const prefix = el.dataset.countPrefix || '';
          const suffix = el.dataset.countSuffix || '';
          const duration = 1100;
          const start = performance.now();
          const decimals = target % 1 !== 0 ? 1 : 0;

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const current = (target * progress);
            el.textContent = prefix + current.toFixed(decimals) + suffix;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = prefix + target.toFixed(decimals) + suffix;
            }
          }
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -10% 0px' });
  }

  counters.forEach(el => {
    if (el.dataset.countBound === '1') return;
    el.dataset.countBound = '1';
    countObserver.observe(el);
  });
}

function updateSuccessCards() {
  try {
    const c1 = document.getElementById('success-case1');
    const c2 = document.getElementById('success-case2');
    const c3 = document.getElementById('success-case3');
    if (c1) {
      document.querySelectorAll('.success-content[data-key="success-case1"]').forEach(n => n.innerHTML = c1.innerHTML);
    }
    if (c2) {
      document.querySelectorAll('.success-content[data-key="success-case2"]').forEach(n => n.innerHTML = c2.innerHTML);
    }
    if (c3) {
      document.querySelectorAll('.success-content[data-key="success-case3"]').forEach(n => n.innerHTML = c3.innerHTML);
    }
  } catch (e) { /* noop */ }
}

// Override with a robust, reversible language switcher
function ensureServicesTitleRing() {
  const title = document.getElementById('services-title');
  if (!title) return;
  const rawText = title.querySelector('.services-title-text')
    ? title.querySelector('.services-title-text').innerHTML
    : title.innerHTML;
  title.innerHTML = `<span class="services-title-text">${rawText}</span><svg class="services-title-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><ellipse cx="50" cy="50" rx="48" ry="46" pathLength="1"></ellipse></svg>`;
}

function setHeroMetricSuffixes(language) {
  const metricSuffixes = {
    'hero-metric-value-diagnostic': language === 'en' ? ' hrs' : ' hs',
    'hero-metric-value-result': language === 'en' ? ' days' : ' d\u00edas',
    'hero-metric-value-system': language === 'en' ? ' days' : ' d\u00edas',
    'hero-metric-value-areas': language === 'en' ? ' fronts' : ' frentes'
  };
  Object.keys(metricSuffixes).forEach(function(id) {
    const metric = document.getElementById(id);
    if (!metric) return;
    const suffix = metricSuffixes[id];
    metric.setAttribute('data-suffix', suffix);
    metric.dataset.counted = 'false';
    const prefix = metric.getAttribute('data-prefix') || '';
    const target = metric.getAttribute('data-count-to') || '1';
    metric.innerHTML = prefix + target + suffix;
  });
}

function setLanguage(language) {
  language = (language || 'es').toLowerCase();
  takeI18nSnapshot();

  if (language === 'es') {
    try {
      // Restore original ES content
      Object.keys(__orig.elems).forEach(function(id){ const el=document.getElementById(id); if(el&&!el.closest('[data-home-contact]')) el.innerHTML = __orig.elems[id]; });

      const svc = document.querySelector('.service-details');
      if (svc && __orig.serviceDetailsHTML) { svc.innerHTML = __orig.serviceDetailsHTML; }

      const team = document.querySelector('.team-details');
      if (team && __orig.teamDetailsHTML) { team.innerHTML = __orig.teamDetailsHTML; }

      const detailGrid = document.querySelector('.detail-grid');
      if (detailGrid && __orig.detailGridHTML) { detailGrid.innerHTML = __orig.detailGridHTML; }

      const tagline = document.querySelector('.intro-tagline');
      if (tagline && translations.es && translations.es.introTagline) {
        tagline.innerHTML = translations.es.introTagline;
      }

      // Restore nav duplicates (desktop and mobile) using snapshot
      const navMapRestore = [
        ['#nav-inicio','nav-inicio'],
        ['#nav-acerca','nav-acerca'],
        ['#nav-servicios','nav-servicios'],
        ['#nav-contacto','nav-contacto'],
        ['#nav-equipo','nav-equipo'],
        ['#nav-academy','nav-academy'],
        ['#nav-academy-mobile','nav-academy-mobile'],
        ['#nav-casos-exito','nav-casos-exito'],
        ['#nav-problema','nav-problema']
      ];
      navMapRestore.forEach(function([sel,idKey]){
        const val = __orig.elems[idKey];
        if (val !== undefined) {
          const desktop = document.querySelector('ul.desktop-menu ' + sel) || document.querySelector(sel);
          const mobile = document.querySelector('ul.mobile-menu ' + sel);
          if (desktop) desktop.innerHTML = val;
          if (mobile) mobile.innerHTML = val;
        }
      });

      setServiceCardLogos();

      const teamPageButton = document.getElementById('team-page-button');
      if (teamPageButton && translations.es && translations.es.teamPageButton) {
        teamPageButton.innerHTML = translations.es.teamPageButton;
      }

      [
        ['title', 'title'],
        ['hero-description', 'heroDescription'],
        ['hero-contact-cta', 'heroContactCta'],
        ['hero-cases-cta', 'heroCasesCta'],
        ['hero-kicker', 'heroKicker'],
        ['hero-academy-link', 'heroAcademyLink'],
        ['hero-partners-label', 'heroPartnersLabel'],
        ['hero-scroll-label', 'heroScrollLabel'],
        ['hero-stage-diagnostic', 'heroStageDiagnostic'],
        ['hero-stage-prioritization', 'heroStagePrioritization'],
        ['hero-stage-implementation', 'heroStageImplementation'],
        ['hero-stage-optimization', 'heroStageOptimization'],
        ['hero-metric-industries', 'heroMetricIndustries'],
        ['hero-metric-result', 'heroMetricResult'],
        ['hero-metric-data', 'heroMetricData'],
        ['hero-metric-automation', 'heroMetricAutomation']
      ].forEach(function(pair) {
        const element = document.getElementById(pair[0]);
        const value = translations.es[pair[1]];
        if (element && value !== undefined) element.innerHTML = value;
      });
      setHeroMetricSuffixes('es');

      setupScrollAnimations(true);

      initMobileServiceCards();
      document.querySelectorAll('[data-count-target]').forEach(function(counter) {
        const target = Number(counter.dataset.countTarget || 0);
        const prefix = counter.dataset.countPrefix || '';
        const suffix = counter.dataset.countSuffix || '';
        counter.textContent = prefix + String(target) + suffix;
      });
    } catch (e) { /* noop */ }

    setupScrollAnimations(true);
    saveLanguagePreference('es');
    updateDocumentLanguageAttr('es');
    updateLanguageToggleLabel('es');
    applyMailtoLinks('es');
    return;
  }

  const elementsToUpdate = {
    'title': 'title',
    'hero-description': 'heroDescription',
    'nav-inicio': 'navInicio',
    'nav-acerca': 'navAcerca',
    'nav-servicios': 'navServicios',
    'nav-contacto': 'navContacto',
    'nav-equipo': 'navEquipo',
    'nav-equipo-mobile': 'navEquipo',
    'nav-nosotros': 'navNosotros',
    'nav-nosotros-mobile': 'navNosotros',
    'nav-academy': 'navAcademy',
    'nav-academy-mobile': 'navAcademy',
    'nav-casos-exito': 'navcasosexito',
    'nav-blog': 'blogNav',
    'nav-blog-mobile': 'blogNav',

    'blog-kicker': 'blogKicker',
    'blog-title': 'blogTitle',
    'blog-subtitle': 'blogSubtitle',
    'blog-meta': 'blogMeta',
    'blog-eyebrow': 'blogEyebrow',
    'blog-article-title': 'blogArticleTitle',
    'blog-excerpt': 'blogExcerpt',
    'blog-cta': 'blogCta',
    'blog-view-all-text': 'blogViewAll',
    'blog-stat1': 'blogStat1',
    'blog-stat2': 'blogStat2',
    'blog-stat3': 'blogStat3',
    'blog-stat4': 'blogStat4',
    'blog-stat5': 'blogStat5',
    'blog-stat6': 'blogStat6',
    'blog-stat7': 'blogStat7',
    'blog-stat8': 'blogStat8',
    'blog-stat9': 'blogStat9',

    'closing-cta-title': 'closingCtaTitle',
    'intro-title': 'introTitle',
    'intro-text': 'introText',
    'hero-contact-cta': 'heroContactCta',
    'hero-cases-cta': 'heroCasesCta',
    'hero-kicker': 'heroKicker',
    'hero-academy-link': 'heroAcademyLink',
    'hero-partners-label': 'heroPartnersLabel',
    'hero-scroll-label': 'heroScrollLabel',
    'hero-stage-diagnostic': 'heroStageDiagnostic',
    'hero-stage-prioritization': 'heroStagePrioritization',
    'hero-stage-implementation': 'heroStageImplementation',
    'hero-stage-optimization': 'heroStageOptimization',
    'hero-metric-industries': 'heroMetricIndustries',
    'hero-metric-result': 'heroMetricResult',
    'hero-metric-data': 'heroMetricData',
    'hero-metric-automation': 'heroMetricAutomation',
    'about-title': 'aboutTitle',
    'about-text': 'aboutText',
    'about-method-kicker': 'aboutMethodKicker',
    'about-subtitle': 'aboutSubtitle',
    'about-team-button': 'aboutTeamButton',
    'why0-step': 'why0Step',
    'why0-title': 'why0Title',
    'why0-text': 'why0Text',
    'why0-time': 'why0Time',
    'why1-step': 'why1Step',
    'why1-title': 'why1Title',
    'why1-text': 'why1Text',
    'why1-time': 'why1Time',
    'why2-step': 'why2Step',
    'why2-title': 'why2Title',
    'why2-text': 'why2Text',
    'why2-time': 'why2Time',
    'why3-step': 'why3Step',
    'why3-title': 'why3Title',
    'why3-text': 'why3Text',
    'why3-time': 'why3Time',
    'services-title': 'servicesTitle',
    'services-text': 'servicesText',
    'services-portfolio-cta': 'servicesPortfolio',
    'team-eyebrow': 'teamEyebrow',
    'team-title': 'teamTitle',
    'team-subtitle': 'teamSubtitle',
    'team-support-text': 'teamSupportText',
    'team-cta-text': 'teamCtaText',
    'team-page-button': 'teamPageButton',

    'contact-kicker': 'contactKicker',
    'contact-title': 'contactTitle',
    'contact-microcopy': 'contactMicrocopy',
    'contact-benefit-1': 'contactBenefit1',
    'contact-benefit-2': 'contactBenefit2',
    'contact-benefit-3': 'contactBenefit3',
    'contact-assurance-1': 'contactAssurance1',
    'contact-assurance-2': 'contactAssurance2',
    'contact-assurance-3': 'contactAssurance3',
    'schedule-call': 'scheduleCall',
    'show-popup': 'problemaButton',

    'popup-title': 'popupTitle',
    'label-email': 'labelEmail',
    'label-problema': 'labelProblema',
    'submit-button': 'submitButton',
    'footer-text': 'footerText',
    'about-us-text': 'aboutUsText',

    'label-name': 'labelName',
    'label-company': 'labelCompany',
    'label-project': 'labelProject',
    'submit-contact-form': 'submitContactForm',
    'contact-soon': 'contactSoon',

    'success-intro': 'successIntro',
    'success-title': 'successtitle',
    'success-case1': 'successCase1',
    'success-case2': 'successCase2',
    'success-case3': 'successCase3',

    'detail-hero-title': 'detailHeroTitle',
    'detail-hero-text': 'detailHeroText',
    'detail-back-link': 'detailBackLink',
    'detail-back-button': 'detailBackButton'
  };

  const tagline = document.querySelector('.intro-tagline');
  if (tagline && translations[language] && translations[language].introTagline) {
    tagline.innerHTML = translations[language].introTagline;
  }

  for (const id in elementsToUpdate) {
    const translationKey = elementsToUpdate[id];
    const element = document.getElementById(id);
    if (element && !element.closest('[data-home-contact]') && translations[language] && translations[language][translationKey] !== undefined) {
      element.innerHTML = translations[language][translationKey];
    }
  }

  setHeroMetricSuffixes(language);
  ensureServicesTitleRing();

  const serviceDetailsElement = document.querySelector('.service-details');
  if (serviceDetailsElement && translations[language] && translations[language].serviceDetails) {
    serviceDetailsElement.innerHTML = translations[language].serviceDetails;
    try {
      const newCards = document.querySelectorAll('#servicios .service-card');
      setupScrollAnimations(true);
    } catch (e) { /* noop */ }
    try { initMobileServiceCards(); } catch (e) { /* noop */ }
    setServiceCardLogos();
  }

  const teamDetailsElement = document.querySelector('.team-details');
  if (teamDetailsElement && translations[language] && translations[language].teamDetails) {
    teamDetailsElement.innerHTML = translations[language].teamDetails;
  }

  const detailGridElement = document.querySelector('.detail-grid');
  if (detailGridElement && translations[language] && translations[language].detailGrid) {
    detailGridElement.innerHTML = translations[language].detailGrid;
  }

  // Update nav (desktop and mobile duplicates)
  const navMap = [
    ['#nav-inicio','navInicio'],
    ['#nav-acerca','navAcerca'],
    ['#nav-servicios','navServicios'],
    ['#nav-contacto','navContacto'],
    ['#nav-equipo','navEquipo'],
    ['#nav-nosotros','navNosotros'],
    ['#nav-academy','navAcademy'],
    ['#nav-casos-exito','navcasosexito'],
    ['#nav-blog','blogNav'],
    ['#nav-problema','problemaButton']
  ];
  navMap.forEach(function([sel,key]){
    try {
      const desktop = document.querySelector('ul.desktop-menu ' + sel) || document.querySelector(sel);
      const mobile = document.querySelector('ul.mobile-menu ' + sel);
      if (desktop && translations[language] && translations[language][key]) desktop.innerHTML = translations[language][key];
      if (mobile && translations[language] && translations[language][key]) mobile.innerHTML = translations[language][key];
    } catch(e){ /* noop */ }
  });

  document.querySelectorAll('#servicios .service-card').forEach(function(card) {
    card.setAttribute('data-hover-label', language === 'en' ? 'Explore service' : 'Explorar servicio');
  });

  setServiceCardLogos();
  setupScrollAnimations(true);
  saveLanguagePreference(language);
  updateDocumentLanguageAttr(language);
  updateLanguageToggleLabel(language);
  applyMailtoLinks(language);
}

document.addEventListener('DOMContentLoaded', function(){
  var initialLang = getRequestedLanguage();
  if (initialLang && initialLang !== 'es') {
    setLanguage(initialLang);
  } else {
    saveLanguagePreference('es');
    updateDocumentLanguageAttr('es');
    updateLanguageToggleLabel('es');
    setServiceCardLogos();
  }

  applyMailtoLinks(initialLang || 'es');
  initCountUps();
});

// Animaciones de entrada + Preloader + Safari
document.addEventListener('DOMContentLoaded', function() {
  setupScrollAnimations();
  try { initWhyCarousel(); } catch(e) { /* noop */ }
  try { initMobileServiceCards(); } catch (e) { /* noop */ }

  // Preloader
  const preloader = document.getElementById('preloader');
  const body = document.body;

  let preloaderDone = false;
  function hidePreloader() {
    if (preloaderDone) return;
    preloaderDone = true;
    if (preloader) {
      preloader.classList.add('hide'); // activa fade-out CSS
      const done = () => {
        preloader.style.display = 'none';
        preloader.removeEventListener('transitionend', done);
      };
      preloader.addEventListener('transitionend', done);
      // Fallback por si transitionend no dispara
      setTimeout(done, 900);
    }
    body.classList.remove('loading');
    body.classList.add('loaded');
  }

  window.addEventListener('load', hidePreloader);

  // ✅ FIX: esto antes estaba adentro de DOMContentLoaded (no corría nunca)
  setTimeout(hidePreloader, 1500);

  body.classList.add('loading');
  hidePreloader(); // The HTML is ready; do not block it behind image and font downloads.

  // Manejo del video de fondo
  const videos = document.querySelectorAll('video');

  // Detectar si el navegador es Safari
  const isSafari = /^((!chrome|android).)*safari/i.test(navigator.userAgent);

  if (isSafari) {
    videos.forEach(video => {
      video.style.pointerEvents = 'none'; // Deshabilita la interacción solo en Safari
    });
  }
});

// Carousel para la sección "Por qué elegirnos" en mobile/desktop
(function(){
  let timer = null;
  let current = 0;
  const INTERVAL = 5000;
  const mq = window.matchMedia('(max-width: 768px)');
  let carouselPlayed = false;

  function goTo(grid, cards, index, instant){
    if (!grid || !cards.length) return;
    const card = cards[index];
    if (!card) return;
    const raw = card.offsetLeft - grid.offsetLeft - ((grid.clientWidth - card.clientWidth) / 2) + grid.scrollLeft;
    const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
    const left = Math.min(Math.max(0, raw), max);
    grid.scrollTo({ left, behavior: instant ? 'auto' : 'smooth' });
  }

  function start(grid, cards){
    clear();
    if (!grid || cards.length <= 1 || carouselPlayed) return;
    goTo(grid, cards, 0, true);
    carouselPlayed = true; // solo una pasada al cargar
  }

  function clear(){ if (timer) { clearInterval(timer); timer = null; } }

  window.initWhyCarousel = function(){
    const grid = document.querySelector('.why-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.why-card'));
    current = 0;
    if (mq.matches) {
      // En mobile apilamos: sin carrusel, sin scroll horizontal
      clear();
      grid.scrollTo({ left: 0, behavior: 'auto' });
    } else {
      clear();
      grid.scrollTo({ left: 0, behavior: 'auto' });
      // Solo carrusel en desktop/tablet
      goTo(grid, cards, 0, true);
      start(grid, cards);
    }
  };

  mq.addEventListener('change', () => {
    try { initWhyCarousel(); } catch(e) {}
  });
  window.addEventListener('resize', () => {
    try { initWhyCarousel(); } catch(e) {}
  });
})();

// Success Stories translations and flip-cards integration
(function(){
  function isTouchDevice(){ return (("ontouchstart" in window) || navigator.maxTouchPoints > 0); }
  function syncSuccessContent(language){
    try{
      var t = (typeof translations !== 'undefined') ? translations[language] : null;
      document.documentElement.setAttribute('lang', language === 'en' ? 'en' : 'es');
      var st = document.getElementById('success-title');
      var si = document.getElementById('success-intro');
      var sc1 = document.getElementById('success-case1');
      var sc2 = document.getElementById('success-case2');
      var sc3 = document.getElementById('success-case3');
      if(t){
        if(st&&t.successtitle) st.innerHTML=t.successtitle;
        if(si&&t.successIntro) si.innerHTML=t.successIntro;
        if(sc1) sc1.innerHTML = t.successCase1 || sc1.innerHTML;
        if(sc2) sc2.innerHTML = t.successCase2 || sc2.innerHTML;
        if(sc3) sc3.innerHTML = t.successCase3 || sc3.innerHTML;
      } else {
        if(st) st.textContent = 'Success Stories';
        if(si) si.textContent = 'Some of our success stories:';
      }
      var hint = (t && t.successCardHint) ? t.successCardHint : ((language === 'en') ? 'Explore case' : 'Explorar caso');
      hint = hint.replace(/\s*(?:&#8594;|\u2192)\s*$/i, '');
      document.querySelectorAll('.flip-hint').forEach(function(el){
        el.innerHTML = hint + ' <span class="flip-hint-arrow" aria-hidden="true">&#8594;</span>';
      });

      var d1 = document.getElementById('success-desc-prontoled');
      var d2 = document.getElementById('success-desc-letratec');
      var d3 = document.getElementById('success-desc-vcg');
      if (d1 && t && t.successDescProntoled) d1.innerHTML = t.successDescProntoled;
      if (d2 && t && t.successDescLetratec) d2.innerHTML = t.successDescLetratec;
      if (d3 && t && t.successDescVcg) d3.innerHTML = t.successDescVcg;

      var testimonialEyebrow = document.getElementById('success-testimonial-eyebrow');
      var testimonialNote = document.getElementById('success-testimonial-note');
      var testimonialQuote = document.getElementById('success-testimonial-quote');
      var testimonialAuthor = document.getElementById('success-testimonial-author');
      var activeCard = document.querySelector('#casos-exito .flip-card.is-active') || document.querySelector('#casos-exito .flip-card');
      if (testimonialEyebrow && t && t.successTestimonialEyebrow) testimonialEyebrow.innerHTML = t.successTestimonialEyebrow;
      if (testimonialNote && t && t.successTestimonialNote) testimonialNote.innerHTML = t.successTestimonialNote;
      if (testimonialQuote && activeCard) {
        var caseKey = activeCard.getAttribute('data-case');
        var quoteKey = caseKey === 'letratec' ? 'successTestimonialLetratec' : (caseKey === 'vcg' ? 'successTestimonialVcg' : 'successTestimonialProntoled');
        if (t && t[quoteKey]) testimonialQuote.innerHTML = t[quoteKey];
      }
      if (testimonialAuthor && activeCard) testimonialAuthor.textContent = activeCard.getAttribute('data-testimonial-author') || '';

      var ctaBtn = document.getElementById('success-cta-button');
      if (ctaBtn && t && t.successCtaButton) ctaBtn.innerHTML = t.successCtaButton;

      document.querySelectorAll('.flip-cta').forEach(function(el){ el.innerHTML = hint; });
    }catch(e){}
  }
  document.addEventListener('DOMContentLoaded', function(){
    try{
      var cards=document.querySelectorAll('.flip-card');
      var storeLang=function(){
        var lang = (typeof getLanguagePreference === 'function' && getLanguagePreference()) || 'es';
        try { localStorage.setItem('trendLastCaseLang', lang); } catch(e){}
      };
      cards.forEach(function(card){
        card.addEventListener('click',storeLang);
        card.addEventListener('keydown',function(e){
          if(e.key===' '){
            e.preventDefault();
            storeLang();
            card.click();
          }
        });
      });
      var langForCards = (typeof getLanguagePreference === 'function' && getLanguagePreference()) || 'es';
      syncSuccessContent(langForCards);
    }catch(e){}
  });
  if(typeof window.setLanguage==='function' && !window.__langWrapped){
    var _orig=window.setLanguage;
    window.setLanguage=function(lang){ _orig(lang); syncSuccessContent(lang); };
    window.__langWrapped = true;
  }
})();

// Bind language dropdown (image toggle + small menu)
(function(){
  function bindLangDropdown(){
    try {
      var selectors = document.querySelectorAll('nav .language-selector');
      if (!selectors.length) return;
      selectors.forEach(function(sel){
        if (!sel || sel.dataset.bound) return;
        var toggle = sel.querySelector('.lang-toggle');
        var menu = sel.querySelector('.lang-menu');
        var open = function(v){
          selectors.forEach(function(other){
            if (other !== sel) {
              other.classList.remove('open');
              var otherToggle = other.querySelector('.lang-toggle');
              if (otherToggle) otherToggle.setAttribute('aria-expanded', 'false');
            }
          });
          sel.classList.toggle('open', !!v);
          if (toggle) toggle.setAttribute('aria-expanded', v ? 'true' : 'false');
        };
        if (toggle) toggle.addEventListener('click', function(e){ e.stopPropagation(); open(!sel.classList.contains('open')); });
        if (menu) menu.querySelectorAll('.lang-option').forEach(function(btn){
          btn.addEventListener('click', function(e){
            e.preventDefault();
            var lang = this.getAttribute('data-lang');
            if (window.setLanguage) window.setLanguage(lang);
            open(false);
          });
        });
        sel.dataset.bound = '1';
      });
      if (!document.documentElement.dataset.langDropdownCloseBound) {
        document.addEventListener('click', function(){
          document.querySelectorAll('nav .language-selector.open').forEach(function(sel){
            sel.classList.remove('open');
            var toggle = sel.querySelector('.lang-toggle');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
          });
        });
        document.addEventListener('keydown', function(e){
          if (e.key !== 'Escape') return;
          document.querySelectorAll('nav .language-selector.open').forEach(function(sel){
            sel.classList.remove('open');
            var toggle = sel.querySelector('.lang-toggle');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
          });
        });
        document.documentElement.dataset.langDropdownCloseBound = '1';
      }
    } catch(e) { /* noop */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindLangDropdown); else bindLangDropdown();
})();




