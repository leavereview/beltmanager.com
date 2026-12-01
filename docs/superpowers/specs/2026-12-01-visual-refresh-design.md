# BeltManager site visual refresh: design (option B)

**Decided:** John, 1 Dec 2026 ("go with your recommendation", option B). Review: Notion "BM site visual review (1 Dec 2026)".

## Why
The site is on brand (app colours and Archivo headings already) but looks like a generic SaaS template: every section is
pill + centred heading + belt-colour underline + grey text + three icon cards, and the product is barely shown. Goal: make it
appealing and clearly "martial arts software", by showing the real product and borrowing the app's visual language.

## Scope
- **Home page and the main software pages** (/martial-arts-software/, /dojo-management-software/, /karate-school-software/,
  then the other style and feature pages): rebuild around the product.
- **Blog and tool pages:** polish only (dedupe repeated photos, new photos, fix layout bugs).
- Not in scope: a full rebrand, new pages, copy rewrites. Keep every title, H1/H2 text, meta description and internal link
  unless the 21 Dec SEO batch changes it (e.g. the planned hero line "Free for up to 25 students").

## Constraints
- **SEO freeze:** home and money pages are frozen until **Mon 21 Dec 2026**. Build and preview on `feat/visual-refresh`;
  ship in the 21 Dec batch, after John's OK (merging to `main` deploys).
- Build must pass `verify-seo.js` and `verify-us-copy.js`. US wording. No testimonials, ratings or invented stats.
- Performance: LCP stays under ~2.5 s on mobile; videos are muted, `playsinline`, lazy, with posters; honour
  `prefers-reduced-motion` (show the poster, no autoplay).
- Images: no claim that photos show real customers. AI-generated photos (fal.ai, John's account) are illustrative only:
  photoreal, no logos or readable text, nothing British, children shown in group or mid-distance shots.

## Design elements taken from the app (`~/Projects-code/beltmanager/src/app/globals.css`)
- Canvas `#F6F7FB` sections with white cards (`#FFFFFF`, line `#E6E8EF`), ink `#14161F`, muted `#5B6170`.
- Orange identity `#F0530E` for large accents/icons only; CTAs `#C0420B` / hover `#A83A0A` (already in tailwind).
- Archivo 900 uppercase for big section titles (like the app's DASHBOARD header), via CSS `text-transform` so heading text
  is unchanged in the HTML.
- Belt-colour chips and "White → Blue" progression rows; stat tiles (big number + label); tatami green `#1E6B4F` for
  attended/ready states; phone frames for the parent app.

## Building blocks (new components)
- `AppFrame` (browser chrome or phone frame around a screenshot or loop), `LoopVideo` (MP4 + WebM + poster),
  `BeltChip` / `BeltProgression`, `StatTile`, `PageHero` with a product visual for the money pages, and a canvas/white
  section rhythm to replace the repeated pill + underline block.

## Assets
- New US-worded app screenshots: `public/images/app/us/` (captured from a local throwaway DB, fictional US school).
- Three loops (attendance on phone, parent RSVP, belt-test list): `public/videos/`.
- Photos: generated with fal.ai once John saves an API key to `~/.config/fal/key`; shot list in the Notion review page.

## Bugs fixed on the way
- `FeaturedAnswer` and `BreadcrumbsEnhanced` render outside the page container on the money pages, /compare/ and the
  calculator (flush against the left edge).

## Left to the builder
Exact section order per page, crops, which screenshot goes where, and component APIs.
