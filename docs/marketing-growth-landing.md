# Marketing & Growth — landing comercial

La ruta sigue siendo `servicios/marketing-automation.html`, con su equivalente en `en/servicios/`. La implementación no modifica las otras divisiones ni los casos individuales. No se realizó commit, push ni publicación.

## Componentes y archivos creados

- `js/marketing-landing-data.js`: textos ES/EN, seis especialidades, casos y datos ficticios de las demostraciones. Exporta ilustraciones SVG de cristal reutilizables.
- `js/marketing-landing-render.js`: render estático y compartido de las secciones y demos. El contenido comercial queda disponible en el HTML, sin depender del render inicial de JavaScript.
- `js/marketing-landing.js`: acordeón sincronizado con las demos, CRM, filtros, embudo, brand board, panel lateral accesible, carrusel y animaciones al hacer scroll.
- `css/marketing-landing.css`: estilos acotados a `body.marketing-page`, composición y responsive.
- `scripts/build-marketing-landing.cjs`: construcción de ambas páginas, preservando navegación, rutas, footer oficial y metadatos de identidad.
- `scripts/check-marketing-landing.cjs`: pruebas responsive e interactivas.
- `scripts/export-marketing-og.cjs`: imagen de vista previa para redes; no sustituye el dashboard real.
- `img/services/marketing-growth-dashboard.png`: preview de 1200 × 630.

Archivos modificados: ambas páginas de Marketing & Growth, `scripts/seo-pages.json` (solo su registro de Marketing & Growth) y `js/marketing-dashboard.js` (protección del contador para evitar valores negativos en el primer frame). Metadatos, Open Graph y el esquema FAQ están actualizados en ambos idiomas.

## Interacciones

Las cuatro demos contienen exclusivamente datos ilustrativos. El CRM permite cambiar de vista y recorrer los próximos pasos. El embudo permite explorar cinco etapas. Los filtros de plataforma y período recalculan inversión, costo por lead, conversiones, ROAS y la curva simulada. El brand board permite alternar tres direcciones visuales de NOVA, una marca ficticia.

Cada especialidad abre un diálogo lateral con descripción, problemas, servicios, entregables según alcance y contacto. Incluye cierre por Escape, botón y exterior, foco contenido/restaurado y bloqueo de scroll sin perder posición.

El carrusel tiene botones, teclado, navegación táctil y tres enlaces originales. Las recreaciones se identifican como «Vista ilustrativa». No contienen resultados numéricos ni testimonios inventados.

## Recursos y uso confirmado

Se reutilizan el logo original de TrendMakers y los logos originales de ProntoLED, Letratec y GOPE Consulting. Las ilustraciones de las seis especialidades están construidas con SVG y CSS.

La franja muestra Google Ads, Meta, LinkedIn y Google Analytics, presentes en los servicios y la implementación existente. No se agregó HubSpot, Google Tag Manager, Semrush o Mailchimp sin confirmación de uso. El footer conserva sus recursos y enlaces institucionales existentes.

No se encontraron capturas web/fotografías reales de los tres casos. Los mockups son recreaciones identificadas como ilustrativas. Las capturas originales permitirían sustituir sus interiores sin cambiar el componente.

## Construcción y validación

```powershell
node scripts/build-marketing-landing.cjs
$env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
node scripts/export-marketing-og.cjs
node scripts/check-marketing-landing.cjs
```

La suite recorre español e inglés a 1920, 1440, 1366, 1024, 768, 390 y 375 px. Comprueba H1 único, estructura, recursos, enlaces locales, ausencia de overflow, grillas, indicadores, cuatro demos, seis paneles, restauración del foco, carrusel, FAQ y movimiento reducido. Las capturas de revisión se guardan en `.validation/marketing-final-*.png`.

Resultado: las 14 combinaciones de idioma/resolución y la prueba de movimiento reducido pasaron. Las dos páginas tienen metadatos consistentes con la configuración SEO, un único H1 y un único grafo JSON-LD. El chequeo global detectó además diez referencias antiguas a `#problema` en ocho páginas ajenas a esta landing, vinculadas a la sección de la home retirada previamente. No se modificaron esas páginas por el alcance exclusivo de este rediseño.

## Reutilización

La separación entre contenido, render, estilos e interacciones permite adaptar problemas/demos, especialidades, casos, metodología y FAQ a otras divisiones. Las demás páginas no cargan estos módulos. El dashboard reutiliza el componente HTML/CSS/SVG ya existente y mantiene todos sus datos de ejemplo en `TMMarketingDashboardData`.
