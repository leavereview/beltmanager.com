# Competitor facts for the comparison articles (checked 2026-11-20)

Source for every figure: the vendor's own pricing page, fetched on **2026-11-20**. No review site,
aggregator, blog post or memory was used for any vendor figure. Quotes are copied from the page text.

Articles this feeds:
- `src/content/blog/best-martial-arts-software.md` (A1)
- `src/content/blog/gym-management-software-comparison.md` (A2)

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
