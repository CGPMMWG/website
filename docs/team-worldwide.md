# TrendMakers Worldwide

The section is exclusive to `equipo/index.html` and `en/equipo/index.html`, directly after DNA and culture, before leadership and the team presentation. All existing numbered sections, content, URLs, photographs, founder biography, tools, header/footer and contact integration are preserved. Worldwide is numbered 06 and contains no clocks, city-time list, visible globe controls or commercial buttons.

## Supplied globe preserved

The user-provided `TrendMakers-Worldwide.html` is the source of the WebGL shader, spherical texture projection, initial South America view, 3D route coordinates, projection and Canvas2D connection/particle drawing. These are retained in `js/team-worldwide.js`. The original embedded 1774×887 night texture and 504×505 static fallback are extracted into local WebP files under `img/team/worldwide/`; no external texture provider or new rendering library is introduced.

Only the real WebGL/Canvas renderer is used during normal operation. The supplied static globe is retained for unavailable/failed WebGL, failed texture loading, context loss or JavaScript being unavailable. The fallback is not the primary globe implementation. Its small original control remnants at the image edge are clipped by CSS.

## Interaction and performance

- Slow auto rotation, city lighting, blue atmosphere, animated routes and the Buenos Aires origin pulse use the supplied rendering code.
- Drag with mouse or horizontal touch to rotate. Motion decays naturally after release. A click/tap pauses or resumes rotation. Arrow keys rotate; Space/Enter toggle motion; Home restores the original view.
- `touch-action: pan-y pinch-zoom` keeps vertical page scrolling and browser pinch zoom available. The pointer handler claims horizontal touch intent only and does not prevent default vertical scrolling.
- Heavy texture/WebGL initialization starts within 450 pixels of the section. Continuous drawing stops outside the visible globe and in hidden tabs. Pixel density is bounded and rendering is limited to roughly 30 fps.
- Reduced motion starts paused and suppresses entrance animations. Manual rotation remains available; explicit resume is an opt-in interaction.
- Language changes dispose old animation frames, observers, listeners and GPU resources before mounting the translated replacement.

## Files and checks

- `js/team-i18n.js`: bilingual text and static section markup.
- `css/team-worldwide.css`: isolated midnight layout and responsive globe presentation.
- `js/team-worldwide.js`: lazy loading, interaction, rendering, lifecycle and fallbacks.
- `scripts/build-team.cjs`: includes the new local assets on Team only.

```
node scripts/build-team.cjs
node scripts/check-team-worldwide.cjs
node scripts/check-team.cjs
npm run check:seo
```

Checks cover ES/EN at 375, 768, 1024, 1440 and 1920 pixels; section order; unchanged preexisting content and protected files; absence of clocks/controls; lazy texture loading; two live canvases; click/keyboard interaction; offscreen pause; reduced motion; language replacement; static no-JavaScript and unavailable-WebGL fallbacks. Mouse inertia/deceleration and native horizontal/vertical touch gestures were also checked in the browser. Changes remain local, without publication.
