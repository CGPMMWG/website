# Team: mission, vision and culture

The Team page keeps its existing hero, disciplines, tool ecosystem, founder biography and portrait, team image and profiles, career link, navigation and footer. The technology ecosystem follows the disciplines, followed by mission/vision and culture, and culture now includes six values. Eyebrow numbers run from 01 through 09, with Worldwide after culture and before leadership. Existing section identifiers and internal links are preserved.

## Implementation

- `js/team-i18n.js`: static ES/EN copy and rendering; retains the first four values and adds continuous evolution and integrity.
- `js/team-purpose-art.js`: local SVG compass, connected globe and six glass illustrations with instance-specific gradient/filter identifiers.
- `css/team-purpose.css`: scoped additions with equal mission/vision cards, a three-column desktop values grid, two tablet columns and a single compact mobile column.
- `js/team-purpose-motion.js`: pointer lighting and illustration depth; pauses animation outside the viewport and when the document is hidden; respects reduced motion and cleans up observers after language changes.
- `scripts/build-team.cjs`: rebuilds only the two Team HTML files and preserves their existing navigation/footer. It no longer rewrites the shared SEO registry for an unchanged title/description.

## Validation

Run with the local browser configured via `CHROME_PATH`:

```
node scripts/build-team.cjs
node scripts/check-team.cjs
node scripts/check-team-purpose.cjs
```

Checks cover Spanish/English at 375, 768, 1024, 1440 and 1920 pixels, eight ordered sections, six values, all 30 tools, existing photos and links, equal card heights, unique SVG identifiers, overflow, reduced motion, offscreen pause and complete static content without JavaScript. When `.validation/team-before-*.html` and the scope snapshot are present, the purpose check also compares unchanged page sections, metadata, founder biography, navigation/footer, original values and protected files against the previous version.

No production publication is performed.
