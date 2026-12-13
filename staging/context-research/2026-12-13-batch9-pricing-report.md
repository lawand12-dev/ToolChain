# Context research batch 9 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-9.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **4 pages attempted**
  (one sequential script per target: open → capture → verify
  title/URL):
  - `tech:1password` open `ev_918c3c6d12607398ce1ce19e21411eec9c6759b9a2670b2e420d4cf8d5d03bd9`,
    capture `ev_fa3313ea0360de6508db3d553a299313116e34d1a33925abe1cf82d746c65472`
    — **valid title/URL but skipped, not drafted** (see Selection:
    the page prices Password Manager plans and Enterprise
    Password Manager quote-only; zero mentions of Secrets
    Automation, the product this record describes)
  - `tech:browserstack` open `ev_f28875c0da75d2060f69d1fbcd4e3572cff864c3e92fb5956510612b081be587`
    (showed "BrowserStack Pricing | Plans Starting From Just
    $12.50 A Month" at browserstack.com/pricing?cycle=annual),
    capture `ev_1675cf30f50e16eecc8caea17c7e51fb38da66ec1e16e52a2f786a5e060ac3fb`
    — **invalid for BrowserStack**: the capture served
    `https://benchmark.clickhouse.com/` (ClickBench) content
  - `tech:balena` open `ev_1b22edf978812a53e2575e3b3f314227b0409af4d06a12e1dbfd57187731b6c6`
    (showed "IoT & Edge Device Management Pricing | Balena" at
    balena.io/pricing), capture `ev_49cea53849f03b54a8051015a829791ecbe860386d4ad3705ad7c460dde9351b`
    — **invalid for balena**: the capture served
    `https://docs.grok.com/build` content ("Agents Window
    overview | SpaceXSI Docs")
  - `tech:particle` open `ev_69ef5896518ffe56316d77abaf592e28947a4bbd019a690db9c2df13fd7b18c8`,
    capture `ev_ceb997bfc68f3bc4f32f2683fac16a1f3ee1532aa1d0de526cc97ba829ce8a2c`
    — **valid** (Particle tier cards + comparison table + FAQ;
    title/URL unchanged between open and capture)
  - `curl -IL` pre-checks on the queue URLs: 1password.com/pricing,
    browserstack.com/pricing, balena.io/pricing/,
    particle.io/pricing/, netbird.io/pricing and zitadel.com/pricing
    all return 200 with no redirect (balena trailing-slash
    canonical only). The two contaminated captures are therefore
    not server redirects; with correct titles at open, unrelated
    products at capture, and calls made back-to-back in single
    sequential scripts, they match the batch-7/8 pattern of
    concurrent navigation in a shared Craft browser session
    between open and capture. Cause not proven; both contaminated
    captures were discarded and nothing from them was drafted.
    The 1Password capture was likewise not drafted (product
    mismatch, below). The browser was left open (not closed) so
    as not to disrupt concurrent session work; no forms
    submitted, no logins.
- Confirmed Context.dev requests: **4 successful of 4 allowed
  (at cap)**, sequential, spent only where the Craft capture was
  invalid/incomplete:
  - `tech:browserstack` answer `cf42604f-0eda-48db-9c2f-ed7aa3920f1b`
    (fast, official pricing page only via `controls.sources`;
    returned Live Team $150 / Live Team Ultimate $375 /
    App Automate $1099 annual-billed and Volume/Enterprise null,
    with no Automate tiers)
  - `tech:browserstack` verification scrape highlights
    `2d9f74e9-394e-4ecd-aa25-554756593526` (corroborates Live
    $150/month billed annually, Team Ultimate $375/month and the
    Freelancer $19 month-to-month fragment; many stacked
    multi-product sections leave $175/$599/$39/$199/$25 fragments
    unattributed — none assigned)
  - `tech:balena` answer `ad48b75a-2e58-48a0-8af7-21e9e03ef687`
    (fast, official page only; named Free/Prototype $3 /
    Production $2 / Enterprise null but missed the Pilot tier
    and presented per-extra-device rates as tier prices)
  - `tech:balena` verification scrape highlights
    `00f153ad-be28-4aac-bb9d-98aa41db57fd` (confirms Free up to
    10 devices, Prototype 30 devices + $3 per extra device/month,
    Pilot 60 + $2, Production 110 + $2, FAQ device counts and
    yearly-billing text; bundle subscription fragments
    $159/$188/$1,720 unattributed — not drafted)
  - No Context requests were spent on `tech:particle` (valid
    Craft capture) or `tech:1password` (skipped on product
    mismatch; a Context call on the same pricing URL would have
    returned the same Password Manager plans).
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed
  (the ClickBench and grok-docs pages served by the invalid
  captures were read only far enough to establish they were not
  the target products, then discarded).

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–8 (`tech:neon`,
`tech:upstash`, `tech:cloudflare-pages`, `tech:anthropic-api`,
`tech:shopify`, `tech:stripe-node`, `tech:together-ai`,
`tech:github-actions`, `tech:openrouter`, `tech:runpod`,
`tech:openai-api`, `tech:helicone`, `tech:braintrust`,
`tech:greptile`, `tech:arize`, `tech:freestyle`,
`tech:stoplight`, `tech:passbolt`, `tech:appwrite`,
`tech:ngrok`, `tech:cursor`, `tech:descope`, `tech:logto`,
`tech:fusionauth`, `tech:sonarcloud`, `tech:spacelift`,
`tech:notion`) — **133 candidates remain** (batch 8's 136
minus the batch-8 exclusions).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is **1** (the same
34-record tie cohort; no count≥2 records remain; 99 records at
count=0). Per the batch-5/6/7/8 determination, no record in
that cohort qualifies under the batch rule (catalog summary
indicating NAMED plans on a subscription SaaS; skip pure
per-token usage APIs, licence-only records, and custom-only
records): the named-plan records there are licence-only
(`tech:ag-grid`, `tech:highcharts`) or custom/sales-gated with
no public prices (`tech:ryvn`, `tech:onlook`, `tech:paradedb`,
`tech:superglue`), and the rest are pure usage-priced
APIs/services. `tech:tiptap` (count=1, named monthly cloud
tiers) remains the batch-6/7/8 open check — its licence/cloud
mix is unresolved, so it was not selected this batch. Selection
therefore fell through to the count=0 cohort (99 records),
following the batch-7/8 next-targets queue: `tech:1password`,
`tech:browserstack`, `tech:balena`, `tech:particle`,
`tech:netbird`, `tech:zitadel`.

`tech:1password` was captured first and then **skipped as a
different-product mismatch** (not a redirect: 200, no redirect).
The record describes hosted Secrets Automation (vaults injected
into dev/CI via CLI/SDKs/Connect API), but the rendered
1password.com/pricing page contains zero mentions of Secrets
Automation: the default Enterprise tab is quote-only ("Pricing
built for you / Request a quote") for Enterprise Password
Manager and the Unified Access platform components (Enterprise
Password Manager, SaaS Manager, Privileged Access, Device
Trust), and the Business/Personal tabs' Password Manager
(individual/families/teams/business) USD prices exist only in
embedded page data with multiple promotional treatments
(e.g. Teams USD $2.49 annual / $2.99 monthly presented alongside
coupon-code variants). Drafting those Password Manager tiers
onto the Secrets Automation record would price a different
product, so no 1Password draft was made; the record needs a
Secrets Automation-specific pricing source (see Next targets).
The three drafts are therefore the next three queue records:
`tech:browserstack`, `tech:balena`, `tech:particle`.

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:particle` | freemium | high | **apply-ready** | https://www.particle.io/pricing/ | 5 (Free $0, Basic $299/mo per block, Plus $599/mo per block, Professional/Enterprise custom/null) | Craft capture |
| `tech:balena` | freemium | medium | **conditional — Free only** | https://www.balena.io/pricing/ | 5 (Free $0 up to 10 devices; Prototype/Pilot/Production null with $3/$2/$2 per-extra-device rates + 30/60/110 included devices in summaries; Enterprise null) | Craft invalid → answer + scrape verify |
| `tech:browserstack` | paid | medium | **conditional — hold / spot-check** | https://www.browserstack.com/pricing | 6 (Freelancer $19 month-to-month, Live Team $150/mo billed annually, Live Team Ultimate $375, App Automate $1099 answer-only flagged, Volume/Enterprise null) | Craft invalid → answer + scrape verify |

### Per-target notes

- **`tech:particle` — apply-ready (high).** The Craft capture
  renders the tier cards directly: Free "$0 / month, forever"
  for prototyping/personal projects (100 devices, 100K Data
  Operations); Basic "$299 / month per block" (blocks of 100
  devices + 720K Data Operations, credit card); Plus "$599 /
  month per block" (100 devices + 5M Data Operations); Professional
  and Enterprise both "Custom" / contact sales (Basic-or-Plus
  packages at discounted rates and customized packages
  respectively; annual Data Operations pooling, invoice). The
  comparison table corroborates pooling (monthly Free/Basic/Plus,
  annual Professional/Enterprise), payment methods (N/A, credit
  card, invoice) and 90-day location retention on Basic/Plus vs
  6+ months on the custom tiers. No annual/monthly price variants
  are shown for the priced tiers. The page header notes Particle
  was acquired by Digi; this does not affect the tier mapping.
- **`tech:balena` — conditional (medium), Free only.** Craft
  capture invalid (grok-docs content; see Budget) — nothing
  from it was drafted. Answer + highlights scrape on the
  official page: Free = first 10 devices always free, no card,
  no expiry; Prototype includes 30 devices with $3 per extra
  device/month; Pilot includes 60 with $2 per extra
  device/month; Production includes 110 with $2 per extra
  device/month; additional devices cost $3 on Prototype vs $2
  on Pilot/Production/Enterprise, with credit discounts from
  Pilot up and yearly-billing savings on paid plans. The raw
  answer presented the $3/$2 per-device rates as tier prices
  and missed Pilot entirely; the scrape corrects both errors.
  Bundle subscription prices were not cleanly extracted (only
  unattributed $159/$188/$1,720 Prototype-card fragments, plus
  unexplained $1.50/$18,000 fragments near Enterprise), so the
  paid tiers are drafted null with included-device counts and
  per-device rates in their summaries — the $3/$2 figures are
  deliberately **not** in `price_usd_month`. Recommendation:
  apply Free $0 only, or hold the paid tiers until a Craft
  capture in an uncontended session reads the bundle card
  prices in both billing-toggle states (which would also
  upgrade the record to high).
- **`tech:browserstack` — conditional (medium), hold /
  spot-check.** Craft capture invalid (ClickBench content; see
  Budget) — nothing from it was drafted. Answer + highlights
  scrape on the official page corroborate each other on the
  Live product: Live Team $150/month billed annually, Live Team
  Ultimate $375/month, Freelancer Plan $19 month-to-month (with
  an annual-billed option whose $ amount was not extracted; the
  page title's "from $12.50/month" could not be cleanly
  attributed to Freelancer), and Enterprise contact-sales.
  Two cautions drive the hold verdict: (1) the record's core
  product — Automate (Selenium/WebDriver testing) — has no
  cleanly attributed name↔price tier in either extraction, and
  App Automate $1,099/month billed annually rests on the answer
  alone (flagged in its tier summary); the scrape's many stacked
  product sections also produced unattributed $175/$599/$39/
  $199/$25 fragments that were not assigned to any tier.
  (2) Volume is answer-only. Recommendation: hold all
  BrowserStack tiers pending a manual spot-check of the live
  Automate/Live tabs, or apply only the corroborated
  Freelancer/Live Team/Live Team Ultimate subset; a Craft
  re-capture in an uncontended session reading the Automate tab
  would upgrade the record to high and resolve the fragments.

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. On evidence strength alone:
`tech:particle` rests on a Craft-rendered capture (named tiers
+ prices read from the rendered official page) and is the
tier1-capable pricing evidence in this file if the leader wants
that lane; `tech:browserstack` and `tech:balena` are Context
answer+scrape only (their Craft captures were invalid) and
should not be treated as tier1 evidence. Leader-side
currently-elite skipping still applies to all three records.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify the capture subject URL matches before drafting):
   `tech:browserstack` (Automate-tab tier prices; upgrade
   medium → high), `tech:balena` (bundle card prices in both
   toggle states), `tech:spacelift` (batch-8 upgrade; read
   Business/Enterprise card prices), `tech:logto` (confirm
   "Proper" name), `tech:fusionauth` (MAU-calculator prices),
   `tech:ngrok` (batch-6 medium → high), `tech:passbolt`
   Cloud-managed route (batch-6 note).
2. Remaining count=0 named-plan SaaS from the batch-8 queue
   (same explicit free+paid-plans summary test):
   `tech:netbird`, `tech:zitadel`. `tech:1password` needs a
   Secrets Automation-specific pricing source first (the
   generic 1password.com/pricing page now prices Password
   Manager / Enterprise Password Manager, not Secrets
   Automation — see Selection).
3. Still open: count=1 `tech:tiptap` licence/cloud mix,
   `tech:cursor` pricing-URL link fix (batch 6), earlier
   spot-checks (`tech:greptile` Starter vs Free,
   `tech:braintrust` Pro $249, `tech:arize` Pro $50,
   `tech:notion` Enterprise embedded-price discrepancy,
   batch 8), `tech:browserstack` App Automate $1,099
   corroboration, `tech:balena` bundle fragments
   ($159/$188/$1,720) attribution.
4. Process note for the leader: with open+capture back-to-back
   in single sequential scripts, two of four Craft captures
   this batch were still invalidated by concurrent navigation
   in the shared browser session (BrowserStack open → ClickBench
   capture; balena open → grok-docs capture), and a third was
   valid but off-product (1Password). Verifying capture
   title/URL against the target before drafting caught all
   cases correctly (1 accepted and drafted, 1 accepted and
   skipped, 2 discarded); running Craft batches strictly
   one-at-a-time remains the fix.
