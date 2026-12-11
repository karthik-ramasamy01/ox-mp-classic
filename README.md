# Oxford Master Painters — classic edition

A quiet, classic single-page site: `index.html`, `styles.css`, `main.js`. No build step, no libraries.
The original (colourful, 3D) site lives separately in `../oxford-master-painters`.

## Brand — green swatch circle, painted strokes, two brushes
All in `brand/` — pure vector, text converted to outlines, so they print sharply at any size.
A circle of green paint swatches sits inside two painted gold strokes — the father's bolder one on the left,
the son's slimmer one on the right — and their two brushes rise from a gold hub in the centre, the father's
taller. Royal-green seal lettered OXFORD MASTER PAINTERS · OXFORD'S BEST. No monogram, no crown, no "Ltd".
- `logo-seal.svg` (on green) / `logo-seal-cream.svg` (light paper) — the primary logo.
- `logo-horizontal.svg` / `logo-horizontal-cream.svg` — website header, invoices, signage, van.
- `logo-mark.svg` / `logo-mark-cream.svg` — the emblem on its own. `favicon.svg` — browser icon.
- `seal-ring.svg` — the lettered ring (the website turns it slowly).
- `business-card-front.svg` / `business-card-back.svg` — 85 × 55 mm with 3 mm bleed (ask for gold foil).
- `options*/`, `concepts*/` — the directions we explored; `archive-*` — earlier versions.

Colours: Royal green `#1D4A39` (deep `#163C2E`) · light green `#ECF2EC` · Antique gold `#C8AD72` · Cream `#F1EADB`.
Fonts: Cinzel (capitals), Cormorant Garamond (headings), EB Garamond (text), Pinyon Script (signature line).

## Motion (kept deliberately subtle)
- The hero logo paints itself: the father's brush paints the left stroke, the son's follows up the right, then both
  rise into the hub. It replays whenever the logo comes back into view, when you return to the tab, and on hover.
- The lettered ring turns slowly one way; the green swatch circle turns slowly the other way.
- Visitors can spin the green circle: drag it, tap the gold hub, or press Enter/Space on the logo. It keeps
  momentum, then eases back to its slow drift.
- A soft light passes over the seal now and then; on computers a faint gold glow follows the mouse.
All of it switches off for "reduce motion" users.

## Enquiries
`FORM_ENDPOINT` at the top of `main.js` — paste the Formspree address to receive enquiries by email.
Until then "Send enquiry" opens the visitor's email app; "Send on WhatsApp" always works.

## Before going live
Confirm with Shaban: father-and-son wording, review figures (9.8 / 36+), the FAQ answers (section in `main.js`) — no murals and no wallpapering,
and the privacy notice retention periods.
