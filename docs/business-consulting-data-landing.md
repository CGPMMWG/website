# Business Consulting & Data

Rutas conservadas: `servicios/data-analytics.html` y `en/servicios/data-analytics.html`. El contenido se centra en estrategia digital, marketing analytics, inteligencia comercial, conversión y valor de clientes/canales. Se excluyeron las secciones anteriores de consultoría financiera o administrativa generalista.

## Archivos creados

- `js/business-data.js`: contenido ES/EN, escenarios ficticios, segmentos, fórmulas puras e ilustraciones SVG.
- `js/business-render.js`: render compartido entre HTML estático y navegador de las cuatro demos y el análisis destacado.
- `js/business-hero.js`: dashboard HTML/CSS/SVG, contadores, embudo, gauge proporcional, tooltips y parallax.
- `js/business-interactions.js`: indicadores, escenarios del embudo, segmentos, sincronización ficticia de BI y panel ampliado de comparación.
- `css/business-data.css`: estilos específicos acotados a esta página.
- `scripts/build-business-landing.cjs`: construcción y metadatos ES/EN.
- `scripts/check-business-data.cjs`: pruebas matemáticas.
- `scripts/check-business-landing.cjs`: pruebas funcionales y responsive.
- `scripts/export-business-og.cjs`: imagen de vista previa para redes, no utilizada como interfaz.
- `img/services/business-data/`: seis ilustraciones SVG y logo de Looker.
- `img/services/business-consulting-dashboard.png`: preview Open Graph de 1200 × 630.

## Modificaciones y reutilización

Se modifican únicamente las dos páginas de esta división, su registro SEO y una condición compatible en `js/service-landing-ui.js` para permitir páginas sin carrusel de casos. Se reutilizan navegación, footer oficial, Inter, `css/marketing-landing.css`, render parametrizable, acordeones, tarjetas, paneles accesibles, línea de tiempo y FAQ. No se modifican la home, Academy ni el diseño de Marketing & Growth o Digital Development.

La división no presenta casos de éxito sin respaldo: el bloque central es un análisis ficticio claramente identificado.

## Demostraciones

1. Rendimiento por canal: cinco indicadores seleccionables, orden dinámico, barras proporcionales, conclusión y detalle mediante tooltips.
2. Embudo: cinco etapas, cuatro tasas ajustables, volúmenes, abandono, oportunidades no avanzadas, proyección y diferencia frente al escenario inicial.
3. Segmentos: selección de cuatro segmentos B2B, clientes, ticket, frecuencia, recurrencia, ingresos y costo publicitario por adquisición.
4. BI: seis fuentes ficticias, indicadores, serie acumulada de ingresos, tasa de cierre y actualización simulada.

La actualización de BI cambia un escenario compartido por hero, demos y análisis destacado. El escenario B está identificado como otro conjunto de datos ficticios; restablecer vuelve al A. No hay APIs ni persistencia de información personal.

## Fórmulas

- Costo por lead = inversión publicitaria / consultas.
- Costo publicitario por adquisición = inversión publicitaria / clientes adquiridos. No equivale al CAC total: excluye salarios, herramientas y otros costos comerciales.
- Tasa de cierre = clientes / consultas × 100.
- Conversión total = clientes / visitas × 100.
- ROAS = ingresos atribuidos / inversión publicitaria, expresado como multiplicador.
- Conversión de visitas a consultas = consultas / visitas × 100.
- Volumen proyectado de una etapa = volumen anterior × tasa / 100.
- Abandono = 100 − tasa de conversión. Oportunidades no avanzadas = volumen anterior − siguiente.
- Ingresos de un segmento = clientes × ticket promedio × frecuencia.
- El cambio absoluto de una tasa se expresa en puntos porcentuales. Por ejemplo, 40% → 50% son +10 puntos porcentuales; en el ejemplo implica 60 → 75 clientes (+15, equivalente a +25% relativo).

Se conservan valores continuos en los cálculos del embudo y se redondean los volúmenes presentados. Las divisiones con denominador cero devuelven un valor seguro de cero para evitar NaN o Infinity en estos escenarios.

Escenario A reconciliado: 12.000 visitas, 600 consultas, 60 clientes, USD 4.000 de inversión y USD 20.000 de ingresos atribuidos. Cierre: 10%; conversión total: 0,5%; ROAS: 5×. Google: CPL 15, adquisición publicitaria 60, cierre 25%. Meta: 2,5; 50; 5%. LinkedIn: 15; 120; 12,5%.

El gauge usa una escala explícita 0–100% y un arco normalizado con `pathLength=100`: un valor de 10% ocupa el 10% del recorrido, sin exagerar visualmente la proporción.

Las barras del embudo interactivo son proporcionales al volumen respecto de las visitas iniciales: 100%, 5%, 2,5%, 1,25% y 0,5% en el escenario A. Los valores se mantienen legibles fuera de las barras. El simulador identifica dinámicamente la mayor caída proporcional. Las series acumuladas del BI utilizan ponderaciones que suman uno en cada escenario, de modo que su punto final coincide con los ingresos atribuidos.

## Tecnologías y recursos

Se muestran Google Analytics 4, Looker Studio, Power BI y Python, presentes en la implementación o el contenido previo del proyecto. No se agregaron HubSpot, GTM, Search Console, Sheets, Excel o SQL como tecnologías utilizadas sin confirmación. Los nombres de fuentes dentro del BI son solamente ejemplos simulados de conexiones, no cuentas conectadas ni certificaciones.

El logo de Looker conserva el path oficial distribuido por [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/looker.svg). Los demás reutilizan SVG locales. Todas las ilustraciones y dashboards están completos mediante código; no quedan recursos gráficos pendientes.

## Validación

```powershell
node scripts/build-business-landing.cjs
node scripts/check-business-data.cjs
$env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
node scripts/export-business-og.cjs
node scripts/check-business-landing.cjs
```

La suite incluye ES/EN a 1920, 1440, 1366, 1024, 768, 390 y 375 px, fórmulas y reconciliación de totales, controles, sincronización entre secciones, paneles, comparación ampliada, FAQ, enlaces, recursos, movimiento reducido y regresión básica de las otras dos divisiones. Capturas: `.validation/business-final-*.png`.

Resultado: aprobaron las 14 combinaciones de idioma/resolución, las fórmulas y conciliación de ambos escenarios, las cuatro demos, seis especialidades, comparación ampliada, diez FAQ, movimiento reducido y regresión básica de Marketing & Growth y Digital Development. No se detectaron errores de consola, recursos faltantes ni desbordamiento horizontal en esta división.

No se realizó commit, push ni publicación.
