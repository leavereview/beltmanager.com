# BeltManager SEO: Number-One Keywords Plan

**Goal:** Get beltmanager.com to number 1 in the US for the "dojo management software" family by 31 Mar 2027, and onto page one for the main "martial arts software" buyer terms by 30 Jun 2027.

**Approach:** Give every target keyword exactly one page (the map below), remove the cases where two or three of our pages compete for the same search, then earn links, because the buyer terms sit at positions 46 to 85 and page edits alone will not move them to page one. No new pages. On-page edits wait until the 21 to 22 Nov changes have had four weeks.

**Tech stack:** Astro, Tailwind, TypeScript. `npm run build` runs `astro check`, `scripts/verify-seo.js` and `scripts/verify-us-copy.js`. Deploy with `./deploy.sh beltmanager.com` from the parent folder.

**Evidence:** Search Console (`sc-domain:beltmanager.com`, country `usa`, 31 Oct to 27 Nov 2026); DataForSEO pulls of 2 Nov 2026 (`~/seo/dataforseo-nov-2026/`) and 30 Nov 2026 (`~/seo/dataforseo-app-2026-11-30/`); Notion "Martial arts software SEO review (Nov 2026)".

## Global constraints

- US first. US wording; the copy check fails the build on UK terms.
- No edits to pages changed on 21 to 22 Nov before **Mon 21 Dec 2026**, except correcting a wrong fact.
- No new pages in this plan. No "app" pages, no "[competitor] alternative" pages.
- No claims about a competitor without John's OK. Competitor prices only from the vendor's own page, with the checked date.
- No testimonials, no invented statistics. Prices: Free up to 25 students, $29, $49, $79.
- Every page change gets a row in Notion "📝 BM SEO change log" and an `enhanced-report.js --log-change` entry.
- Do not merge or deploy before John's OK.
- Search Console figures: always filter by country; never quote worldwide rows.

## Keyword to page map

One page owns each keyword. Other pages may link to the owner with that keyword as the link text, but must not use it in their title, H1 or H2s.

| Keyword family | US searches/month | US position (28 days to 27 Nov) | Owner page |
| --- | --- | --- | --- |
| dojo software (110); dojo management software (30); free dojo management software; karate dojo management software | about 140 measured; free and karate variants not measured | 27 average; owner page at 4.4 when shown | `/dojo-management-software/` |
| martial arts software (390); martial arts management software (140); martial arts gym / studio / club / membership software (50 to 70 each) | about 800 together | 63 to 85 | `/martial-arts-software/` |
| martial arts school software; martial arts school management software | under 10 | 46 and 56 | `/` (home) |
| best martial arts software (30) | 30 | 67 | `/blog/best-martial-arts-software/` |
| karate school software; karate club software (50); karate app (50) | about 100 | 67 to 80 | `/karate-school-software/` |
| mma gym software (90) | 90 | 78 | `/mma-gym-software/` |
| martial arts billing software (70) | 70 | 73 | `/martial-arts-billing-software/` |
| martial arts crm (30) | 30 | 59 | `/martial-arts-crm/` |
| martial arts scheduling software | under 10 | 61 | `/martial-arts-scheduling-software/` |
| martial arts attendance software; martial arts attendance app (10) | about 10 | 87 | decided in Task 5 |
| karate belt order (18,100) | 18,100 | 46 | `/blog/karate-belt-order-complete-guide/` |
| martial arts belts; belt order (general) | not measured | 36 | `/blog/martial-arts-belt-order-complete-guide/` |
| beltmanager; belt manager | almost none yet | app subdomain at 6 | `/` (home) |

## Targets

| Keyword | Now | 31 Jan 2027 | 31 Mar 2027 | 30 Jun 2027 |
| --- | --- | --- | --- | --- |
| dojo management software (US) | 27 | 10 or better | top 3 | 1 |
| free dojo management software (US) | 13 | 5 or better | 1 | 1 |
| martial arts school software (US) | 46 | 30 | 20 | 10 |
| martial arts software (US) | 71 | 50 | 30 | 10 |
| karate belt order (US) | 46 | 30 | 20 | 10 |
| beltmanager (brand) | not ranking as home page | 1 | 1 | 1 |
| Referring domains (links from other sites) | not measured: Task 1 | +5 | +15 | +30 |

These are proposed targets, not forecasts. Review them on 21 Dec against the fresh numbers.

---

## Phase 1: this week (nothing here touches a frozen page's content)

### Task 1: Record the baseline

- [ ] Save the 31 Oct to 27 Nov US and UK numbers for every keyword in the map to Notion, as a page "BM SEO baseline: 30 Nov 2026" in HQ / Knowledge / SEO workbench (BM), next to the 14 Nov baseline.
- [ ] Add any map keyword missing from agentbox `growth-report/keywords-beltmanager.json` so the Monday report tracks it weekly.
- [ ] Record the current count of referring domains. Search Console's Links report (Chrome, `/u/1/`) is free; use it.

Done when: the Notion page exists and the next Monday report shows every map keyword.

### Task 2: Correct the wrong price in the roundup

**File:** `src/content/blog/best-martial-arts-software.md`

The first FAQ answer says BeltManager's paid plans are "£29 / £49 / £79 a month". The US site prices are $29, $49 and $79. This is a wrong fact, so it is outside the freeze.

- [ ] Change "£29 / £49 / £79" to "$29 / $49 / $79" in the FAQ answer.
- [ ] Search the file for any other "£" and for "grading" used for a US reader; fix those in the same commit.
- [ ] `src/content/blog/best-martial-arts-self-defense.md`: the meta description ends "Proven effective in 1,000+ real incidents." No source exists in the post, so it is an invented statistic. Delete that sentence. While in the file, change the title "Best martial arts self defense" to "Best Martial Arts for Self-Defense", matching the other post titles.
- [ ] `npm run build` passes. Log the change. Deploy after John's OK.

### Task 3: Listings and links (John's accounts; off-site, so no freeze)

Review sites already hold page-one places for our target searches: Capterra and G2 for "martial arts software" and "martial arts management software", GetApp and SaaSHub for "martial arts attendance app". A listing gets BeltManager onto those pages and gives a link.

- [ ] John: create free listings on Capterra (covers GetApp and Software Advice), G2, SaaSHub and AlternativeTo. Category "martial arts software". Link to `https://beltmanager.com/`. Decline paid placement.
- [ ] Claude: draft the listing copy (short and long description, feature list, pricing) from `pricing.astro` and `martial-arts-software.astro` so every listing says the same thing.
- [ ] Claude: list 20 US sites that link to free tools like ours (association resource pages, school-owner blogs, instructor forums) and could link to `/attendance-sheet-template/`, `/black-belt-timeline-calculator/` or `/dojo-revenue-calculator/`. Put them in Notion with a contact route. John approves before any outreach email is sent.

Done when: four listings are live and the 20-site list is in Notion.

---

## Phase 2: Mon 21 Dec 2026 review

### Task 4: Re-run the report and decide

- [ ] Pull Search Console for 24 Nov to 18 Dec, US and UK, for every keyword in the map, with the page shown for each.
- [ ] For each keyword family, record: average position, which of our pages Google showed, and the share of impressions that went to the owner page.
- [ ] Apply the gates in Tasks 5 to 8. Skip any task whose gate is already met.

---

## Phase 3: on-page work, after 21 Dec

### Task 5: Make the dojo page the only answer for "dojo" searches

**Gate:** do this if the owner page gets under 80% of the impressions for "dojo management software" (it got 61% in November: 137 of 224).

**Files:** `src/pages/martial-arts-software.astro`, `src/pages/dojo-management-software.astro`, `src/utils/internalLinks.ts`

Findings so far: `/martial-arts-software/` links to the dojo page only from a related-links list, labelled "Dojo management". The home page links to it three times. Neither competing page uses the phrase in a heading, so Google's choice is being driven by links and overall strength, not wording.

- [ ] In `martial-arts-software.astro`, add one sentence in the opening definition section linking to `/dojo-management-software/` with the link text "dojo management software". Change the related-links label from "Dojo management" to "Dojo management software".
- [ ] In `internalLinks.ts`, confirm blog posts that mention "dojo management software" or "dojo software" link to the dojo page, not the home page.
- [ ] In `dojo-management-software.astro`, add an H2 "Free dojo management software" answering what the Free plan includes and where it stops (25 students), from `pricing.astro`. Add the same question to the page's FAQ so it enters the FAQ schema.
- [ ] Do not add "dojo management" to any heading on the home page or `/martial-arts-software/`.
- [ ] `npm run build` passes; the dojo page still has at least 2 inbound links in the verify output. Log, deploy after OK, request indexing for both pages in Search Console.

### Task 6: One page for "best martial arts software"

**Gate:** do this if both `/compare/` and the roundup still show for the query.

**Files:** `src/pages/compare/index.astro`, `src/content/blog/best-martial-arts-software.md`

- [ ] Retitle `/compare/` so it stops matching "best ... software": title and H1 "BeltManager vs Kicksite and Zen Planner: Side-by-Side". Keep its links to the roundup.
- [ ] Roundup: re-check every vendor price on the vendor's own page, update the figures and the "Verified" date, and move the answer to "which is best for a small school" into the first 100 words. **Needs John's OK before publishing: it states facts about competitors.**
- [ ] Build, log, deploy after OK.

### Task 7: The "martial arts software" family

**Gate:** always. This is the family with real volume (about 800 US searches a month across the variants).

**Files:** `src/pages/martial-arts-software.astro`, `src/pages/index.astro`

- [ ] `martial-arts-software.astro`: title to "Martial Arts Software for Schools, Gyms & Studios | BeltManager"; make sure "martial arts management software", "martial arts gym software", "martial arts studio software" and "martial arts membership software" each appear once in an H2 or its first sentence. Check the page still meets the 1,800-word pillar minimum.
- [ ] `index.astro`: keep "Martial Arts School Management Software" as the title. Remove any H2 on the home page that uses plain "martial arts software" as its main phrase, so the home page and the pillar stop overlapping.
- [ ] Point every in-body link whose text is "martial arts software" at `/martial-arts-software/`, not the home page.
- [ ] Build, log, deploy after OK.

Expectation: on-page work should move these from the 60s to the 80s into the 30s to 40s. Page one needs the links from Task 3 and Task 9.

### Task 8: "App" wording and attendance

**Files:** `src/pages/karate-school-software.astro`, plus the attendance owner page

- [ ] `karate-school-software.astro`: add an H2 "A karate app for your school and your families" covering the parent app and running the school from a phone, from existing product claims only. "Karate app" has 50 US searches a month and a school-software article already ranks first for it.
- [ ] Attendance: decide the owner. If `/attendance-sheet-template/` is on page one or two for "attendance sheet" searches on 21 Dec, leave it alone and add an "attendance tracking and attendance app" H2 section to `/martial-arts-software/`. If not, add that section to the template page. Record the choice in the map above.
- [ ] Build, log, deploy after OK.

### Task 9: Belt-order guides and ongoing links

**Gate for the guides:** do this if both belt guides show for "karate belt order".

- [ ] Make `/blog/karate-belt-order-complete-guide/` the owner of "karate belt order": the general guide links to it with that link text and drops "karate belt order" from its own headings.
- [ ] Monthly from January: send the approved outreach from Task 3 (up to 10 a month) and record replies and links won in Notion.

---

## Backlog from the December 2025 / January 2026 plans (not in this plan)

Checked 1 Dec 2026 against the live site. Source: iCloud `projects/karate 2/` (`00_MASTER_INDEX.docx`, `mydojo_seo_report.docx`, briefs 01 to 08). All eight briefed pages exist, as do the BJJ, taekwondo, scheduling, pricing, comparison, jiu-jitsu ranks, blue belt, marketing, retention, instructor pay and self-defense pieces. Still not built (volumes are Semrush US, Dec 2025):

| Idea | Volume | View |
| --- | --- | --- |
| Kung fu belt system guide | 480 | Students; belt cluster |
| What is the highest belt in martial arts? | 480 | Students; could be a section of the general belt guide instead of a page |
| Judo belt colors and order | 320 (DataForSEO: 720 US, 1,300 UK for "judo belt order") | Students; strongest UK case; links to /judo-club-software/ |
| How to start a martial arts school (plus business plan template) | not given | Owners at the right moment; the best buyer fit on this list |
| Martial arts student management page | not given; GSC "martial arts student tracking software" 135 impressions at 69 | Better as a section of /martial-arts-software/ than a new page |
| Kids self-defense / women's self-defense | 1,000 / 590 | Parents; weak buyer fit |
| "Near me" searches (49,500) | | Drop: local consumer searches for schools, not software |

The January targets (500 to 2,000 organic visits a month and 3 to 8 software keywords in the top 10 within six months) have not been met; the domain moved in September 2026, which reset much of the history. Pick from this backlog after the 21 Dec review, starting with "how to start a martial arts school".

## Review focus

- **Resetting the clock.** Each edit to a page restarts the four-week reading period. Batch all edits to one page into one deploy.
- **Fixing one overlap and creating another.** After every title or heading change, check the map: no keyword may appear in the title or H1 of two pages.
- **Competitor facts.** Task 6 is the only task that states them. It does not ship without John's OK.
- **Small numbers.** Many target keywords have under 50 impressions a month, so a position can swing 20 places on a handful of searches. Judge on four weeks, never one.
- **Position without clicks.** The US had 8 clicks in four weeks. From January, report clicks and sign-ups from organic search alongside positions.
