# Visual refresh: the 10 photos (fal.ai)

Part of the visual refresh (`2026-12-01-visual-refresh-design.md`). Shot list from the Notion page
"BM site visual review (1 Dec 2026)".

**Status (1 Dec 2026, evening):** generated, reviewed and placed (see "What was made" at the end).
The key is in `~/.config/fal/key` (John's fal.ai account, copied from his own earlier project).

## Rules
- Photoreal, candid, natural light. No logos, no readable text, no flags, nothing British (signage,
  school uniforms, accents in decor). A mix of ages and backgrounds.
- Children only in group or mid-distance shots, never a close-up of a child's face.
- Illustrative only: never captioned or described as a real customer or school.
- Review every image at full size: hands (finger count, grips), belts (knot, both ends, one colour per
  belt, sensible colour for the rank), gis (lapels, no fused fabric), faces in the background, any
  pseudo-text on walls. Regenerate anything wrong.
- Landscape 3:2, saved as WebP at 2400 px wide (`public/images/photos/`).

## Prompts
Shared suffix: `Candid documentary photograph, natural window light, 35mm lens, realistic skin and
fabric texture, a modern martial arts school in an American suburb, plain walls with no signs, no
text, no logos, no flags, no lettering or patches on uniforms.`

| # | File | Use | Prompt |
|---|------|-----|--------|
| 1 | `instructor-tying-belt` | Hero / "who it's for" band | A martial arts instructor in a black belt kneels to adjust the belt of a young student in a white uniform, seen from the side at mid-distance, other students blurred in the background of a bright dojo with mats. |
| 2 | `kids-class-bowing` | Home, replaces the stretching photo | A group of about ten children of mixed backgrounds in white uniforms with colored belts stand in a line and bow to their instructor, wide shot from behind the instructor, morning light on the mats. |
| 3 | `parent-phone-matside` | Parent app section | A parent sits on a bench at the side of the mat looking at a phone, smiling; behind them, out of focus at mid-distance, a kids' class trains. |
| 4 | `instructor-tablet-arrivals` | Attendance section | An instructor in a black belt stands at the edge of the mat holding a tablet as adult and teen students arrive and bow onto the mat, mid-distance shot. |
| 5 | `belt-promotion` | Belt testing section | A belt promotion: an instructor presents a new folded belt to a student at mid-distance while family members in casual clothes clap from chairs at the side of the mat. |
| 6 | `bjj-adults-rolling` | /bjj-gym-software/ | Two adults in blue and white gis grappling on a mat at a Brazilian jiu-jitsu academy, other pairs training behind them, low angle. |
| 7 | `taekwondo-kids-pads` | /taekwondo-school-software/ | A taekwondo class of children in white doboks practicing kicks on handheld pads held by teen assistants, wide mid-distance shot. |
| 8 | `kickboxing-padwork` | /mma-gym-software/, /kickboxing-gym-software/ | An adult kickboxer throwing a kick into Thai pads held by a coach in a gritty gym with heavy bags, motion in the moment. |
| 9 | `belt-rack` | Banner / texture, belt guides | A close-up of martial arts belts hanging in color order on a wooden wall rack: white, yellow, orange, green, blue, purple, brown, black, shallow depth of field. |
| 10 | `owner-office-laptop` | Business blog posts | A martial arts school owner in a black training top works on a laptop at a small desk in the dojo office, a window onto the mats behind them. |

## Script
Run from the repo root once the key exists (it never prints the key). It makes two candidates per
prompt so there is a choice, and writes JPEGs to a scratch folder for review.

```js
// node generate-photos.mjs <outDir>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
const key = readFileSync(`${homedir()}/.config/fal/key`, 'utf8').trim();
const outDir = process.argv[2];
mkdirSync(outDir, { recursive: true });
const SUFFIX = ' Candid documentary photograph, natural window light, 35mm lens, realistic skin and fabric texture, a modern martial arts school in an American suburb, plain walls with no signs, no text, no logos, no flags, no lettering or patches on uniforms.';
const SHOTS = { /* file: prompt, from the table above */ };
for (const [file, prompt] of Object.entries(SHOTS)) {
  const res = await fetch('https://fal.run/fal-ai/flux-pro/v1.1-ultra', {
    method: 'POST',
    headers: { Authorization: `Key ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: prompt + SUFFIX, aspect_ratio: '3:2', raw: true, num_images: 2, output_format: 'jpeg', enable_safety_checker: true }),
  });
  if (!res.ok) throw new Error(`${file}: ${res.status} ${await res.text()}`);
  const { images } = await res.json();
  for (const [i, img] of images.entries()) {
    writeFileSync(`${outDir}/${file}-${i + 1}.jpg`, Buffer.from(await (await fetch(img.url)).arrayBuffer()));
  }
  console.log(file, images.length);
}
```

Then convert the chosen ones: `npx sharp-cli -i <in>.jpg -o public/images/photos/<file>.webp resize 2400 --quality 80`
(or a two-line sharp script).

## Where they go
- Home: #2 in the "Built for every style" band (replaces the taekwondo stock photo).
- Money pages: #1/#4/#5 as a photo band under the hero or beside the attendance and belt-test copy; #6, #7, #8 on their style pages.
- Blog: the four photos still used twice (`blog-instructor`, `blog-dojo-interior`, `blog-bjj`, the black-and-white karate portrait) get #6, #9, #10 and #3 so no photo repeats.

## What was made (1 Dec 2026)

**Model.** The first run used the script above (`fal-ai/flux-pro/v1.1-ultra`, raw). All 20 images failed
the rules: "American suburb" made it add US flags to almost every wall, and it put patches, brand
logos and pseudo-text on gis, gloves and shorts, plus two-colour belts. A one-image test of four
models with stricter prompts picked `fal-ai/nano-banana-pro` (2K, 3:2, two candidates per shot): it
obeyed "no flags, no patches, no text" and got belts and hands right. The stricter prompts drop
"American suburb" and add: bare plain white walls; completely plain uniforms with no patches, badges,
embroidery, logos or lettering; no flags, posters, signs or text; each belt one solid colour. The run
scripts and both prompt sets are in that session's scratchpad (not kept).

**Spend:** about $4.60 on fal.ai at list prices: $1.20 for the first run, about $0.70 for the model
test, $2.70 for the nano-banana-pro run (18 images at $0.15).

**Chosen** (each checked at full size for hands, belts, gis, background faces and text):

| Photo | Notes |
|---|---|
| `instructor-tying-belt` | Child in profile, full body in frame. Tiny unreadable gi tags at the hem. |
| `kids-class-bowing` | Group shot; instructor bowing back. |
| `parent-phone-matside` | Kids' class out of focus behind. |
| `instructor-tablet-arrivals` | Adults and teens, belts yellow to brown. |
| `belt-promotion` | Folded blue belt, families clapping. |
| `bjj-adults-rolling` | Closed guard. The bottom player wears a purple belt. |
| `taekwondo-kids-pads` | Teen assistants hold plain black pads. |
| `kickboxing-padwork` | Gritty gym, plain gear. |
| `belt-rack` | Exactly white, yellow, orange, green, blue, purple, brown, black. |
| `owner-office-laptop` | Faint, unreadable mark on the laptop lid. |

Files: `public/images/photos/<name>.webp` (2400×1600) and `<name>-1200.webp`, centre-cropped to 3:2;
plus `<name>.jpg` (1600 px) for the four blog heroes, because blog images become `og:image` and
some link previews still skip WebP.

**Placed:**
- Home "Built for every style" band: `kids-class-bowing` (replaces the taekwondo stock photo).
- `PhotoBand` (new, `src/components/visual/PhotoBand.astro`) after the first band under the hero:
  /martial-arts-software/ `instructor-tying-belt`, /dojo-management-software/
  `instructor-tablet-arrivals`, /karate-school-software/ `belt-promotion`, /bjj-gym-software/
  `bjj-adults-rolling`, /taekwondo-school-software/ `taekwondo-kids-pads`, /mma-gym-software/ and
  /kickboxing-gym-software/ `kickboxing-padwork`. 3:2 on mobile, 2:1 from `md`.
- Blog heroes (each photo was used by two posts): bjj-belts-order-complete-guide → `bjj-adults-rolling`,
  karate-belt-order-complete-guide → `belt-rack`, cost-to-open-gym → `owner-office-laptop`,
  gym-crm-software-guide → `parent-phone-matside`. Their twins keep the old photo.
- Not placed: judo, billing, CRM, scheduling and free pages (no judo-specific shot; the rest show the
  product).
