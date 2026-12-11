# Oxford Master Painters — classic edition

A quiet, classic single-page site: `index.html`, `styles.css`, `main.js`. No build step, no libraries.
The original (colourful, 3D) site lives separately in `../oxford-master-painters`.

## Brand — "Two Strokes"
All in `brand/` — pure vector, text converted to outlines, so they print sharply at any size.
Inside a ring painted by the father (bolder stroke, left) and the son (slimmer stroke, right), their two brushes
stand upright — the father's taller — each over the stroke it has just painted, long and short. Royal-green seal
lettered OXFORD MASTER PAINTERS · OXFORD'S BEST. No monogram, no crown, no "Ltd".
- `logo-seal.svg` (on green) / `logo-seal-cream.svg` (light paper) — the primary logo.
- `logo-horizontal.svg` / `logo-horizontal-cream.svg` — website header, invoices, signage, van.
- `logo-mark.svg` / `logo-mark-cream.svg` — the emblem on its own. `favicon.svg` — browser icon.
- `seal-ring.svg` — the lettered ring (the website turns it slowly).
- `business-card-front.svg` / `business-card-back.svg` — 85 × 55 mm with 3 mm bleed (ask for gold foil).
- `options*/`, `concepts*/` — the directions we explored; `archive-*` — earlier versions.

Colours: Royal green `#1D4A39` (deep `#163C2E`) · light green `#ECF2EC` · Antique gold `#C8AD72` · Cream `#F1EADB`.
Fonts: Cinzel (capitals), Cormorant Garamond (headings), EB Garamond (text), Pinyon Script (signature line).

## Motion (kept deliberately subtle)
- The hero logo paints itself: the father's brush paints the left of the ring, the son's follows up the right, both
  brushes come to stand in the middle, then the two strokes beneath them are painted in — long, then short.
  A moment later the seal becomes a clock showing the visitor's own time: the strokes fade, gold hour marks
  appear, the father's brush becomes the minute hand and the son's the hour hand, and a gold dot runs round the
  ring for the seconds.
  It replays whenever the logo comes back into view and when you return to the tab.
- The lettered ring turns slowly; a soft light passes over the seal now and then; on computers a faint gold glow
  follows the mouse. All of it switches off for "reduce motion" users.

## Enquiries
`FORM_ENDPOINT` at the top of `main.js` — paste the Formspree address to receive enquiries by email.
Until then "Send enquiry" opens the visitor's email app; "Send on WhatsApp" always works.

## Publishing an update
Browsers may keep the old files for ~10 minutes. `index.html` and `privacy.html` load `styles.css?v=…` and
`main.js?v=…` — change that number (e.g. to today's date and time) whenever you change those files, so
visitors get the new version straight away.

## Before going live
Confirm with Shaban: father-and-son wording, review figures (9.8 / 36+), the FAQ answers (section in `main.js`) — no murals and no wallpapering,
and the privacy notice retention periods.
