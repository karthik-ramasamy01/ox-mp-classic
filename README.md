# Oxford Master Painters — classic edition

A quiet, classic single-page site: `index.html`, `styles.css`, `main.js`. No build step, no libraries.
The original (colourful, 3D) site lives separately in `../oxford-master-painters`.

## Brand — painted-ring seal with two upright brushes
All in `brand/` — pure vector, text converted to outlines, so they print sharply at any size.
Two painted strokes form the circle — the father's bolder stroke on the left, the son's slimmer one on the right —
and their two brushes stand upright inside it, the father's taller. Royal-green seal
lettered OXFORD MASTER PAINTERS · OXFORD'S BEST. No monogram, no crown, no "Ltd".
- `logo-seal.svg` (on green) / `logo-seal-cream.svg` (light paper) — the primary logo.
- `logo-horizontal.svg` / `logo-horizontal-cream.svg` — website header, invoices, signage, van.
- `logo-mark.svg` / `logo-mark-cream.svg` — the painted ring on its own. `favicon.svg` — browser icon.
- `seal-ring.svg` + `seal-emblem.svg` — the seal split in two for the website (the ring turns slowly).
- `business-card-front.svg` / `business-card-back.svg` — 85 × 55 mm with 3 mm bleed (ask for gold foil).
- `concepts/`, `concepts-2/` — the directions we considered; `archive-*` — earlier versions.

Colours: Royal green `#1D4A39` (deep `#163C2E`) · light green `#ECF2EC` · Antique gold `#C8AD72` · Cream `#F1EADB`.
Fonts: Cinzel (capitals), Cormorant Garamond (headings), EB Garamond (text), Pinyon Script (signature line).

## Motion (kept deliberately subtle)
On page load, once: the father's and son's brushes paint the two strokes of the circle, then lift into the
centre and stand upright (`main.js`, "Hero seal"). The seal's lettered ring turns once every ~2 minutes; a soft light passes over the seal every few seconds;
on computers a faint gold glow follows the mouse. All of it switches off for "reduce motion" users.

## Enquiries
`FORM_ENDPOINT` at the top of `main.js` — paste the Formspree address to receive enquiries by email.
Until then "Send enquiry" opens the visitor's email app; "Send on WhatsApp" always works.

## Before going live
Confirm with Shaban: father-and-son wording, review figures (9.8 / 36+), the FAQ answers (section in `main.js`) — no murals and no wallpapering,
and the privacy notice retention periods.
