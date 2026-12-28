# Team page assets

- `founder.webp`: real photograph of Matías Gottler supplied by the user. Current source: 676 × 676 pixels, converted to WebP without altering the source image. Displayed in a compact circular crop, grayscale by default and in color on hover.
- `team.webp`: replace with a real panoramic team photograph when available. The current image is an abstract composition, not a photograph of invented people. Its editable source is `team-placeholder.svg`.
- `team-en.webp` and `team-placeholder-en.svg`: English variants of the temporary graphic. Once `teamImageIsPhoto` is true, both languages use the same real `team.webp` photograph.
- Recommended new founder photograph: **1200 × 1500 pixels** (4:5), with space around the head and shoulders.
- Recommended team photograph: **1800 × 720 pixels** (5:2), keeping people inside the central area for mobile cropping. For a group photo that cannot be cropped, change `.tm-team-panorama img` to `object-fit: contain`.

After replacing the panorama, set `teamImageIsPhoto: true` in `js/team-config.js` and run `node scripts/build-team.cjs` to update its alternative text in both languages. LinkedIn and the optional members list are configured in that file. No member cards render while the list is empty.

`js/team-i18n.js` holds all team copy and the seven-section template. `css/team.css` styles only this page. `node scripts/build-team.cjs` rebuilds the Spanish and English team pages without rebuilding other pages.

Technology SVG marks are from [Simple Icons](https://simpleicons.org/) via `cdn.simpleicons.org`; Microsoft, Power BI and OpenAI use the Simple Icons v11 catalog on jsDelivr. Marks identify working tools; they do not indicate partnership or certification. Their trademarks remain with their respective owners. Preserve the SVG shapes and do not apply the team color palette to the original marks. CSS grayscale is removed on hover.
