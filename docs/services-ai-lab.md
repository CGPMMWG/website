# Services: AI & Innovation Hub and AI Lab

The shared AI Lab is available from block 04 of the Spanish and English Services overview and from the diagnosis section of the AI & Innovation Hub division. The AI division uses the same three-step questions, processing sequence, recommendation engine, contact draft and PDF exporter. Its five scenario simulations remain separate and unchanged. Changes remain local; no production publication is performed.

## Files and build

- `js/services-ai-lab-art.js`: scoped SVG crystal cube, energy paths and block markup.
- `css/services-ai-lab.css`: responsive feature and modal styles, animation and reduced-motion fallback.
- `js/services-ai-lab-data.js`: bilingual copy and pure local recommendation engine.
- `js/services-ai-lab.js`: three-step diagnosis, results, keyboard handling and contact review.
- `js/services-ai-lab-pdf.js`: browser-generated A4 PDF using local fonts and the official logo.
- `js/services-overview-render.js`: delegates only division 04 to the new block renderer.
- `scripts/build-services-overview.cjs`: includes the local assets in both Services pages.

Run `npm run build:services` to regenerate only `servicios/index.html` and `en/servicios/index.html`.

## Recommendation contract

`TMAILabData.recommend({industry, size, task, customIndustry, detail}, language)` returns a serializable versioned result containing the answer summary, solution, context, scope, five workflow stages, benefits, possible technologies and next step. It handles ten task categories plus an exploratory fallback. Industry, team size and supported context keywords refine the recommendation.

The UI calls `TMAILabData.provider.generate(input, language)`, which currently returns a Promise resolved entirely in the browser. A future n8n/Ollama backend adapter can implement this same contract. No endpoint, API key or network provider is configured. Any future transfer of answers requires an explicit product and privacy decision.

## Privacy and contact

Answers exist only in memory, are discarded on close or restart, and are not written to browser storage. There is no automatic transmission or external AI request. The editable contact draft is reviewed before the visitor explicitly opens email or WhatsApp. A separate link retains the existing booking destination.

The PDF is generated locally without collecting personal details. Its compact editorial layout uses a navy brand header, an answer strip, a connected workflow beside a benefits/tools panel, a scope note and a contact banner. It contains the summary, recommendation, workflow, benefits, possible technologies, next step and contact information. Its pages are rendered as high-resolution images within a valid PDF; text is not selectable. Contact buttons, email and website have native clickable link annotations. Long content uses additional pages instead of truncation. All eleven task categories were exported in both languages and verified to fit one page for the standard healthcare/single-person example; longer context can use continuation pages.

## Validation

- `npm run check:ai-lab`: 1,452 language/industry/size/task combinations, keyword and exploratory scenarios; browser checks in Spanish and English at 375, 768, 1024, 1440 and 1920 pixels.
- Browser checks cover answer preservation, all eleven task outcomes, progress, cancellation, keyboard navigation, Escape, focus restoration, editable contact links, downloads, reduced motion, overflow, console errors and absence of third-party answer transmission.
- Generated Spanish and English PDFs were opened and every page inspected visually.
- `npm run check:services`: existing overview interactions, links, header menus, language switching and no-JavaScript navigation.
- `npm run check:seo`: site structure and metadata checks.
- A before/after scope comparison verifies unchanged protected files and unchanged Services markup outside block 04.
- `node scripts/check-ai-assessment.cjs`: AI division integration in both languages at mobile and desktop widths, including back navigation, processing, PDF downloads, focus restoration and existing specialty-to-simulation routing.
