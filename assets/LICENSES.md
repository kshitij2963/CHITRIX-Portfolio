# CHITRIX Studio — Bundled Assets & Licenses

All fonts, imagery, monograms, and UI graphics are bundled locally inside `assets/` so the portfolio renders reliably offline and in any hosting environment without external CDN requests.

## Fonts (`assets/fonts/`)
- **Cormorant Garamond** (weights 400, 500, 600, 700 — normal & italic, `latin` + `latin-ext` WOFF2)
  - Source: `@fontsource/cormorant-garamond`
  - License: SIL Open Font License 1.1 (`assets/fonts/CORMORANT-GARAMOND-OFL-LICENSE.txt`)
- **DM Sans** (weights 400, 500, 600, 700 — normal, `latin` + `latin-ext` WOFF2)
  - Source: `@fontsource/dm-sans`
  - License: SIL Open Font License 1.1 (`assets/fonts/DM-SANS-OFL-LICENSE.txt`)

## Studio Imagery (`assets/images/`)
- `hero-desk.jpg` — Custom-generated editorial still-life photograph (antique walnut writer's desk, parchment, inkwell, brass-nib quill). Bundled for CHITRIX Studio.
- `practice-ledger.jpg` — Custom-generated editorial still-life photograph (open linen-bound sketchbook, brass fountain pen, ink bottle, dried leaf). Bundled for CHITRIX Studio.
- `mind-storyteller.jpg` — Anonymous backlit silhouette portrait representing The Storyteller (bundled for CHITRIX Studio).
- `mind-builder.jpg` — Anonymous backlit silhouette portrait representing The Builder (bundled for CHITRIX Studio).
- `mind-interpreter.jpg` — Anonymous backlit silhouette portrait representing The Interpreter (bundled for CHITRIX Studio).
- Note: All image containers also ship with layered CSS parchment/walnut gradients and engraved SVG fallback artwork if an image is missing or fails to load.

## Ambient Looping Videos (`assets/video/`)
- `hero-ambient.mp4` — Seamless 10-second ambient candlelit writer's desk loop rendered locally from CHITRIX Studio's own `hero-desk.jpg` artwork (no external stock dependency).
- `ink-ambient.mp4` — Seamless 12-second dark amber-and-espresso abstract ink haze loop procedurally generated locally for CHITRIX Studio.
- Note: Both video layers fall back automatically to static studio imagery / warm CSS gradients if video playback is unavailable or `prefers-reduced-motion` is enabled.

## Locally Bundled Animation Libraries (`assets/vendor/`)
- **GSAP + ScrollTrigger** (`v3.12.7`) — `gsap.min.js`, `ScrollTrigger.min.js` (Standard No-Charge GreenSock License — free for personal and commercial portfolio sites).
- **Lenis** (`v1.1.20`) — `lenis.min.js`, `lenis.css` (MIT License).

## Illustrated Monograms & Concept Mockups
- All three team *ex libris* monograms (K, T, M), the animated quill nib cursor, and the three Selected Practice concept previews are self-contained inline vector graphics authored specifically for CHITRIX Studio.
