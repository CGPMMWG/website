# Home service illustrations

Four original, transparent SVG resources share the same blue glass materials, beveled edges, lighting and ambient shadows:

- `marketing.svg`: three ascending bars and a growth arrow, separated from the bars.
- `digital.svg`: overlapping browser windows and an embossed code symbol.
- `data.svg`: a translucent dashboard, ring chart and bars.
- `ai.svg`: three glass cubes connected by curved cables.

The editable source is `js/service-glass-art.js`. The home embeds these SVGs so their individual pieces can animate. Standalone SVG files use the same source. Rebuild both localized card grids and the SVG assets with `node scripts/build-service-glass-cards.cjs`.

Copy, tags and destinations live in `js/service-glass-cards.js`. Artwork enters a viewport-aware queue, one card every 1.1 seconds, then floats subtly. Hover and keyboard focus reveal a queued illustration immediately. Reduced-motion preferences show complete illustrations without motion. Styling is scoped to the four home cards in `css/service-glass-cards.css`.
