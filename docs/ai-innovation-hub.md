# AI & Innovation Hub

Rediseño local de `servicios/ia-hub.html` y su equivalente en inglés. Se conservan las URLs, el header, el logo y el footer existentes.

## Implementación

- Hero con cubo de cristal original, globo de puntos en Canvas, órbitas SVG, entrada escalonada, reflejo y movimiento sutil.
- Cinco simulaciones con datos predefinidos: contenido, consultas, oportunidades, seguimiento y CRM. Cada una muestra pasos, campos, acciones y borradores diferentes.
- Los borradores se editan en memoria y se aprueban únicamente dentro de la simulación. No hay envíos ni conexiones con servicios externos.
- Seis tarjetas con paneles accesibles, aplicaciones, ejemplo de implementación, acceso a la demo correspondiente y reserva con el Calendly existente.
- Diagnóstico de cuatro preguntas con navegación atrás, selección múltiple de herramientas y recomendaciones deterministas. Pondera tarea principal, objetivo, volumen de consultas y herramientas seleccionadas. No solicita datos personales ni estima ahorros.
- Metodología interactiva, siete preguntas frecuentes y cierre con líneas de energía.

## Archivos

Datos y traducciones: `js/ai-hub-data.js`. Render: `js/ai-hub-render.js` y `js/ai-hub-art.js`. Interacciones: `js/ai-hub-interactions.js`. Movimiento y Canvas: `js/ai-hub-visual.js`. Estilos: `css/ai-hub.css`.

El componente compartido `js/service-landing-ui.js` admite un panel personalizado y permite gestionar las FAQ desde cada división. Se verificó la compatibilidad con Digital Development y Business Consulting & Data.

Recurso generado individual: `img/services/ai/crystal-cube.webp`. Los otros cinco íconos se dibujan mediante SVG. Vista social: `img/services/ai-innovation-hub.png`, 1200 × 630.

## Reconstrucción y verificación

`node scripts/build-ai-hub.cjs` reconstruye ambas páginas. `scripts/check-ai-hub.cjs` verifica cinco tamaños por idioma, las cinco simulaciones, edición y aprobación, seis paneles, diagnóstico y movimiento reducido. `scripts/check-ai-hub-final.cjs` verifica recursos, contraste, capturas, FAQ y regresión del componente compartido; también exporta la vista social.

Las animaciones decorativas se pausan fuera de pantalla. Canvas detiene sus cuadros fuera de pantalla o con la pestaña oculta. `prefers-reduced-motion` muestra una composición estática y elimina las órbitas animadas.

Cambios locales, sin publicación.

## Refinamiento de servicios y energía

Los seis paneles ahora detallan alcance, entregables, requisitos iniciales y revisión humana, además de aplicaciones y ejemplo. Las traducciones adicionales están en `js/ai-hub-details.js`.

`js/ai-hub-energy.js` calcula tres conexiones a partir de la posición real del cubo y de cada bloque. Recalcula con cambios de tamaño y de contenido, con trazado específico para columnas y mobile. El infinito incorpora hilos SVG, partículas y respiración de luz sobre el recurso de cristal; se pausa fuera de pantalla y respeta movimiento reducido.

`scripts/check-ai-energy.cjs` verifica alineación de los tres extremos, paneles completos y ausencia de desbordes en ambos idiomas a 375, 1024 y 1440 px, además del modo de movimiento reducido.
