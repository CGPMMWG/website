# Homepage client portfolio

Only the `#casos-exito` section in `index.html` and `en/index.html` is replaced. Individual case pages and other homepage sections are preserved.

The desktop layout uses a 32 / 68 split with equally tall columns. Three client selectors control a project scene and an integrated navy testimonial band. Letratec is selected by default. All three testimonials retain the original full wording and authors; each CTA keeps its original localized case URL.

Desktop supports hover and click. Tabs support focus, Enter/Space, arrow keys, Home and End. Mobile uses a horizontal logo selector, position indicators and horizontal swipes on the project. Transition duration is 500 ms; scene zoom, cursor parallax, card entry and active borders respect reduced motion. There is no auto-rotation.

Source: `js/home-portfolio-data.js`, `js/home-portfolio.js`, `css/home-portfolio.css`. Build: `node scripts/build-home-portfolio.cjs`. The existing language selector synchronizes the new section without replacing focused controls.

Resources and their limitations are documented in `img/portfolio/README.md`. The mockups are conceptual compositions using original logos and, where available, actual public website captures. Letratec blocked automated capture, so its screen is explicitly conceptual rather than presented as its live website.

Validation: `node scripts/check-home-portfolio.cjs` checks ES/EN at 375, 768, 1024, 1440 and 1920 px, default selection, synchronized testimonials/links, keyboard, hover, click, touch swipe, translated labels, equal column heights, resources, overflow and reduced motion. Visual captures are stored in `.validation/portfolio-*.png`.

No production publishing.
