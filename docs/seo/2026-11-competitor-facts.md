# Competitor facts for the comparison articles (checked 2026-11-20)

Source for every figure: the vendor's own pricing page, fetched on **2026-11-20**. No review site,
aggregator, blog post or memory was used for any vendor figure. Quotes are copied from the page text.

Articles this feeds:
- `src/content/blog/best-martial-arts-software.md` (A1)
- `src/content/blog/gym-management-software-comparison.md` (A2)
- `src/pages/compare/index.astro` (I), `src/pages/compare/kicksite.astro` (K),
  `src/pages/compare/zen-planner.astro` (Z), `src/pages/free-martial-arts-software.astro` (F);
  see "Pages aligned on 2026-11-20" below

How pages were fetched: plain `curl` GET with a desktop browser user agent, page text extracted from
the HTML. Zen Planner's site returned a Vercel security checkpoint (HTTP 429) to curl on three URLs, so
it was read with the WebFetch tool instead (two separate reads, which agreed). The Zen Planner figures
are the only ones not read straight from raw HTML: **John, please open that page in a browser and
confirm the three prices before publishing.**

## Claim table (every competitor claim the July 2026 articles made)

| # | Claim in the July 2026 articles | Where | Status | What the article now does |
|---|---|---|---|---|
| 1 | Kicksite $49/mo (0–25 students) | A1, A2 | confirmed | kept in the body with source link and date; removed from both FAQs (fix round 1) |
| 2 | Kicksite bands $99 (26–50), $149 (51–100), $199 (101+) | A1, A2 | confirmed | kept |
| 3 | Kicksite: every feature at every tier | A1, A2 | confirmed | kept |
| 4 | Kicksite trial: 30 days, via demo | A1 | confirmed (30 days free is stated next to the demo-booking form; the cards also have a "Try for Free" button) | kept as "first 30 days free", tied to booking a demo |
| 5 | Kicksite: no free tier | A1, A2 | confirmed (no free plan on the page) | kept as "no free plan listed" |
| 6 | Martialytics $69/mo (0–50) | A1, A2 | confirmed | kept in the body; removed from both FAQs (fix round 1) |
| 7 | Martialytics bands $99 (51–100), $129 (101–200), $199 (200+) | A1, A2 | confirmed | kept |
| 8 | Martialytics: every feature on every plan | A1 | confirmed | kept |
| 9 | Martialytics: leads and inactive students don't count | A1, A2 | confirmed | kept |
| 10 | Martialytics: no processing markup beyond standard Stripe rates | A1, A2 | confirmed | kept |
| 11 | Martialytics: 30-day trial, no card | A1 | confirmed | kept |
| 12 | Martialytics operates out of Perth and London | A1 | could not verify on 2026-11-20 (not on the pricing page; no other page checked) | removed |
| 13 | Gymdesk $75/mo (≤50 members) | A1, A2 | changed: $75 is the price **with Gymdesk Payments**; $100 without | now "$75 with Gymdesk Payments, $100 without" in the body; removed from both FAQs (fix round 1) |
| 14 | Gymdesk bands $100 (51–100), $150 (101–200), $200 (201–400), Enterprise custom | A1, A2 | changed → Small 51–100 $100 / $125; Medium 101–150 $150 / $175; Large 151–250 $200 / $240; Enterprise 251+ "Contact us" (with / without Gymdesk Payments) | updated to new bands |
| 15 | Gymdesk: responsive website + unlimited staff accounts included | A1, A2 | confirmed | kept |
| 16 | Gymdesk: month-to-month, no contracts | A1, A2 | confirmed | kept in the body; removed from the A1 FAQ (fix round 1) |
| 17 | Gymdesk: frozen and cancelled members don't count | A1, A2 | confirmed | kept |
| 18 | Gymdesk: 30-day trial, no card | A1 | confirmed | kept |
| 19 | Gymdesk: third-party sites report a limited free version | A1 | third-party claim; not on Gymdesk's page | removed (article says no free plan is listed) |
| 20 | Gymdesk is "closer to general gym software" | A1, A2 | softened to vendor's own words: page lists gym types incl. martial arts schools, fitness gyms, CrossFit, yoga, Pilates | rewritten to what the page lists |
| 21 | Zen Planner $99 Studio, $198 Essentials, $348 Ultimate | A1, A2 | changed (minor): page says "Starting at" each price | now "starting at"; A1 cost-by-size table cells read "Starting at $99 (not published by size)" (fix round 1); removed from the A1 FAQ |
| 22 | Zen Planner: no trial listed | A1, A2 | confirmed (pricing page does not mention a free trial) | kept in the A1 table and body as "pricing page doesn't mention a trial"; the A1 FAQ line "The other platforms in this comparison offer free trials", which implied a Zen Planner trial, was removed (fix round 1). Fix round 2: A1 "Free options" paragraph now names only the vendors whose pages list a trial (Kicksite, Martialytics, Gymdesk, Spark; Clubworx's premium trial alongside its free plan) instead of "the other platforms"; A2 Summary now says to test Gymdesk and Zen Planner "in a trial or a demo"; generic "in the trial" / "in a trial" advice in both articles and their FAQs now reads "trial or demo" |
| 23 | Zen Planner: month-to-month, annual on request | A1 FAQ, A1, A2 | confirmed | kept in the A1 and A2 bodies with source link; removed from the A1 FAQ (fix round 1) |
| 24 | Zen Planner: Capterra shows no free trial/free version and reviewer complaints about fees, billing errors, cancellation charges | A1, A2, A1 FAQ | third-party source | removed |
| 25 | Zen Planner: several add-ons priced separately | A1 | confirmed (Website, Engage, Branded Mobile App, Card Readers listed separately) | kept, with the listed add-on prices |
| 26 | Zen Planner "$198 ≈ three times a Kicksite school of the same size" | A1 | not supported (Kicksite is $99 at 26–50 students) | removed |
| 27 | Zen Planner targets "fitness businesses" | A1, A2 | confirmed ("Trusted by 5,000+ fitness businesses" heading; "built for fitness businesses") | kept as "describes itself as built for gyms and fitness businesses" (user count not repeated); fix round 2: A1 intro "Gymdesk, Zen Planner and Clubworx sell to many kinds of gyms and studios" now says Zen Planner's pricing page "talks about gyms and fitness businesses" (its wording: "how gyms actually grow", "built for fitness businesses") |
| 28 | Clubworx free plan ≤20 active members, not a trial | A1, A2 | confirmed ("free forever") | kept in the body; removed from both FAQs (fix round 1) |
| 29 | Clubworx free plan includes online booking, payments, email and SMS, self-check-in kiosk, attendance tracking | A1, A2 | confirmed (plus "1 website") | kept |
| 30 | Clubworx A$109 (≤100), A$149 (≤250), A$169 (unlimited) | A1, A2 | confirmed (plan names Growing, Accelerating, Established; "AUD /mo") | kept, AUD retained |
| 31 | Clubworx martial arts grading events $10/month add-on "on paid plans" | A1, A2, both FAQs | changed: the add-on is listed only on **Accelerating and Established**, as "$10pm" on a page priced in AUD | now "on its Accelerating and Established plans", amount as written, in the body only; removed from the A2 FAQ (fix round 1) |
| 32 | Clubworx 15-day trial on paid plans | A1 | confirmed | kept |
| 33 | Clubworx no contracts, cancel anytime | A1 FAQ, A1 | confirmed | kept in the A1 body ("no lock-in contracts") with source link; removed from the A1 FAQ (fix round 1) |
| 34 | Spark Membership ~$249/mo flat rate | A1, A1 FAQ | changed → "8-Week Free Trial, Then Just $199/Month"; the page does **not** say the price is flat or independent of student count | now $199/month after an 8-week trial in the body; "flat rate / unlimited students" removed; A1 cost-by-size cells read "$199 (not published by size)"; removed from the A1 FAQ (fix round 1) |
| 35 | Spark: cheapest per head at 400 students; flat rate wins around 200 students | A1 | not supported (derived from the unconfirmed flat-rate claim) | removed |
| 36 | Spark: SMS credit packages, done-for-you marketing module, cannot bring own merchant services | A1 | "reported" / "some sources" (third-party) | removed |
| 37 | Spark: promotional sub-$249 rates | A1 | changed: page shows a Black Friday offer (50% off for 12 months plus 8 weeks free, new schools only, ends Dec 4) | removed from A1 in fix round 1 (goes stale after Dec 4; not visible to the reviewer on the vendor page on 2026-11-20); record kept in the Spark section below |
| 38 | "A school of 60 students pays roughly double what a school of 40 pays on most of these" | A1 | not supported by the published bands | removed |
| 39 | "Most purpose-built platforms sit between $69 and $99/month for a school of 50 students" | A1 FAQ | not a vendor statement; replaced with per-vendor figures | rewritten; in fix round 1 the per-vendor figures were also removed from the FAQ, which now gives BeltManager's prices and points to the dated comparison |
| 40 | Gymdesk is "not rank-first"; rank "isn't the organising principle"; for a rank-centred school "that's a real gap" | A1, A2 | **contradicted** by Gymdesk's own martial arts page, which describes rank requirements, automatic stripes and a ready-for-promotion list | removed; article now says what Gymdesk's page says |
| 41 | Zen Planner is "not rank-first" | A2 | **contradicted** by Zen Planner's own martial arts page ("Track belts, stripes, and skill milestones across every discipline", promotion-eligibility notifications, testing events) | removed; article now says what Zen Planner's page says |
| 42 | General gym software treats rank as a custom field; "nothing computes eligibility" | A1, A2, A2 FAQ | not true of the gym-type platforms named here (Gymdesk and Zen Planner both describe eligibility features) | rewritten as a checklist of what to look for, without claiming any named vendor lacks it; fix round 1 also removed the history framing ("used to be simple… no longer true", "now describe", "less sharp than it was"), which implied these vendors lacked belt features until recently |
| 43 | Kicksite, Martialytics include rank progression as a core concept | A1 FAQ, A2 | confirmed on vendors' own pages (Kicksite pricing page; Martialytics karate page) | kept |
| 44 | Clubworx is "gym software" with rank as an extra | A2 | partly confirmed: Clubworx sells to many business types; its compare table lists "Style and belt tracking" and the grading-events add-on | softened to the vendor's own wording; removed from the A2 FAQ (fix round 1) |

### Claims changed in review fix round 1 (2026-11-20)

| # | Claim in the 2026-11-20 draft | Where | Status | What the article now does |
|---|---|---|---|---|
| 45 | Kicksite costs more than Martialytics "from 26 students" | A2 | false above 200 students (both list $199: Kicksite 101+, Martialytics 200+) | "from 26 to 200 students it costs more than Martialytics; above 200 students both list $199" |
| 46 | Kicksite has the "lowest paid entry price" | A1, A2 | overstated: BeltManager's Club plan is $29. Among the other platforms Kicksite's $49 is lowest (Martialytics $69, Gymdesk $75, Zen Planner from $99, Clubworx A$109, Spark $199; A$109 is above US$49 at any recent exchange rate) | "the lowest paid entry price among the other platforms here"; headings now state the $49 price instead. Fix round 2: "among the other platforms here" could be read as excluding Kicksite; now "among the competitors here (BeltManager's Club plan is $29)" (A1 Kicksite section, A1 Kicksite "Best for", A1 dojo section, A2 Kicksite section) |
| 47 | Kicksite, Martialytics, Spark are "martial arts only" / "sold only to martial arts schools" / "Sold to: Martial arts schools" | A2, A2 FAQ | not supported: the pages say they are for martial arts schools, not only for them | "built for martial arts schools"; table column renamed "Built for" (Kicksite cell "Martial arts programs", its page's wording) |
| 48 | Gymdesk's lower prices depend on processing with Gymdesk Payments "or an approved partner" | A1 | confirmed: quote added to the Gymdesk section below | kept |
| 49 | Martialytics' pricing page contradicts itself | A1 | the page does show both, but "inconsistent" is our judgement | neutral: "its pricing page also shows a per-student example; ask which pricing applies to your school" |
| 50 | Named-competitor prices, trials, contracts and features in FAQ answers | A1 FAQ, A2 FAQ | FAQ answers render only into JSON-LD, so they cannot carry source links | removed; answers give BeltManager's own facts and point to the dated comparison |

### Claims changed in review fix round 2 (2026-11-20)

| # | Claim in the fix-round-1 draft | Where | Status | What the article now does |
|---|---|---|---|---|
| 51 | "Every platform here manages members, classes, bookings and payments" | A2 | not supported for every vendor by the pages read | sentence removed |
| 52 | "Martialytics changes least across the range" | A1 | overstated: Spark shows one price, so a "least" claim across all platforms is not supported; against Kicksite it holds ($69 to $199 vs $49 to $199) | "Martialytics' price changes less than Kicksite's across the range ($69 to $199, against $49 to $199)" |
| 53 | Short version, 26 to 75 students: Martialytics and Kicksite bands, Gymdesk "$100 to $125 at 51–100" | A1 | incomplete: omitted BeltManager's own price at that size and Gymdesk's up-to-50 band | now lists BeltManager Club $29 (up to 75, from `src/pages/pricing.astro`), Martialytics $69 / $99, Kicksite $99 / $149, Gymdesk $75 up to 50 and $100 at 51–100 with Gymdesk Payments ($100 / $125 without), and points to the cost-by-size table |
| 54 | FAQ answers point to "the comparison above" | A1 FAQ, A2 FAQ | FAQ answers render only into JSON-LD, where "above" has no meaning | now "the comparison in this article"; no competitor names or figures added |

## Feature pages read for belt/rank claims (2026-11-20)

| Vendor | URL | Loaded | Verbatim quote |
|---|---|---|---|
| Kicksite | https://kicksite.com/pricing/ | yes (curl) | "Kicksite's martial arts software includes attendance and belt tracking tools catered specifically to Jiu-Jitsu, Taekwondo, Karate, and other martial arts programs. ... Track it in Kicksite and promote with the click of a button!" |
| Martialytics | https://www.martialytics.com/best-software-for-martial-arts/karate-dojos | yes (curl) | "With built-in features such as automated belt eligibility calculations based on attendance and skill progression, you can easily streamline the promotion process. Additionally, Martialytics generates customizable certificates" |
| Gymdesk | https://gymdesk.com/software/martial-arts | yes (curl) | "Set what each rank takes for BJJ, karate, judo or your own system, whether that's classes, hours, time at rank, skills, or age. Gymdesk tracks every student against it, awards stripes automatically and shows you who's ready for promotion day." |
| Zen Planner | https://zenplanner.com/martial-arts-software/ | yes, via WebFetch only (curl blocked as above); page title "MMA Gym Management Software \| Zen Planner" | "Track belts, stripes, and skill milestones across every discipline." / "Automated notifications tell athletes when they're eligible for promotion, and you can manage testing events" (truncated by the tool) |
| Clubworx | https://clubworx.com/pricing/ | yes (curl) | compare-table rows under "Martial Arts": "Martial arts grading events +$10pm +$10pm" and "Style and belt tracking" (the text extract does not show which plans tick the belt-tracking row) |
| Spark Membership | https://sparkmembership.com/pricing/ | yes (curl) | "Full student profiles, belt history, family accounts, and attendance trends, all in one place. Spark's CRM is purpose-built for martial arts schools, so it understands belt progressions" |

BeltManager's own figures come from `src/pages/pricing.astro` in this repo, not this sheet.

---

## Kicksite

- URL fetched: https://kicksite.com/pricing/ (HTTP 200, loaded with curl)
- Date checked: 2026-11-20
- Currency: $ (the page does not name a currency code; Kicksite's address on the page is Overland Park, KS)

| Plan (students) | Price | Billing period | Verbatim quote |
|---|---|---|---|
| 0–25 students | $49 | per month | "0-25 students $49 per month" |
| 26–50 students | $99 | per month | "26-50 students $99 per month" |
| 51–100 students | $149 | per month | "51-100 students $149 per month" |
| 101+ students | $199 | per month | "101+ students $199 per month" |

Other facts:
- All features at every tier: "Simple, transparent pricing—all features included at every tier"
- Pricing basis: "straightforward pricing based on active student count"
- Annual pricing: "We also offer discounted annual pricing, ask about it when you book a demo!" (no annual figure published)
- Trial: "Drop your information below to book a brief demo and get started with Kicksite martial arts software. Your first 30 days are free!"
- Who it is for: page title "Martial arts software pricing"; "Kicksite's martial arts software includes attendance and belt tracking tools catered specifically to Jiu-Jitsu, Taekwondo, Karate, and other martial arts programs."
- Free plan: none listed.

## Martialytics

- URL fetched: https://www.martialytics.com/pricing (HTTP 200, loaded with curl)
- Date checked: 2026-11-20
- Currency: USD — "Prices are in USD."

| Plan (students) | Price | Billing period | Verbatim quote |
|---|---|---|---|
| 0–50 | $69 | /month | "0-50 Students $ 69 /month" |
| 51–100 | $99 | /month | "51-100 Students $ 99 /month" |
| 101–200 | $129 | /month | "101-200 Students $ 129 /month" |
| 200+ | $199 | /month | "200+ Students $ 199 /month" |

Other facts:
- Every feature: "Every plan has access to every feature."
- Leads and inactive students: "Leads and Inactive Students are free."
- Processing: "Payment processing markup: $0 - Standard Stripe Rates"
- Trial: "Start My 30-Day Free Trial" and "No credit card required"
- Contracts: "No lock in contracts."
- Who it is for: "Simple, Fair Pricing for Martial Arts Schools"
- Note for John: the page also shows a second worked example quoting "$39 then $0.50/month per student", which conflicts with the band table above. The articles use only the band table, which is the page's headline pricing.
- Not verified: "operates out of Perth and London" (not on the pricing page). Removed from A1.

## Gymdesk

- URL fetched: https://gymdesk.com/pricing (HTTP 200, loaded with curl)
- Date checked: 2026-11-20
- Currency: USD by default — "All prices are in USD." (the page has a currency switcher: USD, EUR, GBP, CAD, AUD; only the default USD figures were read)

| Plan | Active members | With Gymdesk Payments | Without | Verbatim quote |
|---|---|---|---|---|
| Micro Gym | Up to 50 | $75 / month | $100 | "Micro Gym Up to 50 active members* $100 $ 75 / month ✓ With Gymdesk Payments You save $25 a month" |
| Small Gym | 51–100 | $100 / month | $125 | "Small Gym 51–100 active members* $125 $ 100 / month" |
| Medium Gym | 101–150 | $150 / month | $175 | "Medium Gym 101–150 active members* $175 $ 150 / month" |
| Large Gym | 151–250 | $200 / month | $240 | "Large Gym 151–250 active members* $240 $ 200 / month ... You save $40 a month" |
| Enterprise | 251+ | not published | not published | "Enterprise 251+ active members* Contact us →" |

Other facts:
- Gymdesk Payments availability: "Gymdesk Payments is available in the US and Canada."
- Included: "Every plan includes unlimited staff accounts, a responsive gym website, and every feature we build."
- Not counted: "Visitors, frozen or cancelled members and prospects are not counted towards the active member count."
- Contracts: "No contracts", "Cancel anytime", "Month to month from day one. No setup fee, no minimum term, no cancellation cost."
- Trial: "Start Your Free 30-Day Trial", "No credit card required to start"
- Extra locations: "Each additional location is $50 a month with Gymdesk Payments or a preferred partner, or $100 a month with your own processor."
- Approved partner (added in fix round 1; fetched again with curl on 2026-11-20, HTTP 200, https://gymdesk.com/pricing): "Processing with Gymdesk Payments or an approved partner lowers what the software costs." The same page also says: "Outside the US and Canada, integrated processing through an approved partner qualifies for the same rate."
- Who it is for: navigation lists "Martial Arts Schools, Fitness Gyms, Crossfit Gyms, Pilates Studios, Yoga Studios, Gymnastics Centers, Dance Studios".
- Free plan: none listed (only the 30-day trial).

## Zen Planner

- URL fetched: https://zenplanner.com/pricing/
- Date checked: 2026-11-20
- Load status: curl got HTTP 429 "Vercel Security Checkpoint" on https://zenplanner.com/pricing/, https://www.zenplanner.com/pricing/ and https://zenplanner.com/pricing. The page was then read with the WebFetch tool (loaded); two reads with different prompts returned the same figures. **Owner to confirm in a browser before publishing.**
- Currency: "$" with no currency code on the page.

| Plan | Price | Billing period | Verbatim quote (via WebFetch) |
|---|---|---|---|
| Zen Planner Studio | Starting at $99 | /mo | "Zen Planner Studio" "Starting at" "$99/mo" |
| Zen Planner Essentials | Starting at $198 | /mo | "Zen Planner Essentials" "Starting at" "$198/mo" |
| Zen Planner Ultimate | Starting at $348 | /mo | "Zen Planner Ultimate" "Starting at" "$348/mo" |
| Website (add-on) | Starting at $99 | /mo | "Website" "Starting at" "$99/mo" |
| Zen Planner Engage | Starting at $249 | /mo | "Zen Planner Engage" "Starting at" "$249/mo" |
| Branded Mobile App | $99 | /mo | "Branded Mobile App" "$99/mo" |
| Card Readers | $39 | /mo | "Card Readers" "$39/mo" |
| Zen Planner Payments | not published | — | "Custom pricing" |

Other facts:
- Contracts: "Zen Planner runs month-to-month, so you're never locked into a long-term commitment." / "If you'd prefer an annual contract, it is available on request."
- Trial: the phrase "free trial" does not appear on the pricing page (it mentions "free onboarding sessions").
- Studio includes: "Membership management, billing, and scheduling", "Staff and member mobile apps", "Attendance tracking and reporting", "Payment processing and payroll".
- Who it is for: "Pricing built around how gyms actually grow." / "Marketing tools built for fitness businesses".

## Clubworx

- URL fetched: https://clubworx.com/pricing/ (redirected to https://www.clubworx.com/pricing; HTTP 200, loaded with curl)
- Date checked: 2026-11-20
- Currency: AUD — page title "Gym software cost and plans in AUD | Clubworx pricing"; cards say "AUD /mo"

| Plan | Active members | Price | Billing period | Verbatim quote |
|---|---|---|---|---|
| Free | Up to 20 | free | forever | "Free free forever Up to 20 active members" |
| Growing | Up to 100 | 109 AUD | /mo | "Growing 109 AUD /mo Up to 100 active members" |
| Accelerating | Up to 250 | 149 AUD | /mo | "Accelerating 149 AUD /mo Up to 250 active members" |
| Established | Unlimited | 169 AUD | /mo | "Established 169 AUD /mo Unlimited" |
| Yearly | — | Growing $1,046 AUD, Accelerating $1,430 AUD, Established $1,623 AUD | per year | "Billed yearly ... $1,046 AUD" etc. (not used in the articles) |

Other facts:
- Free plan contents: "Up to 20 active members", "1 website", "Online booking", "Accept payments", "Emails and SMS", "Self check-in kiosk", "Attendance tracking"
- Martial arts add-on: shown on the Accelerating and Established cards only: "Martial arts grading events only $10pm!"; compare table row "Martial arts grading events +$10pm +$10pm". No separate currency is given for this figure; the page prices in AUD.
- Style and belt tracking: listed as a row in the compare table under "Martial Arts".
- Trial: "Access our premium plan for 15 days. No credit cards, payments or strings attached"
- Contracts: "You can choose a month to month subscription to Clubworx, no lock in contracts. If you wish to cancel, you can do so anytime."
- SMS: "Two-way text notifications and reminders (pay per SMS on all tiers)"
- Payments: "In Australia and New Zealand that is Ezidebit, covering direct debit and card."
- Who it is for: business types listed: Martial Arts, Gyms, Combat Sports, Personal Training, Yoga, Dance, Pilates, Pole & Aerial studios.

## Spark Membership

- URL fetched: https://sparkmembership.com/pricing/ (redirected to https://sparkmembership.com/pricing; HTTP 200, loaded with curl)
- Date checked: 2026-11-20
- Currency: "$" with no currency code; company address on the page is Miami, FL.

| Plan | Price | Billing period | Verbatim quote |
|---|---|---|---|
| (single price; no plan name shown) | $199 | /Month, after an 8-week free trial | "8-Week Free Trial, Then Just $199/Month + Free Student Data Migration" |
| Black Friday offer (time-limited) | 50% off for 12 months, plus 8 weeks free | — | "Black Friday: 50% off Spark for 12 months, plus 8 weeks free. Ends December 4." / "New schools only. Ends Dec 4." |

Other facts:
- Features: "Full access to every feature — no limits, no locked screens."
- Setup: "Your dedicated account rep handles the entire setup."
- Who it is for: page title "Martial Arts Software Pricing"; "Spark's CRM is purpose-built for martial arts schools".
- Not stated on the page: whether $199 depends on student count, SMS pricing, merchant-services requirements. None of these are claimed in the articles.
- Black Friday offer: left out of the articles in fix round 1 (2026-11-20). It ends December 4, so the line would go stale, and the reviewer did not see it on the vendor page when re-checking that day. Kept here as the record of what the first fetch showed.

## Pages aligned on 2026-11-20

Four site pages brought into line with this sheet: `/compare/` (I), `/compare/kicksite/` (K),
`/compare/zen-planner/` (Z), `/free-martial-arts-software/` (F). "FS row" names a claim-table number
(#n) or a vendor section below. "No FS row" means the sheet does not record the fact, so the claim was
removed. Every competitor figure kept on these pages now sits next to a link to the vendor page named in
its section and the date November 20, 2026. Rows marked "added" put an FS fact on the page that was not
there before (counted with "updated").

| Page | # | Statement before | FS row | Action | Statement after |
|---|---|---|---|---|---|
| I | 1 | Code comment: Kicksite re-verified Aug 2026, rest July 2026, "most price in USD" | — | updated | Comment points to this sheet (not visible) |
| I | 2 | Kicksite card: "Martial-arts-specific, priced by active student count" | Kicksite: pricing basis; #47 | updated | "Built for martial arts programs, priced by active student count" |
| I | 3 | Kicksite card: "$49/mo (0–25 students), rising to $199/mo (101+)" | #1, #2 | kept | Same; Sources line with Kicksite link and date added under cards |
| I | 4 | Kicksite card trial: "30 days, via a booked demo" | #4 | kept | "First 30 days free, after booking a demo" |
| I | 5 | Kicksite best for: "Small schools that want purpose-built rank tracking and predictable per-student tiers" | #3, #43 | updated | "Schools that want belt tracking built for martial arts programs and every feature at every tier" |
| I | 6 | Kicksite gap: "Cost steps up sharply as you grow; every tier requires a demo call to start" | #4 (cards also show "Try for Free"); Kicksite table; annual pricing | updated | "Price steps up with student count: $49 at 0–25 students, $99 at 26–50. Annual prices are not published." |
| I | 7 | Zen Planner card: "The established all-in-one for gyms and martial arts schools" | #27; feature pages (Zen Planner); no FS row for "established" | updated | "Pricing page talks about gyms and fitness businesses; also sells martial arts software" |
| I | 8 | Zen Planner card price: "$99/mo (Studio) up to $348/mo (Ultimate)" | #21 | updated | "Studio starting at $99/mo, Essentials starting at $198/mo, Ultimate starting at $348/mo" |
| I | 9 | Zen Planner trial: "None listed" | #22 | kept | "Pricing page does not mention a free trial" |
| I | 10 | Zen Planner best for: "Larger schools wanting a mature, broad platform with a long track record" | Zen Planner: Studio includes; no FS row for maturity | updated | "Schools that want membership, billing, scheduling, member apps and payment processing in one plan" |
| I | 11 | Zen Planner gap: "Most expensive option here, no listed free trial, and cancellation terms worth confirming first" | #21, #23, #25; no FS row for "most expensive" | updated | "Prices are 'starting at' figures, not published by school size; website, branded app and card readers are add-ons" |
| I | 12 | FAQ 1: "Kicksite is the cheapest purpose-built option at $49/month" | #46, #50 | removed | FAQ gives BeltManager prices and points to the dated comparison on the page |
| I | 13 | FAQ 1: "Zen Planner is the most established but starts at $99/month and reaches $348/month" | #21, #50; no FS row for "most established" | removed | as above |
| I | 14 | FAQ 1: "Gymdesk sits between at $75/month for up to 50 members" | #13 (only with Gymdesk Payments), #50 | removed | as above |
| I | 15 | FAQ 1: "Pricing verified against vendor sites, July–August 2026" | — | updated | "…published prices, checked November 20, 2026, with a link to each vendor's pricing page" |
| I | 16 | FAQ 2: "from $49/month (Kicksite) to $249/month (Spark Membership, flat rate)" | #34, #50 | removed | FAQ gives BeltManager prices and points to the dated comparison and roundup |
| I | 17 | FAQ 2: "Most purpose-built platforms sit between $69 and $99/month for a school of about 50 students" | #39 | removed | — |
| I | 18 | FAQ 2: "almost all of them price in US dollars" | Kicksite, Zen Planner, Spark: "$" with no code; Clubworx AUD | removed | — |
| I | 19 | FAQ 2: "Clubworx has a genuinely free tier for up to 20 active members" | #28, #50 (no Clubworx source on this page) | removed | — |
| I | 20 | FAQ 3: "general gym software usually treats a belt as a custom field… often cheaper" | #42 | removed | Checklist of belt-testing features to look for; no vendor claim |
| I | 21 | FAQ 4: "we state plainly where a competitor is more established or better suited" | no FS row | removed | "…with the date we checked it and a link to the page" |
| I | 22 | Meta + schema description: "Vendor-verified pricing" | — | updated | "…with prices from each vendor's own page, checked Nov 20, 2026" |
| I | 23 | Hero: "Every competitor price comes from that vendor's own pricing page — and we say where they beat us" | — | updated | "…checked November 20, 2026, and we link the page so you can check it" |
| I | 24 | Featured answer: "Kicksite is the cheapest purpose-built option at $49/month, though every tier starts with a demo call" | #1, #2, #4, #46 | updated | "Kicksite's pricing page lists $49/month for 0–25 students, rising to $199 for 101 or more, with the first 30 days free when you book a demo" |
| I | 25 | Featured answer: "Zen Planner is the safe choice [for a larger, established school] at $99/month rising to $348/month…, with no free trial listed" | #21, #22 | updated | "Studio starting at $99/month, Essentials starting at $198 and Ultimate starting at $348, and its pricing page does not mention a free trial" |
| I | 26 | Featured answer: "Verified against vendor pricing pages, July–August 2026" | — | updated | "Sources: Kicksite pricing and Zen Planner pricing [links], checked November 20, 2026" |
| I | 27 | "Most platforms here will take a booking, take attendance and charge a card" | #51 | removed | "Check that any platform takes bookings, records attendance and collects payments the way your school needs" |
| I | 28 | "General gym software makes a belt a custom text field you maintain yourself" | #42 | removed | Checklist of belt-testing features |
| I | 29 | "Student-count tiers such as Kicksite's look cheap at 20 students and rather less so at 101" | Kicksite table | updated | "Kicksite's tiers run from $49/month at 0–25 students to $199 at 101 or more ([link], checked November 20, 2026)" |
| I | 30 | "Flat-rate tiers cost more on day one and stop mattering as you grow" | #34, #35 | removed | — |
| I | 31 | "Almost all of these platforms price in US dollars" | currency lines per vendor | removed | — |
| I | 32 | "cancellation terms vary far more than the marketing pages suggest" | no FS row | removed | "Confirm cancellation terms and how you export your student data in writing… whichever platform you pick" |
| K | 1 | Code comment "re-verified August 2026" | — | updated | Comment points to this sheet |
| K | 2 | Table: belt & rank progression built in (Kicksite ✓) | Feature pages (Kicksite); #43 | kept | Same; Source line with link under table |
| K | 3 | Table: price at 20 students $49/mo | #1 | kept | Same |
| K | 4 | Table: price at 60 students $149/mo | #2 | kept | Same |
| K | 5 | Table: price at 120 students $199/mo | #2 | kept | Same |
| K | 6 | Table: per-student pricing tiers (Kicksite ✓) | Kicksite: pricing basis | kept | Row "Priced by active student count" (BeltManager cell corrected to ✓, see report) |
| K | 7 | Table: self-serve sign-up (no demo call): Kicksite ✗ | #4 | updated | "Free start offered with demo booking" |
| K | 8 | Table: free trial "30 days, via demo" | #4 | kept | "First 30 days free, after booking a demo" |
| K | 9 | Table: all features included ✓ | #3 | kept | Same |
| K | 10 | Table: attendance tracking ✓ | Kicksite: who it is for | kept | Same |
| K | 11 | Table: automated recurring billing ✓ | no FS row | removed | Row removed |
| K | 12 | Table: class scheduling ✓ | no FS row | removed | Row removed |
| K | 13 | Table: online class booking ✓ | no FS row | removed | Row removed |
| K | 14 | Table: parent / student portal ✓ | no FS row | removed | Row removed |
| K | 15 | Table: prices in USD and GBP ✗ | Kicksite: currency | updated | Row "Currency on pricing page": "$ (no currency code given)" |
| K | 16 | Table: years in market "Long established" | no FS row | removed | Row removed |
| K | 17 | FAQ 1: four tiers $49/$99/$149/$199, all features, discounted annual pricing on request | #1–#3; annual pricing | kept | Same, plus "publishes no annual figure"; link and date added |
| K | 18 | FAQ 1: "Kicksite prices in US dollars, so a UK school also carries the exchange rate" | Kicksite: currency (no code) | removed | — |
| K | 19 | FAQ 1: "Verified against kicksite.com/pricing, August 2026" | — | updated | "Kicksite figures checked November 20, 2026 on kicksite.com/pricing" + link |
| K | 20 | FAQ 2: "On cost, yes — BeltManager … $29–$79/month … against Kicksite's $49–$199/month" | #1, #2 (lower at every band) | kept | "BeltManager is lower at every school size…(checked November 20, 2026)" |
| K | 21 | FAQ 2: "you can sign up yourself rather than booking a demo" | #4 | updated | "You can also sign BeltManager up yourself without booking a demo" |
| K | 22 | FAQ 2: "Kicksite is a long-established martial arts platform with a large customer base" | no FS row | removed | — |
| K | 23 | FAQ 2: "Both treat belt progression as a core concept" | #43 | kept | Same, with Kicksite's own wording quoted |
| K | 24 | FAQ 2: "If maturity matters more to you than price, Kicksite is a sound choice" | no FS row | removed | — |
| K | 25 | FAQ 3: 25→26 students moves $49→$99; past 50 → $149 | Kicksite table | kept | Same + date + link |
| K | 26 | FAQ 3: "tiers are transparent and all features are included at each one" | #3 | kept | "The tiers are published and all features are included at each one" |
| K | 27 | FAQ 3: "the cost curve is steep for a school in a growth phase" | — (judgement) | removed | — |
| K | 28 | FAQ 4: "Not currently. Kicksite offers a 30-day free trial, but its site routes that through booking a demo first" | #4 | updated | Quotes "book a brief demo and get started" / "Your first 30 days are free!" and the "Try for Free" button; "Ask Kicksite how the free start works" |
| K | 29 | FAQ 4: "the demo is genuinely useful for a larger school… cannot evaluate the product on a Sunday evening" | no FS row | removed | — |
| K | 30 | FAQ 5: "Longevity and support… serving martial arts schools for years, substantial installed base" | no FS row | removed | — |
| K | 31 | FAQ 5: "per-student tiers are honest and easy to understand — you always know what the next tier costs" | #3; Kicksite table | kept | "Its pricing is published in full… always know what the next tier costs" |
| K | 32 | FAQ 5: "demo-led onboarding means a larger school gets guided setup" | #4 | updated | "Its page also offers a demo to get started, and discounted annual pricing you can ask about" |
| K | 33 | FAQ 6: "Confirm your Kicksite cancellation terms in writing" | — (advice) | kept | Same |
| K | 34 | Meta: "Kicksite is $49–$199/month by student count… Aug 2026" | #1, #2 | updated | "Kicksite lists $49–$199/month by student count… Checked Nov 20, 2026" |
| K | 35 | Schema dateModified 2026-08-19 | — | updated | 2026-11-20 |
| K | 36 | Hero: both built for martial arts schools, both treat belt progression as first-class | #43, #47 | kept | Same |
| K | 37 | Featured answer: "Kicksite is an established martial arts platform" | no FS row for "established" | updated | "Kicksite is martial arts software priced by active student count" |
| K | 38 | Featured answer: four tiers, every feature at each tier, 30-day trial through a demo | #1–#4 | kept | Same; "first 30 days free when you book a demo" |
| K | 39 | Featured answer: "Kicksite is the more established platform" | no FS row | removed | — |
| K | 40 | Featured answer: "BeltManager is cheaper at each size" | #1, #2 | kept | Same |
| K | 41 | Featured answer: "Verified against kicksite.com/pricing, August 2026" | — | updated | "Source: Kicksite pricing [link], checked November 20, 2026" |
| K | 42 | "Choose Kicksite if… track record matters more… years of martial arts schools behind it" | no FS row | removed | Replaced with "attendance and belt tracking tools built for martial arts programs, with every feature at every tier" (#3, #43) |
| K | 43 | "Choose Kicksite if… migrating a large school and want guided onboarding on a call" | #4 | updated | "You would rather start with a demo: its page offers the first 30 days free when you book one" |
| K | 44 | "Choose Kicksite if… a per-student price you can predict tier by tier" | Kicksite table | kept | Same |
| K | 45 | "Choose BeltManager if… do not want the bill to step up every 25 students" | Kicksite table (bands are 0–25, 26–50, 51–100, 101+) | updated | "want more room per plan: the Club plan covers up to 75 students for $29 a month" |
| K | 46 | Table caption: "re-verified in August 2026" | — | updated | "checked November 20, 2026" + Source line with link |
| K | 47 | "Kicksite's pricing is refreshingly transparent" | Kicksite: "Simple, transparent pricing" | updated | "Kicksite describes its pricing as 'Simple, transparent pricing'" |
| K | 48 | 24 students $49; 26 → $99; past 50 → $149; past 100 → $199 | Kicksite table | kept | Same |
| K | 49 | "$2,388 a year before the exchange rate" | Kicksite table; annual pricing on request; currency no code | updated | "$2,388 over twelve months at the monthly price" |
| K | 50 | "published plainly on their pricing page" | — | kept | Same, with link and date |
| K | 51 | H2 "Where Kicksite is genuinely the safer pick" / "Kicksite has been doing this a long time" | no FS row | updated / removed | H2 "Where Kicksite may suit you better"; longevity line removed |
| K | 52 | "Kicksite's demo-led onboarding provides [a guided migration with a person on a call]" | #4 | updated | "Kicksite's pricing page offers a demo to get started, with the first 30 days free, and discounted annual pricing…" |
| K | 53 | "If you are a US school, Kicksite's dollar pricing is simply its pricing, with none of the exchange-rate friction" | Kicksite: currency (no code) | removed | — |
| K | 54 | "a long-established vendor carries a lower risk of the product changing direction" | no FS row | removed | — |
| K | 55 | Related card: "vs Zen Planner — The established all-in-one, $99–$348/month" | #21 (no Zen source on this page) | removed | "Published plans and add-ons compared, checked November 20, 2026" |
| Z | 1 | Code comment: "flat-rate tiers… Verified July 2026… did not expose full tier detail on re-check in August 2026" | #21 | updated | Comment lists FS figures and points to this sheet |
| Z | 2 | Table: belt & rank progression (Zen Planner ✓) | #41; feature pages (Zen Planner) | kept | Same; Sources line links the martial arts page |
| Z | 3 | Table: entry price "$99/mo (Studio)" | #21 | updated | "Studio starting at $99/mo" |
| Z | 4 | Table: top tier "$348/mo (Ultimate)" | #21 | updated | "Ultimate starting at $348/mo" |
| Z | 5 | Table: free trial "None listed" | #22 | kept | "Pricing page does not mention one" |
| Z | 6 | Table: self-serve sign-up (no demo call) ✗ | no FS row | removed | Row removed |
| Z | 7 | Table: class scheduling ✓ | Zen Planner: Studio includes "scheduling" | kept | Same |
| Z | 8 | Table: online class booking ✓ | no FS row | removed | Row removed |
| Z | 9 | Table: automated recurring billing ✓ | Zen Planner: Studio includes "billing" | updated | "Billing included in Studio" |
| Z | 10 | Table: attendance tracking ✓ | Zen Planner: Studio includes | kept | Same |
| Z | 11 | Table: member / parent portal ✓ | Zen Planner: Studio includes "Staff and member mobile apps" | updated | "Member mobile app included in Studio" |
| Z | 12 | Table: retail & point of sale ✓ | no FS row | removed | Row removed |
| Z | 13 | Table: workout / WOD tracking ✓ | no FS row | removed | Row removed |
| Z | 14 | Table: prices in USD and GBP ✗ | Zen Planner: currency | updated | Row "Currency on pricing page": "$ (no currency code given)" |
| Z | 15 | Table: breadth "Very broad" | no FS row | removed | Row removed |
| Z | 16 | Table: years in market "Long established" | no FS row | removed | Row removed |
| Z | 17 | (none) | #23 | added | Table row "Contract": "Month-to-month; annual contract on request" |
| Z | 18 | (none) | #25; Zen Planner table | added | Table row "Add-ons priced separately": Website from $99/mo, Engage from $249/mo, Branded Mobile App $99/mo, Card Readers $39/mo |
| Z | 19 | FAQ 1: "starts at $99/month for its Studio tier and rises to $348/month for Ultimate" | #21 | updated | "Studio starting at $99/month, Essentials starting at $198 and Ultimate starting at $348" |
| Z | 20 | FAQ 1: "on flat-rate tiers rather than per-student pricing" | #21 ("starting at") | removed | "It does not publish prices by school size" |
| Z | 21 | FAQ 1: "with no free trial listed on its site" | #22 | kept | "its pricing page does not mention a free trial" |
| Z | 22 | FAQ 1: "Zen Planner prices in US dollars, which adds exchange-rate cost for a UK school" | Zen Planner: currency (no code) | removed | — |
| Z | 23 | FAQ 1: "Figures verified July 2026" | — | updated | "Zen Planner figures checked November 20, 2026 on zenplanner.com/pricing" + link |
| Z | 24 | FAQ 2: "a very broad platform covering gyms, boxes and martial arts academies" | #27; Zen Planner: Studio includes; feature pages | updated | Vendor wording: pricing page "talks about gyms and fitness businesses"; Studio inclusions; martial arts page quote |
| Z | 25 | FAQ 2: "retail, point of sale and workout tracking that BeltManager does not have" | no FS row | removed | — |
| Z | 26 | FAQ 2: "It is also long established" | no FS row | removed | — |
| Z | 27 | FAQ 2: "If you need retail and POS in the same system, Zen Planner wins outright" | no FS row | removed | — |
| Z | 28 | FAQ 3: "Its site does not list one" | #22; Zen Planner: trial | kept | "Its pricing page does not mention one; it mentions free onboarding sessions" |
| Z | 29 | FAQ 3: "Zen Planner is generally demo-led…" | no FS row | removed | "Ask Zen Planner how you can try it before you commit" |
| Z | 30 | FAQ 4: "month-to-month with annual contracts available on request" | #23 | kept | Same + link |
| Z | 31 | FAQ 4: "its Capterra listing carries reviewer complaints about charges tied to cancellation and merchant requirements" | #24 | removed | — |
| Z | 32 | (none) | Zen Planner table: Payments "Custom pricing" | added | FAQ 4: "lists Zen Planner Payments as 'Custom pricing', so ask for the processing rates in writing" |
| Z | 33 | FAQ 5: "Breadth and maturity… merchandise, pro shop, workouts… long track record, large customer base, support organization" | no FS row | removed | Studio inclusions, add-ons and annual contract on request (Studio includes; #25; #23) |
| Z | 34 | FAQ 6: "$99/month entry tier buys… retail, point of sale, workout programming" | no FS row | removed | — |
| Z | 35 | FAQ 6: "$1,188 a year before exchange rates" | #21 (arithmetic) | updated | "Studio plan starts at $99 a month (checked November 20, 2026), which is $1,188 over twelve months at that starting price" |
| Z | 36 | Meta: "Zen Planner is $99–$348/month, no listed trial" | #21, #22 | updated | "Zen Planner plans start at $99, $198 and $348 a month… Checked Nov 20, 2026" |
| Z | 37 | Schema dateModified 2026-08-19 | — | updated | 2026-11-20 |
| Z | 38 | Schema description "breadth of platform" | — | updated | "add-ons" |
| Z | 39 | Hero: "Zen Planner is a very broad gym platform that also serves martial arts" | #27; feature pages | updated | "Zen Planner's pricing page talks about gyms and fitness businesses, and it also sells martial arts software" |
| Z | 40 | Hero: "what you are willing to pay for the parts you will not use" | no FS row | updated | "what you want in one system — and what you are willing to pay for it" |
| Z | 41 | Featured answer: "long-established, very broad platform serving gyms, fitness boxes and martial arts academies, with retail, point of sale and workout tracking" | no FS row | removed | Plans, add-ons and martial arts page wording instead |
| Z | 42 | Featured answer: "$99/month for Studio… $348/month for Ultimate, with no free trial listed" | #21, #22 | updated | "starting at" ×3; "pricing page does not mention a free trial" |
| Z | 43 | Featured answer: "Pricing verified July 2026" | — | updated | "Sources: Zen Planner pricing and martial arts page [links], checked November 20, 2026" |
| Z | 44 | "Choose Zen Planner if… sell merchandise or run a pro shop and want POS" | no FS row | removed | — |
| Z | 45 | "Choose Zen Planner if… program workouts alongside martial arts classes" | no FS row | removed | — |
| Z | 46 | "Choose Zen Planner if… a large, multi-discipline academy" | Feature pages (Zen Planner) | updated | "You run several disciplines: its martial arts page describes tracking belts, stripes and skill milestones 'across every discipline'" |
| Z | 47 | "Choose Zen Planner if… a long track record and a large support organization" | no FS row | removed | — |
| Z | 48 | (none) | Studio includes; #25; #23 | added | Bullets: Studio inclusions incl. payroll; website / branded app / card readers as add-ons; annual contract on request |
| Z | 49 | "Choose BeltManager if… never open the retail, POS or workout-programming modules" | no FS row | removed | "You would rather not pay for add-ons: every BeltManager feature is on every plan" |
| Z | 50 | Table caption: "Zen Planner pricing verified July 2026" | — | updated | "checked November 20, 2026, which lists 'starting at' prices" + Sources line |
| Z | 51 | "most of the criticism it attracts is really a mismatch complaint… use a quarter of it" | no FS row (#24 third-party) | removed | — |
| Z | 52 | "The $99/month Studio tier is $1,188 a year before… exchange rate and any card fees" | #21 | updated | "Studio plan starts at $99 a month, which is $1,188 over twelve months at that starting price" + add-on prices + link |
| Z | 53 | "For an academy running retail, a pro shop and programmed workouts… modules that never get opened" | no FS row | removed | Studio inclusions listed; BeltManager Club $29 for a 40-student school |
| Z | 54 | "no free trial listed… a demo call and then a commitment… normal enterprise motion" | #22; Zen Planner: trial | updated | "Its pricing page does not mention a free trial (it mentions free onboarding sessions), so ask Zen Planner how you can try it" |
| Z | 55 | "Retail and point of sale… BeltManager has none of this and is not building it" | no FS row | removed | — |
| Z | 56 | "Workout and WOD tracking… Zen Planner handles both" | no FS row | removed | — |
| Z | 57 | "Maturity… in the market a long time, customer base and support depth" | no FS row | removed | — |
| Z | 58 | (none) | Studio includes; #25; #23; feature pages | added | Wins: payment processing and payroll in Studio; add-ons from one vendor; month-to-month or annual on request; promotion-eligibility notifications and testing events |
| Z | 59 | "Belt progression is the spine, not a module" (implied contrast) | #41 | updated | "Belt progression is built in on every plan" |
| Z | 60 | "Families, not transactions" (implied contrast) | — | updated | "Family billing" |
| Z | 61 | Related card: "vs Kicksite — Martial-arts-specific, $49–$199/month by student count" | #1, #2 (no Kicksite source on this page) | removed | "Published per-student tiers compared, checked November 20, 2026" |
| F | 1 | FAQ 1: Clubworx permanently free plan ≤20 active members incl. booking, payments, attendance, kiosk | #28, #29 | kept | "lists a free-forever plan…"; Clubworx link and date added |
| F | 2 | FAQ 1: "Most other platforms offer a 15 to 30 day trial rather than a free tier" | #4, #11, #18, #22 | updated | "Kicksite, Martialytics and Gymdesk list 30-day free trials instead, and Zen Planner's pricing page does not mention a free trial" |
| F | 3 | FAQ 1: "Pricing verified July 2026" | — | updated | "Checked November 20, 2026 on each vendor's pricing page; the sources are linked under the table" |
| F | 4 | FAQ 2: "Clubworx free stops at 20 active members, and moving past it costs A$109/month" | #30 | kept | "its next plan, Growing, is A$109 a month for up to 100" + link |
| F | 5 | FAQ 2: "Free tiers also tend to exclude the martial-arts-specific features you came for" | no FS row (generalization) | removed | "Check which plan includes the martial arts features you came for" |
| F | 6 | FAQ 2: "Clubworx charges $10/month extra for belt test events even on paid plans" | #31 | updated | "Clubworx lists its belt test events add-on, at '$10pm' on a page priced in AUD, only on its Accelerating and Established plans" |
| F | 7 | FAQ 3: "at typical class rates that hour is worth more than most subscriptions" | no FS row | removed | "put a value on that hour and compare it with the subscription" |
| F | 8 | Meta: "…trial-only tools compared. July 2026." | — | updated | "…trial tools compared. Checked Nov 20, 2026." |
| F | 9 | modifiedDate 2026-07-29 | — | updated | 2026-11-20 |
| F | 10 | Hero: "Two platforms are genuinely free. Everything else calls a trial 'free' and hopes you won't check" | vendor tables (only Clubworx lists a free plan among the competitors) | updated | "Of the platforms we compare, two list a free plan. The others list paid plans, some with a free trial" |
| F | 11 | Hero: "verified against vendor pricing pages in July 2026" | — | updated | "checked against vendor pricing pages on November 20, 2026" |
| F | 12 | Featured answer: "Everything else in the category — Kicksite, Martialytics, Gymdesk, Zen Planner — offers a time-limited trial, not a free tier" | #22 (Zen Planner mentions no trial) | updated | "Kicksite, Martialytics and Gymdesk list 30-day free trials instead, and Zen Planner's pricing page does not mention a free trial" |
| F | 13 | Clubworx: "A$0/month for up to 20 active members… not a trial and does not expire" | #28 | kept | "free forever for up to 20 active members" |
| F | 14 | Clubworx included: website, booking, payments, email and SMS, kiosk, attendance | #29 | kept | Same |
| F | 15 | Clubworx: "next tier up is A$109/month for up to 100" | #30 | kept | "Growing, at A$109/month for up to 100" |
| F | 16 | Clubworx: "belt test events are a $10/month add-on even on the paid plans" | #31 | updated | Lists "Martial arts grading events" (belt test events) as an add-on at "$10pm" on its Accelerating and Established plans only |
| F | 17 | Clubworx: "the feature most likely to have brought you… is not part of the free tier at all" | Clubworx: style and belt tracking row (plans not known) | removed | "so it is not on the free plan" (the add-on only) |
| F | 18 | Clubworx prices in Australian dollars | Clubworx: currency | kept | Same; Source line with Clubworx link and date added |
| F | 19 | "we are newer than every other platform in this category" | no FS row | removed | "BeltManager is a new product, and its surrounding ecosystem… is still small" |
| F | 20 | "The rest of the category offers trials" | #22 | updated | "Kicksite, Martialytics and Gymdesk list 30-day free trials, and Zen Planner's pricing page does not mention one" |
| F | 21 | Table: Clubworx free "Yes — ≤20 members" | #28 | kept | Same |
| F | 22 | Table: Clubworx trial "15 days (paid plans)" | #32 | updated | "15 days of its premium plan" |
| F | 23 | Table: Clubworx "A$109/mo (≤100)" | #30 | kept | Same |
| F | 24 | Table: Kicksite free tier "No" | #5 | updated | "None listed" |
| F | 25 | Table: Kicksite trial "30 days, via demo" | #4 | kept | "First 30 days free, after booking a demo" |
| F | 26 | Table: Kicksite "$49/mo (≤25 students)" | #1 | kept | "$49/mo (0–25 students)" |
| F | 27 | Table: Martialytics free tier "No" | Martialytics table (bands start at $69) | updated | "None in its published bands" |
| F | 28 | Table: Martialytics trial "30 days, no card" | #11 | kept | Same |
| F | 29 | Table: Martialytics "$69/mo (≤50 students)" | #6 | kept | "$69/mo (0–50 students)" |
| F | 30 | Table: Gymdesk free tier "No" | Gymdesk: free plan none listed | updated | "None listed" |
| F | 31 | Table: Gymdesk trial "30 days, no card" | #18 | kept | Same |
| F | 32 | Table: Gymdesk "$75/mo (≤50 members)" | #13 | updated | "$75/mo up to 50 active members with Gymdesk Payments; $100 without" |
| F | 33 | Table: Zen Planner free tier "No" | Zen Planner table (no free plan) | updated | "None in its published plans" |
| F | 34 | Table: Zen Planner trial "None listed" | #22 | kept | "Pricing page does not mention one" |
| F | 35 | Table: Zen Planner "$99/mo (Studio)" | #21 | updated | "Studio starting at $99/mo" |
| F | 36 | Table note: "verified… July 2026. Clubworx in AUD; others in USD." | currency line per vendor | updated | "checked… November 20, 2026. Clubworx prices in AUD; Martialytics and Gymdesk state USD; Kicksite and Zen Planner show $ with no currency code" + five source links |
| F | 37 | Catch 2: "Free rarely includes belt testing… If a free tier treats belt testing as a paid add-on, it is a gym product with a martial arts label" | #31, #44 | removed | H3 "Check whether belt testing is in the free plan"; Clubworx add-on plans stated as FS records |
| F | 38 | Catch 3: "a percentage on collections usually costs more than a subscription would have" | no FS row | removed | "Work out what a percentage on a year of collections comes to and compare it" |
| F | 39 | "a subscription is cheaper than your own time at almost any class rate" | — (no vendor) | updated | "a subscription can be cheaper than your own time" |
| F | 40 | Recommendation: "Clubworx's free tier is the safest established option, as long as you don't need belt test events" | #28, #29, #31; no FS row for "safest established" | updated | "Clubworx's free plan covers up to 20 active members with booking, payments and attendance; its belt test events add-on is listed only on its Accelerating and Established plans" |
| F | 41 | Recommendation: "use the 30-day trials on Martialytics or Kicksite" | #4, #11 | kept | "Martialytics' 30-day trial, or Kicksite's first 30 days free after booking a demo" |
| K | 56 | Table row "Self-serve sign-up (no demo call)": Kicksite "Free start offered with demo booking" (row K7) | #4 (demo form and a "Try for Free" button) | removed (page fix round 1) | Row removed; the "Free trial" row states Kicksite's condition |
| K | 57 | (row K11 removed) | no FS row | restored (page fix round 1) | "Automated recurring billing": BeltManager "US card billing coming in 2027"; Kicksite "Not stated on its pricing page; ask Kicksite" |
| K | 58 | (row K13 removed) | no FS row | restored (page fix round 1) | "Online class booking": BeltManager "RSVP only" (pricing.astro "One-tap RSVP before class"); Kicksite "Not stated on its pricing page; ask Kicksite" |
| K | 59 | FAQ 2: "You can also sign BeltManager up yourself without booking a demo"; source only mid-answer "(checked November 20, 2026)" | #1, #2, #43 | updated (page fix round 1) | "You can sign BeltManager up yourself, or book an optional 30-minute setup call…"; ends "Kicksite figures checked November 20, 2026 on kicksite.com/pricing" |
| K | 60 | FAQ 3: ends "Kicksite figures checked November 20, 2026." | Kicksite table | updated (page fix round 1) | "…on kicksite.com/pricing" |
| K | 61 | FAQ 4: "BeltManager is self-serve: you sign up… without speaking to anyone. Checked November 20, 2026." | #4 | updated (page fix round 1) | "…on your own, or book an optional 30-minute setup call. Kicksite figures checked November 20, 2026 on kicksite.com/pricing" |
| K | 62 | FAQ 5: "If you would rather be shown the product by a person than set it up yourself, that is a real difference. Checked November 20, 2026." | #3, #4; annual pricing | updated (page fix round 1) | Demo "with the first 30 days free"; "BeltManager is self-serve to start and also offers an optional 30-minute setup call"; source with domain |
| K | 63 | FAQ 6: "Most schools are running live within a day or two" | no FS row (BeltManager claim, unsourced) | updated (page fix round 1) | "You can also book an optional 30-minute setup call, which can cover your import" (index.astro) |
| K | 64 | "Choose BeltManager if… try it tonight without booking a demo" | #4 | updated (page fix round 1) | "You want to sign up and try it yourself tonight" |
| K | 65 | "the month you succeed at recruitment is also the month your software bill rises, which is an odd incentive" | Kicksite table (judgement) | updated (page fix round 1) | Removed; "BeltManager's price also steps up at its plan limits, at 25, 75 and 150 active students" |
| K | 66 | "BeltManager is self-serve, which is exactly what you want at 20 students and less reassuring at 150" | #4 | updated (page fix round 1) | "Kicksite's page offers a demo to get started. BeltManager is self-serve to start, and also offers an optional 30-minute setup call…" |
| K | 67 | "You can evaluate it without an appointment… No demo, no card, no sales sequence" (in "better fit", implied Kicksite needs an appointment) | #4 ("Try for Free" button) | updated (page fix round 1) | "You can try it on your own… No card required" |
| K | 68 | "belt testing cycles that do not fit a generic gym template" (implied contrast with a martial arts vendor) | #43 | updated (page fix round 1) | "…belt testing cycles are all part of the core product" |
| Z | 62 | (row Z8 removed) | Zen Planner: Studio includes lists "scheduling", not booking | restored (page fix round 1) | "Online class booking": BeltManager "RSVP only"; Zen Planner "Not stated on its pricing page; ask Zen Planner" |
| Z | 63 | "Choose BeltManager if… You run a dojo, not a gym, and want software that assumes belt tests exist" | #41 (Zen Planner describes eligibility notifications, testing events) | updated (page fix round 1) | "You want belt progression at the center: rank, stripes, belt test eligibility and testing cycles are core parts of BeltManager" |
| Z | 64 | "Choose BeltManager if… evaluate it yourself tonight, without a demo call" | no FS row for a demo requirement | updated (page fix round 1) | "You want to sign up and try it yourself tonight" |
| Z | 65 | H2 "Paying for breadth you will not use" | — (judgement) | updated (page fix round 1) | "What the Studio plan includes, and what you would use" |
| Z | 66 | "…attendance, a belt test record and a way to collect monthly tuition, BeltManager's Club plan is $29" | — (BeltManager: US card billing coming in 2027) | updated (page fix round 1) | Tuition clause dropped: "…attendance and a belt test record…" |
| Z | 67 | "eligibility for the next belt test is computed rather than maintained by hand" | #41 | updated (page fix round 1) | "BeltManager works out eligibility for the next belt test from attendance" |
| Z | 68 | FAQ 2–5 end "Checked November 20, 2026."; FAQ 6 has "(checked November 20, 2026)" mid-answer | Zen Planner table; feature pages | updated (page fix round 1) | Each ends "Zen Planner details/figures checked November 20, 2026 on zenplanner.com/pricing" (FAQ 2 also names zenplanner.com/martial-arts-software) |
| F | 42 | FAQ 1, featured answer, "What free means everywhere else": "Kicksite, Martialytics and Gymdesk list 30-day free trials" | #4, #11, #18 | updated (page fix round 1) | "Kicksite lists the first 30 days free after booking a demo, Martialytics and Gymdesk list 30-day free trials with no card required" |
| F | 43 | FAQ 1: "Checked… on each vendor's pricing page; the sources are linked under the table on this page" | — | updated (page fix round 1) | "Checked November 20, 2026 on clubworx.com/pricing, kicksite.com/pricing, martialytics.com/pricing, gymdesk.com/pricing and zenplanner.com/pricing" |
| F | 44 | FAQ 2: ends "Clubworx figures checked November 20, 2026." | #28, #30, #31 | updated (page fix round 1) | "…on clubworx.com/pricing" |
| F | 45 | Table: Clubworx "Yes — ≤20 members" | #28 | updated (page fix round 1) | "Yes — ≤20 active members" |
| F | 46 | Table: Martialytics "$69/mo (0–50 students)" | #6, #49 | updated (page fix round 1) | adds "its pricing page also shows a per-student example, so ask which pricing applies" |
| F | 47 | Table: Gymdesk "$75/mo… with Gymdesk Payments; $100 without" | #13, #48 | updated (page fix round 1) | "…with Gymdesk Payments or an approved partner; $100 without" |
