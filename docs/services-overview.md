# General Services page

Local redesign of `servicios/index.html` and `en/servicios/index.html`. No changes to the homepage, individual division pages, shared navigation implementation or shared locale system. Not published.

## Implementation

- `js/services-overview-data.js`: Spanish/English copy, the four existing URLs, six recommendation mappings, original SVG glass illustrations and line icons.
- `js/services-overview-render.js`: semantic static markup for the hero, radiogroup, four horizontal division blocks, connected journey and contact CTA.
- `js/services-overview.js`: keyboard selection, 350 ms recommendation transitions, connection highlights, parallax, scroll reveals, sequential journey and visibility handling.
- `js/services-overview-3d.js`: the official isotype geometry with its four bars, reused local Three.js renderer and outline helper. One native render pass, no full-screen bloom recomposition. A local SVG fallback remains available when WebGL is unavailable.
- `css/services-overview.css`: scoped styles, responsive layouts, staged entrance and reduced motion.

The page reuses the existing code-window SVG, crystal cube WebP, official isotype, fonts, campaign platform icons and shared header. Additional visuals are SVG/CSS, not screenshots of the reference. Illustrative interfaces contain no numerical statistics, results claims or testimonials.

The former Services index had no institutional footer; the existing ES/EN institutional footer from Team is reused, preserving its assets and links. The original floating WhatsApp/email links, social links, header URLs and Calendly booking URL remain available. The existing locale controller navigates between crawlable ES/EN URLs. The new renderer also supports locale-generated HTML with a mismatched source-language body.

## Build and verification

```powershell
npm.cmd run build:services
$env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
npm.cmd run check:services
npm.cmd run check:seo
```

The focused build writes only the two Services index files. The site-wide SEO build regenerates other pages, so it is not run against the active workspace for this limited-scope task.

Checks cover ES/EN at 375, 768, 1024, 1440 and 1920 px, all recommendation mappings and URLs, the secondary AI link, keyboard selection, contact URL, hero hover connections, dropdown and language navigation, reduced motion, WebGL fallback, no-JS division navigation, missing resources and overflow. Full-page screenshots are saved in `.validation/services-overview-{lang}-{width}.png`.

## Wide / short viewport correction

The desktop hero now budgets its content against viewport height. Type size is constrained by both width and height; the graphic group keeps its aspect ratio and fits within the remaining vertical space. The CTA and four graphic targets retain at least 15 px below them inside the hero.

Regression: `node scripts/check-services-overview-fit.cjs` covers ES/EN at 1692x693 with device scale factor 1.5, 2538x1040, 1920x700, 1440x700, 1366x620, 1024x768 and 375x812.
