# Carrying the driveschoolpro.com changes to beltmanager.com (21 Dec 2026)

**Goal:** more visitors starting a free account. Judged on sign-ups, not rankings.
**Sources:** DSP audit of 17 Dec (Notion "driveschoolpro.com design and conversion audit"), `docs/home-clarity-audit-2026-12-21.md`
in the DSP site repo, and `reference/driveschoolpro/search-to-signup-2026-12-18/` (competitors, best in class).
DSP code to copy from: `mydriveschool.software/src/components/` (`StickySignupBar`, `CookieConsent`, `Navigation`, `Footer`, `home/*`).

## beltmanager.com today (live site, clean browser, 21 Dec 2026)

- 375 x 667: 8 of 9 pages measured show no sign-up button on the first screen (only /martial-arts-school-software/ does).
- The cookie notice is 133 px, 20% of that screen, and "Accept All" is styled louder than "Decline".
- The homepage is 26.4 phone screens (375) and 20.7 (390); features are covered three times.
- The homepage hero never says "free until March 31, 2027", the strongest part of the offer.
- The phone menu is a flat list with sign-up last. The demo and app clips are hard to read on a phone.

## Site-wide

1. Slim one-row cookie notice, two equal buttons, small corner card from `lg`. Keep the labels "Decline" and "Accept All" and the
   `cookieConsent` storage key (GA, PostHog, Metricool and SignupSource read it).
2. Phone sign-up bar on every page except /privacy-policy/ and /terms/, above the notice, hidden while a page's own sign-up link or the
   footer's is on screen. Link: `appLink(pathname, 'sticky-bar')`; match `app.beltmanager.com/signin`.
3. One-screen phone menu: sign-up, log in, then rows, with Software folded. Desktop nav unchanged. All links stay in the page.
4. Footer lists fold under their headings on phones; add a "Cookie settings" button (`window.cookieConsent.revoke()`). Links unchanged.
5. `<meta name="color-scheme" content="light only">` (Safari 27.3 recolours light sites). 44 px tap targets.

## Homepage `/` (title, description, h1 and schema stay)

1. Hero: smaller h1 on phones, one short paragraph, button, offer line ("Free until March 31, 2027, then free for up to 25 students. No
   credit card."), "Watch the 70-second demo" (opens the YouTube demo in a dialog; keep the VideoObject schema), take-attendance clip.
2. "How big is your school?" tiles that start sign-up (`tile-small`, `tile-larger`): up to 25 students, and more than 25. Secondary links
   to /free-martial-arts-software/ and /pricing/.
3. Product sections, one clip and one link each: groups and attendance, parent app (with store badges), belt testing. Then families
   and tuition with a cropped still of `family-account.webp`.
4. Keep the H2 "Martial arts database software for your students" and its text and links (search term, #57).
5. Founder note (facts from /about/ only), pricing summary with a sign-up button, five FAQs, closing call to action over the
   kids-class photo.
6. Replace the solutions grid with a plain link list, so all 11 software pages and the revenue calculator keep their homepage link.
   Cut: stats row, feature grid, "How it works", styles block, calculator band.
7. Correct the FAQ "Is BeltManager a US company?": US dates have been month-first since 3 Dec (app #610, #611, #613).

/pricing/: add "Get started free" to the hero.

## Not carried over

- Reviews and star ratings: BeltManager has no real attributable reviews. Leave the section out.
- School-name field: BeltManager sign-up is email only, so there is nothing for it to fill.
- Lexend headings: the site already has its own headline face (Archivo).
- /uk/ homepage redesign: US first. It still gets everything site-wide.

## Clips

`scripts/render-home-clips.py` writes `public/videos/home/<name>.mp4` and `<name>-poster.webp` (864 x 1080). Step start times:

| Clip | Steps (seconds) |
| --- | --- |
| take-attendance | 0 Open tonight's class, 2.37 Tap who's here, 5.47 Saved as you go |
| add-to-a-group | 0 Open the group, 2.4 The next class knows, 5.0 Every regular, listed |
| parent-app | 0 Open the app, 2.8 Tap Check in, 5.7 Both kids are in |
| belt-test | 0 Tap Pass, 2.27 Award the belt, 4.17 It's on their record |

## Approaches

- **Site-wide batch plus homepage in one pull request (chosen):** one deploy, one reset of each page's reading period.
- Two pull requests: easier to review, but the homepage would be reset twice.
- Copy the DSP pages as they are: wrong brand, and it assumes reviews and a sign-up field BeltManager does not have.

## Success

Weekly sign-ups whose first page was the homepage (`School.signupLandingPage`), reviewed 30 Jan 2027. Baseline still to be read.
Checks before the pull request: build, `npm test`, first screen at 375 and 390, no sideways scroll, menu, footer, notice and dialog.
