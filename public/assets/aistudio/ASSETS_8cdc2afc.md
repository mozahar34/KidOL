# KidOL Web — Assets & Copyright-Safety Audit

Every visual, typographic, and audio resource in KidOL is strictly free, self-contained, offline-capable, and safe for open hosting on GitHub Pages.

## Illustrations & Icons (100% Original Inline SVG)

- **Location:** `data/svg-art.js`, `icons/icon.svg`, `icons/icon-maskable.svg`
- **Coverage:** 35 distinct original lesson illustrations (`apple`, `ball`, `banana`, `bird`, `boat`, `book`, `bread`, `car`, `cat`, `clock`, `cloud`, `compass`, `cup`, `dog`, `fish`, `flower`, `globe`, `heart`, `house`, `kite`, `leaf`, `moon`, `music`, `pencil`, `planet`, `rain`, `rainbow`, `seed`, `shell`, `smile`, `star`, `sun`, `train`, `tree`, `turtle`) plus 2 curriculum aliases (`sparkle_star`, `gentle_cloud` — 37 artwork IDs total), inline SVG brand mark (`renderBrandMark`), hero garden banner, 3 age-world cards, and 14 UI icons. Zero `<img>` tags in `index.html` or `app.js` so no image can ever fail to load.
- **License / Provenance:** Original vector SVG artwork created for KidOL.
- **External dependencies:** **None.** Zero stock photos, zero hotlinked URLs, zero paid packs, zero external image CDNs.

## Bundled Typography (SIL Open Font License 1.1)

- **Location:** `assets/fonts/` (total ~94 KB)
  - `fredoka.ttf` (35 KB) — Rounded display font for English words and headings
  - `nunito.ttf` (39 KB) — Friendly high-legibility body font
  - `noto_sans_bengali.ttf` (21 KB) — Dedicated Bengali (`বাংলা`) script font paired with `line-height: 1.72` and `letter-spacing: 0`
- **License:** SIL Open Font License (OFL) — bundled locally with zero external Google Fonts CDN calls or tracking.

## Audio & Pronunciation (`data/audio.js`)

- **Browser Mode:** Native **Web Speech API** (`window.speechSynthesis` / `SpeechSynthesisUtterance`) ranking the best free built-in `en-US` or `en-GB` voice (preferring local/natural/Google voices) with `voiceschanged` support and a live voice status + Test Voice button inside Settings.
- **Android WebView Preview Mode:** Optional `window.KidOLNative` bridge backed by Android `TextToSpeech` (`en-US` / `en-GB`).
- **Free Offline Fallback:** Zero-API-key **Web Audio API** gentle C-major pentatonic chime (`playGentleChime`) so Listen / Slow buttons are never dead-silent when a browser or emulator has no voice pack installed.
- **External audio files / API keys:** **None.**

## Third-Party Libraries & Trackers

- **JavaScript dependencies:** **None** (100% vanilla ES modules).
- **Analytics / Ads / Cookies / Login SDKs:** **None.**
- **Persistence:** Strictly local browser `localStorage` (`kidol_web_prefs_v1`).
