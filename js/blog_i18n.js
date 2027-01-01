(function(){
  const blogCopy = {
    es: {
      kicker: "Marketing · Datos · Automatización",
      title: "Artículos destacados",
      subtitle: "Las últimas ideas y herramientas para mejorar tu negocio con marketing, datos y tecnología.",
      meta: "Por TrendMakers · Digital Development · Diciembre 2026",
      eyebrow: "Artículo destacado",
      articleTitle: "¿Tu web es una vidriera o un vendedor?",
      excerpt: "Detectá dónde se pierden consultas en tu web y qué mejorar. Incluye ejemplos concretos y una prueba interactiva para revisar tu sitio.",
      cta: "Leer artículo",
      stat1: "De los usuarios juzga la credibilidad por el diseño visual",
      stat2: "De ingresos al mantener identidad consistente",
      stat3: "De la interacción baja al publicar sin objetivo",
      stat4: "Más leads con un calendario estratégico",
      stat5: "No vuelve a un sitio con mala experiencia",
      stat6: "Conversiones con CTA claro",
      stat7: "Crecimiento con inversión constante en anuncios",
      stat8: "Del presupuesto se desperdicia por mala segmentación"
      ,moreKicker: "Últimas publicaciones"
      ,moreTitle: "Más para descubrir"
      ,moreAll: "Ver todos los artículos"
      ,mini1Meta: "B2B · IA · Automatización"
      ,mini1Title: "El futuro de las ventas B2B: inteligencia artificial, datos y automatización"
      ,mini2Meta: "Marketing industrial · B2B"
      ,mini2Title: "Marketing industrial B2B: cómo ganar pedidos rentables"
    },
    en: {
      kicker: "Marketing · Data · Automation",
      title: "Featured articles",
      subtitle: "The latest ideas and practical tools to improve your business with marketing, data and technology.",
      meta: "By TrendMakers · Digital Development · December 2026",
      eyebrow: "Featured article",
      articleTitle: "Is your website a storefront or a salesperson?",
      excerpt: "Find where your website loses inquiries and what to improve. Includes practical examples and an interactive website review.",
      cta: "Read article (Spanish)",
      stat1: "Of users judge credibility by visual design",
      stat2: "Revenue uplift from a consistent identity",
      stat3: "Drop in engagement when posting without a goal",
      stat4: "More leads with a strategic content calendar",
      stat5: "Do not return to a site after a bad experience",
      stat6: "Conversion lift with a clear CTA",
      stat7: "Growth with consistent ad investment",
      stat8: "Of the budget is wasted by poor targeting"
      ,moreKicker: "Latest articles"
      ,moreTitle: "More to discover"
      ,moreAll: "View all articles"
      ,mini1Meta: "B2B · AI · Automation · Spanish"
      ,mini1Title: "The future of B2B sales: AI, data and automation"
      ,mini2Meta: "Industrial marketing · B2B · Spanish"
      ,mini2Title: "Industrial B2B marketing: how to win valuable orders"
    }
  };

  function applyBlogCopy(lang){
    const t = blogCopy[lang] || blogCopy.es;
    const set = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.innerHTML = val; };
    set('blog-kicker', t.kicker);
    set('blog-title', t.title);
    set('blog-subtitle', t.subtitle);
    set('blog-meta', t.meta);
    set('blog-eyebrow', t.eyebrow);
    set('blog-article-title', t.articleTitle);
    set('blog-excerpt', t.excerpt);
    set('blog-cta', t.cta);
    const topics = lang === 'en' ? ["User experience","Sales inquiries","Interactive review"] : ["Experiencia de usuario","Consultas comerciales","Prueba interactiva"];
    topics.forEach((text, i) => set('blog-topic' + (i + 1), text));
    set('blog-stat1', t.stat1);
    set('blog-stat2', t.stat2);
    set('blog-stat3', t.stat3);
    set('blog-stat4', t.stat4);
    set('blog-stat5', t.stat5);
    set('blog-stat6', t.stat6);
    set('blog-stat7', t.stat7);
    set('blog-stat8', t.stat8);
    set('home-blog-more-kicker', t.moreKicker);
    set('home-blog-more-title', t.moreTitle);
    set('home-blog-more-all', t.moreAll);
    set('home-blog-mini1-meta', t.mini1Meta);
    set('home-blog-mini1-title', t.mini1Title);
    set('home-blog-mini2-meta', t.mini2Meta);
    set('home-blog-mini2-title', t.mini2Title);
    set('home-blog-mini3-meta', t.mini3Meta);
    set('home-blog-mini3-title', t.mini3Title);
  }

  // Wrap setLanguage to sync blog copy
  if (typeof window.setLanguage === 'function' && !window.__blogLangWrapped){
    const _orig = window.setLanguage;
    window.setLanguage = function(lang){
      _orig(lang);
      applyBlogCopy((lang || 'es').toLowerCase());
    };
    window.__blogLangWrapped = true;
  }

  // Initial sync on load
  document.addEventListener('DOMContentLoaded', function(){
    let lang = 'es';
    try {
      if (typeof getLanguagePreference === 'function') {
        lang = getLanguagePreference() || 'es';
      }
    } catch(e){}
    applyBlogCopy((lang || 'es').toLowerCase());
  });
})();
