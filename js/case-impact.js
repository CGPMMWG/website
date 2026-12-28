/* Shared qualitative case pillars for static HTML and ES/EN runtime rendering. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (!root || !root.document) return;
  root.TMCaseImpact = api;
  const render = () => api.render(root.document.documentElement.lang);
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', render);
  else render();
  new MutationObserver(render).observe(root.document.documentElement, {attributes: true, attributeFilter: ['lang']});
})(typeof window === 'undefined' ? null : window, function () {
  const data = {
    letratec: {
      es: [
        ['web', 'Presencia Digital', 'Desarrollamos un sitio web que organiza la oferta y comunica el valor de la empresa.'],
        ['search', 'Posicionamiento SEO', 'Estructuramos contenidos y SEO técnico para trabajar la visibilidad orgánica.'],
        ['target', 'Conversión', 'Organizamos el recorrido de consulta y conectamos la web con el seguimiento comercial.']
      ],
      en: [
        ['web', 'Digital Presence', 'We developed a website that organizes the offering and communicates the company’s value.'],
        ['search', 'SEO Positioning', 'We structured content and technical SEO to support organic visibility.'],
        ['target', 'Conversion', 'We organized the inquiry journey and connected the website with sales follow-up.']
      ]
    },
    prontoled: {
      es: [
        ['users', 'Reactivación de Clientes', 'Segmentamos la base y diseñamos campañas de email para retomar el contacto con clientes.'],
        ['flow', 'Automatización Comercial', 'Configuramos flujos de seguimiento y nutrición de oportunidades comerciales.'],
        ['heart', 'Fidelización', 'Diseñamos comunicaciones de recompra para acompañar la relación con los clientes.']
      ],
      en: [
        ['users', 'Customer Reactivation', 'We segmented the database and designed email campaigns to reconnect with customers.'],
        ['flow', 'Sales Automation', 'We configured workflows for sales follow-up and lead nurturing.'],
        ['heart', 'Customer Loyalty', 'We designed repeat-purchase communications to support customer relationships.']
      ]
    },
    vcg: {
      es: [
        ['brand', 'Identidad Corporativa', 'Definimos una identidad visual y mensajes coherentes con la propuesta de la consultora.'],
        ['web', 'Desarrollo Web', 'Diseñamos y desarrollamos un sitio que presenta los servicios y facilita el contacto.'],
        ['target', 'Posicionamiento Digital', 'Alineamos marca, contenidos y experiencia web para comunicar su especialización.']
      ],
      en: [
        ['brand', 'Corporate Identity', 'We defined a visual identity and messaging consistent with the consultancy’s proposition.'],
        ['web', 'Web Development', 'We designed and developed a website that presents services and makes contact easier.'],
        ['target', 'Digital Positioning', 'We aligned the brand, content and web experience to communicate its specialization.']
      ]
    }
  };
  const paths = {
    web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m12 12 8-8"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M17 5a3 3 0 0 1 0 6m2 4a6 6 0 0 1 2 4v2"/>',
    flow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6a3 3 0 0 1 3 3v6M15 18H9a3 3 0 0 1-3-3V9"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    brand: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>'
  };
  function markup(key, lang, compact = false) {
    return (data[key]?.[lang === 'en' ? 'en' : 'es'] || []).map(([icon, title, text]) =>
      `<li class="case-impact__pillar"><svg class="case-impact__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[icon]}</svg><h4 class="case-impact__title">${title}</h4>${compact ? '' : `<p class="case-impact__description">${text}</p>`}</li>`
    ).join('');
  }
  function render(lang) {
    document.querySelectorAll('[data-case-pillars]').forEach(list => {
      const key = list.dataset.casePillars;
      const next = lang === 'en' ? 'en' : 'es';
      if (list.dataset.impactLanguage !== next) {
        list.innerHTML = markup(key, next, !!list.closest('#casos-exito'));
        list.dataset.impactLanguage = next;
      }
    });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-impact-visible');
      observer.unobserve(entry.target);
    }), {threshold: .1});
    document.querySelectorAll('.case-impact:not(.is-impact-visible)').forEach(list => observer.observe(list));
  }
  return {data, markup, render};
});
