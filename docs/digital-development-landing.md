# Digital Development — landing interactiva

Rutas conservadas: `servicios/web-ecommerce.html` y `en/servicios/web-ecommerce.html`.

## Archivos creados

- `js/digital-landing-data.js`: contenido ES/EN, datos iniciales ficticios, catálogo, especialidades e ilustraciones SVG.
- `js/digital-demos-render.js`: render compartido entre build y navegador de las cuatro demos.
- `js/digital-demos.js`: pedidos, búsqueda, filtros, estados, carrito, checkout simulado, comparación e integraciones. Estado exclusivamente en memoria.
- `js/digital-hero.js`: aplicación Kanban y smartphone con secuencia de 14 segundos, pausa, sincronización, confirmación y movimiento reducido.
- `js/service-landing-ui.js`: patrones reutilizables de acordeón, panel lateral accesible, carrusel, FAQ y entradas al viewport, basados en Marketing & Growth.
- `css/digital-landing.css`: recursos y extensiones específicas, acotadas a Digital Development.
- `scripts/build-digital-landing.cjs`: build ES/EN y SEO.
- `scripts/check-digital-landing.cjs`: validación responsive y funcional.
- `scripts/export-digital-og.cjs`: preview para redes.
- `img/services/digital/`: seis SVG de especialidades, dos fotografías de productos ficticios y cuatro logos de tecnologías.
- `img/services/digital-development-app.png`: preview para redes de 1200 × 630.

## Archivos modificados y reutilización

Se modifican únicamente las dos páginas de Digital Development, su registro en `scripts/seo-pages.json` y las opciones aditivas del render compartido `js/marketing-landing-render.js`. Este último permite inyectar contenido, demos y tecnologías manteniendo el comportamiento por defecto de Marketing & Growth.

Se reutilizan sin modificar su diseño: `css/marketing-landing.css`, la navegación flotante, la tipografía Inter, el footer oficial, tarjetas, carrusel de proyectos, línea de tiempo, CTA y FAQ. No se modifican la home, las otras divisiones ni las páginas individuales de casos.

## Demostraciones

1. Pedidos: crear con cliente ficticio, buscar, filtrar, cambiar estado, abrir detalle y restablecer.
2. Tienda NOVA: catálogo, imágenes originales generadas, categorías, búsqueda, ficha, cantidades, carrito, eliminación y checkout ficticio. No solicita datos bancarios ni personales.
3. Antes/después: marca ficticia NOVA, control nativo accesible por teclado/táctil y vistas Desktop, Tablet y Mobile.
4. Integration Hub: seis etapas, iluminación secuencial y log local. No emite documentos, envía mensajes ni conecta cuentas.

Todas las demos se identifican como interactivas con datos ficticios y pueden reiniciarse. Ningún estado se persiste en localStorage ni se transmite a servidores.

## Recursos pendientes

Los casos utilizan los logos originales de Letratec y GOPE Consulting. No se encontraron capturas reales de los sitios: los interiores de navegador y smartphone son recreaciones identificadas como «Vista ilustrativa». Podrán sustituirse por capturas originales sin cambiar el componente.

## Comandos

```powershell
node scripts/build-digital-landing.cjs
$env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
node scripts/export-digital-og.cjs
node scripts/check-digital-landing.cjs
```

La suite recorre ambos idiomas en 1920, 1440, 1366, 1024, 768, 390 y 375 px, verifica recursos y enlaces, prueba las cuatro demos, los seis paneles, el carrusel de dos casos, diez FAQ, sincronización y pausa del hero, movimiento reducido y regresión básica de Marketing & Growth. Las capturas se guardan en `.validation/digital-final-*.png`.

Resultado: aprobaron las 14 combinaciones de idioma/resolución, la sincronización del pedido #1042, la pausa de la secuencia, las operaciones de las cuatro demos, los seis paneles y las diez FAQ. No se detectaron errores de consola, recursos faltantes ni desbordamiento horizontal en Digital Development. También aprobaron movimiento reducido, enlaces locales y la regresión básica de Marketing & Growth. Los metadatos de ambas versiones coinciden con la configuración SEO y contienen un único H1 y un único grafo JSON-LD con diez preguntas.

No se realizó commit, push ni publicación.
