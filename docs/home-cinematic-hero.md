# Hero cinematográfico de TrendMakers

Se reemplazó únicamente el hero de `index.html` y `en/index.html`. La siguiente sección conserva su contenido y recibe el scroll del nuevo CTA. Header, enlaces y resto de la home se mantienen. La detección de fondo oscuro de `navigation.js` reconoce el nuevo contenedor.

## Secuencia

La secuencia espera a que termine el preloader y se decodifiquen los fondos y las fuentes. Las escenas duran 2,05, 2,05 y 2,65 segundos; la escena final aparece a los 6,75 segundos y permanece disponible. El tiempo se pausa con la ventana oculta y mantiene el tiempo real aunque bajen los FPS.

Se puede saltar con el botón, Escape o al comenzar a hacer scroll. `sessionStorage` reproduce la intro una vez por sesión. Hay un botón discreto de reproducción. Movimiento reducido muestra directamente la escena final. El CTA funciona incluso sin JavaScript o WebGL mediante un respaldo SVG.

## Modelo y recursos

El isotipo es una malla Three.js, con extrusión y bisel, construida a partir de la máscara alfa de `img/logo1.png`. Sus contornos conservan la silueta oficial, con simplificación subvisual de 1,3 px para evitar bordes escalonados. Incluye material físico con transmisión, entorno de iluminación, capa de reflejos, bordes de energía, órbitas, partículas y respuesta al cursor. El pixel ratio se limita y el renderizado se pausa fuera del viewport y con la pestaña oculta.

Geometría: `img/home-cinema/isotype-geometry.json`. Respaldo: `img/home-cinema/isotype-fallback.svg`. Three.js r180 se almacena localmente en `js/vendor/three/` junto con su licencia MIT.

Fondos generados con la herramienta integrada imagegen, sin textos, logos ni interfaces. Archivos finales: `img/home-cinema/earth-1920.webp`, `circuits-1920.webp`, `space-1920.webp`, y versiones de 960 px. El conjunto de fondos de mayor tamaño pesa aproximadamente 360 KB.

## Prompts finales de los fondos

**Earth:** Create ONE cinematic photorealistic premium technology website background, landscape 16:9. No text, no typography, no UI, no logos. View from space at night over Earth, curved glowing electric-blue atmospheric horizon across lower half, South America clearly visible in foreground with accurate continent silhouette and warm city lights, deep navy nearly black star field in upper half, restrained blue violet nebula on upper right, brilliant cyan-white sunrise at center horizon with subtle violet flare. Earth fills lower 55%, stars and dark empty upper 45% reserved for live headline. Spectacular realistic clouds, ocean, atmospheric glow, cinematic international technology launch quality. Entire scene full bleed.

**Circuits:** ONE cinematic 16:9 landscape clean background plate for a technology website animation. NO text, NO typography, NO logos, NO UI or header. Camera skimming over a realistic dark futuristic circuit board that curves into Earth's glowing electric-blue horizon, central blank square dark glass microprocessor in middle distance at x50% y52%, cyan electric circuit paths streaming from foreground into processor, violet energy lanes on right, detailed tiny components and metallic reflections, shallow depth of field, space navy black star field in upper 40%, bright cyan-violet sunrise at center horizon. Keep upper 35% dark empty for live headline. Match premium realistic Earth space photography transitioning into electronics, luminous blue/cyan/violet, extremely polished product launch visual. No symbols on chip, blank chip top.

**Space:** ONE clean cinematic background plate for premium technology website, landscape 16:9. NO text NO logo NO objects NO UI. Vast dark navy almost black space, very subtle fine blue stars. Reflective obsidian glass floor across bottom 18%, flowing thin luminous cyan blue violet fiber optic light trails sweeping from bottom left towards lower right, subtle particles concentrated in right half, soft electric blue and violet volumetric light offscreen right. Upper half and left 45% mostly clean dark negative space for live headline. Center right empty reserved for a real interactive 3D logo placed later by code. Beautiful restrained bloom, realistic reflections, sophisticated international technology launch aesthetic. Not busy, no planet, no emblem, no ring, no symbol.

## Código y validación

`css/home-cinema.css`, `js/home-cinema.js`, `js/home-cinema-3d.js`. Traducciones estáticas ES/EN y sincronización con el selector de idioma existente.

Reconstrucción: `node scripts/build-home-isotype.cjs` y `node scripts/build-home-cinema.cjs`. Verificación: `scripts/check-home-cinema.cjs` y `scripts/check-home-cinema-final.cjs`. Se comprueban 375, 768, 1024, 1440 y 1920 px; ambas versiones; secuencia, navegación, skip, Escape, sesión, scroll, movimiento reducido, respaldo estático, traducciones y pausa fuera de pantalla.

Publicada en GitHub Pages desde la rama main.

## Definición de las cuatro barras

`js/home-isotype-shape.js` conserva los recortes interiores exactos y limita los tangentes de suavizado exterior para evitar autointersecciones. Esto corrige el hueco que podía quedar relleno al triangular la malla. Los cuatro canales tienen un ribete independiente; el cristal utiliza un reflejo de superficie y bloom selectivo sobre las zonas luminosas.

`scripts/check-isotype-cutouts.mjs` verifica mediante rayos que los cuatro huecos quedan abiertos y las cuatro barras permanecen sólidas, tanto en la cara plana como en la extrusión. `scripts/check-home-logo.cjs` comprueba los cuatro canales, los shaders y la composición a 375, 1024 y 1440 px.

## Estabilidad del reflejo animado

El reflejo móvil se integra en el shader de la propia superficie, sin una segunda cara superpuesta. El material utiliza reflejos del entorno en lugar de refracción de pantalla. Las luces del entorno tienen bordes suaves y los buffers de bloom usan RGBA8 sin multisampling para evitar artefactos de transparencia y compatibilidad.

`scripts/check-home-logo-motion.cjs` captura seis posiciones del cursor durante la animación a 375 y 1440 px, comprueba errores de shaders, las cuatro barras y el CTA. Se revisaron las secuencias capturadas sin observar los cuadrados negros reportados.

La prueba `scripts/check-home-cinema-timing.cjs` retiene el preloader y las descargas de fondos para verificar el arranque y los tiempos de lectura en ES/EN, desktop y mobile.

La intro se marca como vista al comenzar, para no repetirse al recargar a mitad de la secuencia. El scroll permanece libre y la termina por rueda, gesto de un dedo o scroll del body/teclado. Saltar intro tiene un objetivo de al menos 44 px.

Mensaje vigente: El mundo cambió. / La tecnología evolucionó. / La manera de competir también. / Tu empresa está preparada? / Hagamos que lo esté.

El reloj de la intro usa tiempo visible real, con un intervalo de respaldo independiente de requestAnimationFrame. Evita que una baja de FPS alargue la tercera escena. Se verificaron frames demorados 300 ms en 390 y 1440 px.

## Estabilidad de la escena completa

El hero usa ahora un render nativo de una sola pasada, sin recomponer alpha y bloom en buffers de pantalla completa. Se conserva el material, geometría y animación del logo. El canvas se redimensiona solo ante un cambio real y su resolución interna se limita a 2,5 millones de píxeles. Fondo y canvas tienen pintura aislada; se elimina la perspectiva global y las promociones permanentes de los fondos.

Prueba de 12 capturas sucesivas por viewport, con movimiento de cursor, en 390, 1440 y 2520 px: sin errores WebGL ni caídas bruscas de luminancia. Esta prueba local no reproduce todos los drivers o navegadores posibles.
