# Viewport-triggered entrances

`setupScrollAnimations` in `js/script.js` now keeps eligible text, cards and homepage components pending until they enter the visible viewport. It waits for the preloader and cinematic intro, including the intro's final interval, before starting any pending entrance. The header, cinematic renderer, navigation, footer and dialogs are excluded.

Each element enters once per page visit with a short opacity/vertical entrance and a bounded sibling stagger. Temporary inline properties override old forced-visible styles during the reveal and are restored afterwards. Descendant CSS animations stay paused while their parent is pending, and finite CSS details are rewound to their beginning. Legacy `animate__animated` load-time keyframes are disabled on managed elements to avoid a second fade after the viewport transition. A focus target is shown immediately, and reduced motion or unavailable IntersectionObserver keeps content visible.

The observer tracks dynamically inserted translated content, so switching languages does not expose new cards early. Readiness polling stops while the document is hidden and resumes on visibility change. No image, WebGL renderer, page content or link is replaced.

`window.TMScrollMotion.ready()` and `.inView(element)` coordinate the homepage's illustration modules. `tm-motion-ready` is dispatched when overlays clear, and `tm:reveal` bubbles from each element as its entrance begins. The service glass queue waits for its own card to enter. Impact icon strokes wait for their parent item/diagram, and its energy cycle remains paused before the diagram arrives. Portfolio entries use actual viewport intersection instead of a 120-pixel preload margin; the shared transition owns their entrance.

Validation:

```
node scripts/check-viewport-arrivals.cjs
node scripts/check-home-impact.cjs
node scripts/check-service-glass-cards.cjs
npm run check:seo
```

The arrival check plays the complete intro before scrolling in Spanish and English on mobile and desktop. It verifies that unseen elements and artwork queues remain pending, then enter on arrival, clean up temporary styles and do not replay during ordinary navigation. It also covers reduced motion and the homepage without JavaScript.
