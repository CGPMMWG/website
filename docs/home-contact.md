# Homepage contact

Only the Spanish/English homepage contact section is replaced. It keeps `id="contact-form"`, the existing Formspree action `https://formspree.io/f/xyzwvwop`, POST method, and existing names `name`, `company`, `email` and `project`. Company is now optional as requested, with a new optional `phone` field. Native checkboxes submit repeated `services` values without JavaScript. The JavaScript adapter also maintains a readable `services_summary` hidden field. Existing hidden inputs are retained by the scoped builder; the previous form had no additional hidden antispam configuration.

## Files

- `js/home-contact-data.js`: bilingual copy and static renderer.
- `css/home-contact.css`: scoped navy/blue glass layout, responsive fields, selection states, validation, success/error visuals and reduced motion.
- `js/home-contact.js`: validation and presentation states, readable service summary, safe first-name rendering, reset and back-to-hero navigation, ambient pause/parallax and mobile floating-button avoidance.
- `scripts/build-home-contact.cjs`: replaces only the two homepage contact sections and their required asset references. It preserves form action/method/attributes and the existing WhatsApp URL. Other homepage markup, metadata, navigation and footer are unchanged.

The Earth background reuses the local WebP resources from the cinematic hero. It loads lazily, pauses outside the viewport and uses lower intensity on mobile. The new form participates in the shared viewport entrance gate; fields reveal on arrival and are shown immediately when focused.

## Existing submission integration

`js/analytics.js` continues to own the asynchronous POST, FormData, Accept header, AbortController timeout, duplicate guard, consent-aware analytics and confirmed-success condition. Its only new behavior is dispatching `tm-form-state` events for forms carrying `data-home-contact-form`. Other forms retain their existing transport and UI behavior.

States are `pending`, `success`, `error` and `settled`. Success is displayed only after an HTTP-successful JSON response with `ok: true`, matching the existing integration. Data resets only after that confirmation. Failed, unconfirmed and aborted requests retain entered values and selections. First names are inserted with `textContent`, never as HTML. Legacy homepage translation mapping/snapshots skip this owned section so language changes do not overwrite its live controls or entered values.

Without JavaScript the form retains native validation and performs a conventional POST to the same endpoint. No new service or destination is introduced.

## Validation

```
npm run build:contact
npm run check:contact
npm run check:seo
node scripts/check-consent.cjs
```

The contact checks cover both languages at 375, 768, 1024, 1440 and 1920 pixels. They validate required fields, email format, optional company/phone, multiple service values, spinner/disabled state, duplicate submission prevention, confirmed success, safe name rendering, retries after HTTP/rate-limit/network/unconfirmed errors, data preservation, reset, language changes, mobile floating-button avoidance and the native no-JavaScript POST fallback. Every Formspree request is intercepted and fulfilled locally; no real test inquiry is sent.

Before/after comparisons confirm that other homepage sections, navigation, footer and metadata are unchanged apart from necessary asset version references. Changes remain local and are not published to production.
