# Context research batch 13 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-13.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **17 attempts on 8 targets**
  (one sequential script per attempt: open → capture → verify
  title/URL; capture output to `/tmp/opencode/craft-batch13-<slug>`;
  browser toolset already enabled, no `enable_toolset` call needed):
  - `tech:nhost` attempt 1 capture
    `ev_cae698505825073c1837c265c089af891dca32db84bdd70edfc30a83dd8f2b39`
    served FirebirdSQL/firebird GitHub releases — **invalid**,
    discarded; attempt 2 open
    `ev_b17012f561b92636acb45dc00fda842f1f65c04fd9f5849d5a69d13ab57ec502`
    + capture `ev_f4b50c689f3df1324c1b4d00e832831ce64fade8b0fdd9650d46eb12bc33403b`
    — **valid** ("Pricing Plans for Every Stage | Nhost" at
    nhost.io/pricing) → drafted
  - `tech:orbstack` attempt 1 capture
    `ev_7dc3a7ce7e90a3923ab20e9a8a1b0de817997720f25ee6157fcbd72eba954c83`
    served honojs/hono v5.0.1 release, attempt 2 capture
    `ev_3dc9faadf7791d03cd5785e10e507d33acf137617e543705578570e6debd4471`
    served eslint-plugin-svelte docs, attempt 3 open
    `ev_05b747d4df13c02e0ed0f233d1d8bd7828ced04aabd002525300bad3fd83c396`
    + capture `ev_87b633f874501f0afdc8d49ef394ebee83497442348ea3f93bd122783b3dafc1`
    served python-hyper docs — **all invalid**, discarded
  - `tech:codenameone` open
    `ev_12a32ad1fffb5a59dd1a3936396446b4a808f9bf969cfb0b6eadf62043b6a9c9`
    + capture `ev_663d41b5a6dcd4adcc484652b7fa51b80efb610c8dc7c6effa40016fd5d3fbe6`
    — **valid** ("Pricing | Codename One" at
    www.codenameone.com/pricing/) → drafted
  - `tech:gremlin` attempt 1 capture
    `ev_0590e5fba17cfd5c0143e967bd2fab28daa2db21387493304ad3f05b3f744100`
    served @expo/vector-icons — **invalid**, discarded; attempt 2
    capture `ev_07ca291da2896c40790d3d21be9ff6d98043c55f5a3a3763001d076ab4aa9c33`
    — **valid** ("Pricing | Gremlin") but get-a-quote/custom with
    no published figures → skipped
  - `tech:frontegg` attempt 1 capture
    `ev_ca0c95d55d8ddd0f931c069c437003cd8bb08605880b5885c50a9e95d57558de`
    served FastMCP homepage, attempt 2 capture
    `ev_bda4b7dd1b507346d3104f3681952d61288a59c4d2e7b8dbb1a1084a3aa3ddf4`
    served huggingface/diffusers setup.py — **invalid**, discarded;
    attempt 3 open
    `ev_ba301b4bcd40af2a4cb32348ac58c8223f40c46b50420876617b8f59cd52e2a7`
    + capture `ev_8d120692ebb2163d2337f20027c077112fd31bfb6b2dfd6a66ae578f55a99a77`
    — **valid** ("Frontegg Pricing: Start Free with up to 7,500 MAU"
    at frontegg.com/pricing) → drafted conditional
  - `tech:workos` open
    `ev_36d2e37e46fcfa9197da55a82739c95e5f79fc05617688da641a9c77fac06b93`
    + capture `ev_faa62d3108304fd7a81150a9a30e92ed5d139334c4382fe54488891ec9eadab5`
    — **valid** ("Pricing — WorkOS") but per-MAU/per-connection
    product calculators, no named tiers → skipped
  - `tech:chargebee` attempt 1 capture
    `ev_e76c9f7d770a435096bbd146ea39ed26199ddeb72c1d9adc0a7b9514085532cf`
    served html2canvas, attempt 2 capture
    `ev_3075cb32dc7382d80e3761e5ef701ae79478141214275f2a47c6402dd22c24a8`
    served go.dev module reference, attempt 3 capture
    `ev_88fe690d2cd29679a65b3fd51338364de2aba3dc2ebe868387d30081c45ad649`
    served nx package.json — **all invalid**, discarded, nothing
    drafted from captures
  - `tech:circleci` attempt 1 capture
    `ev_71734deac6160f61ba33dc9857521ccd8d4b05c1081828007f04e3b4526ad2e2`
    served Gunicorn docs — **invalid**, discarded; attempt 2 open
    `ev_e9061601c62dc0d76ff05536307d94bd7252a6751202389156f07e340b4612ae`
    + capture `ev_a2a3b1995f1bf8f39c8ee8fc25807b172c31cd8ad37471e953606227a2b1ba77`
    — **valid** ("Pricing and Plan Information - CircleCI" at
    circleci.com/pricing/) → drafted
  - Contamination tally: **11 of 17 captures invalid** (Firebird,
    hono, eslint-plugin-svelte, python-hyper, expo vector-icons,
    FastMCP, diffusers, html2canvas, go.dev, nx, Gunicorn), all
    discarded after title/URL verification. This remains the
    batch-7/8/9/10/11/12 shared-session pattern (correct title at
    open, unrelated product at capture, calls back-to-back in one
    script); cause not proven. Four of the six retried targets
    (nhost, gremlin, frontegg, circleci) produced valid captures
    on a second/third attempt; orbstack and chargebee never did.
    The browser was left open (not closed) so as not to disrupt
    concurrent session work; no forms submitted, no logins.
- Confirmed Context.dev requests: **4 successful of 4 allowed
  (at cap)**, sequential, spent only where Craft captures were
  invalid/incomplete:
  - `tech:orbstack` answer `5adcbd98-c4c5-4202-8b0d-61288df9b5e9`
    (fast, `controls.sources=[https://orbstack.dev/pricing]` only;
    Free $0, Pro $8/user/month billed $96 annually, Enterprise
    custom) — after three contaminated Craft captures
  - `tech:frontegg` answer `29718aaf-7ab0-4008-a704-9c53e9a701e2`
    (fast, official pricing page only; Pay as you go free up to
    7,500 MAU, Enterprise custom) — spent before the third Craft
    attempt produced a valid capture confirming the same
    two-plan structure; the draft rests on the Craft capture
  - `tech:chargebee` answer `094f3bff-cd2d-4d58-a693-697fd481c8bb`
    (fast, official pricing page only; Flow $0 base, Enterprise
    custom) — after three contaminated Craft captures
  - `tech:chargebee` verification scrape highlights
    `cca9f874-63cf-4fab-970c-a70829d4ded2` (official pricing page;
    Flow | Enterprise comparison columns and the
    "$0 + 0.80% / $99 + 0.65%" volume figures, without tier-heading
    attribution for the second figure)
  - No Context requests were spent on `tech:nhost`,
    `tech:codenameone`, `tech:gremlin`, `tech:workos` or
    `tech:circleci` (valid Craft captures).
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed.
  Contaminated captures were read only far enough to establish
  title/URL mismatch, then discarded.

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–12 (`tech:neon`,
`tech:upstash`, `tech:cloudflare-pages`, `tech:anthropic-api`,
`tech:shopify`, `tech:stripe-node`, `tech:together-ai`,
`tech:github-actions`, `tech:openrouter`, `tech:runpod`,
`tech:openai-api`, `tech:helicone`, `tech:braintrust`,
`tech:greptile`, `tech:arize`, `tech:freestyle`,
`tech:stoplight`, `tech:passbolt`, `tech:appwrite`,
`tech:ngrok`, `tech:cursor`, `tech:descope`, `tech:logto`,
`tech:fusionauth`, `tech:sonarcloud`, `tech:spacelift`,
`tech:notion`, `tech:particle`, `tech:balena`,
`tech:browserstack`, `tech:zitadel`, `tech:netbird`,
`tech:growthbook`, `tech:buf`, `tech:hasura`, `tech:hyperdx`,
`tech:signoz`, `tech:kinde`, `tech:convex`) — **121 candidates
remain** (batch 12's 124 minus signoz/kinde/convex, which now
carry tiers in the catalog). Excluding batch 12's ten
attempted-and-skipped records from re-selection
(`tech:openobserve`, `tech:typesense`, `tech:uptrace`,
`tech:sendgrid`, `tech:quickwit`, `tech:traefik`,
`tech:steadybit`, `tech:mixpanel`, `tech:heap`, `tech:segment`)
leaves **111** (34 at collection count 1, 77 at count 0).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is still **1**
(the same 34-record tie cohort). Per the
batch-5/6/7/8/9/10/11/12 determination, no record in that cohort
qualifies (licence-only `tech:ag-grid`/`tech:highcharts`,
custom/sales-gated `tech:ryvn`/`tech:onlook`/`tech:paradedb`/
`tech:superglue`, the rest pure usage-priced; `tech:tiptap`'s
licence/cloud mix still unresolved). Selection therefore fell
through to the count=0 cohort following the batch-12
next-targets queue, with skips documented at each step:

- `tech:nhost` (queue 1st) — drafted (below).
- `tech:orbstack` (queue 2nd) — drafted medium/conditional
  (answer-only after three contaminated captures; licence
  caveat in its note).
- `tech:codenameone` (queue 3rd) — drafted (below).
- `tech:gremlin` (queue 4th) — valid retry capture: "Get a
  quote" / "get a custom quote", priced per service, FAQ "Why
  don't you publish prices?" **Skipped as custom-only.**
- `tech:frontegg` (queue 5th) — drafted conditional (below).
- `tech:workos` (queue 6th) — valid capture: AuthKit free to
  1M MAU then $2,500/additional 1M users/mo, SSO and Directory
  Sync $125/$100/$80/$65 per connection by volume, Audit Logs
  and Radar per-unit calculators; no named plan tiers (Scale/
  Enterprise appear only as unpriced support plans). **Skipped
  as pure-usage.**
- Remaining slot filled by the next count=0 named-plan SaaS
  candidates, attempted in order: `tech:chargebee` (three
  contaminated captures; Context answer + verification scrape
  show only Flow and Enterprise comparison columns priced as
  $0 + 0.80% / $99 + 0.65% of invoicing volume — **not drafted**:
  percentage-of-volume pricing with no flat paid tier figure to
  draft, the pure-usage pattern; needs a Craft re-capture and a
  leader decision on whether % pricing is draftable),
  **`tech:circleci` drafted**.

`tech:highlight`, `tech:weights-and-biases` and `tech:1password`
were not re-attempted (batch-11/12 status unchanged:
different-product redirects / wrong-product pricing page; leader
decisions still open).

## Pricing (5 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:nhost` | usage_based | high | **apply-ready** | https://nhost.io/pricing | 4 (Starter $0/mo, Pro from $25/mo, Team from $599/mo, Enterprise custom/null) | Craft capture (attempt 2) |
| `tech:orbstack` | freemium | medium | **conditional — licence-only review** | https://orbstack.dev/pricing | 3 (Free $0, Pro $8/user/mo billed annually, Enterprise custom/null) | Craft invalid ×3 → answer |
| `tech:codenameone` | freemium | high | **apply-ready** | https://www.codenameone.com/pricing.html | 5 (Free $0, Basic $25/mo billed annually, Pro $85, Enterprise $450, Corporate from $25,000/yr null) | Craft capture |
| `tech:frontegg` | usage_based | high | **conditional-hold** (structure confirmed, no paid figure) | https://frontegg.com/pricing | 2 (Pay as you go $0 at free allowance, Enterprise custom/null) | Craft capture (attempt 3) + answer |
| `tech:circleci` | usage_based | high | **apply-ready** (starting-at credit caveat) | https://circleci.com/pricing/ | 3 (Free $0/mo, Performance starting at $15/mo, Scale custom/null billed annually) | Craft capture (attempt 2) |

### Per-target notes

- **`tech:nhost` — apply-ready (high).** Attempt 1 capture
  contaminated (Firebird, discarded); attempt 2 valid. Cards +
  comparison header agree: Starter "$0 / month" (limit of 1
  project, paused after 1 week inactivity; 1 GB database, 1 GB
  storage, 5 GB egress, functions, realtime APIs, IaC, unlimited
  users, OAuth, community support); Pro "From $25 / month"
  ($15 compute credits included; 10 GB database, 50 GB
  storage/egress, automated backups, point-in-time recovery,
  BYO services, managed Grafana, email support); Team "From
  $599 / month" ($15 credits; SOC 2 Type II, email SLA, dedicated
  Discord, external databases, advanced GraphQL); Enterprise
  "Contact us" (SLAs, dedicated TAM, dedicated clusters add-on).
  Pro/Team drafted at their published "From" figures with the
  basis stated (starts-at precedent); overages apply beyond
  included amounts. Named plans with monthly bases pass the
  named-plan test despite the usage_based catalog model
  (batch-12 Convex precedent).
- **`tech:orbstack` — conditional (medium), answer-only.** All
  three Craft captures contaminated (hono, eslint-plugin-svelte,
  python-hyper; discarded). The fast answer restricted to the
  official page returned exactly Free $0 (personal,
  non-commercial use), Pro $8/user/month billed $96 annually
  (business/commercial use, Debug Shell, priority support),
  Enterprise custom (SAML SSO, invoice/PO). Caution: this is a
  per-user commercial licence for a desktop runtime, not hosted
  SaaS — apply only if per-user licence plans are in scope
  (batch-6 Passbolt precedent), otherwise hold as licence-only.
  A Craft re-capture in an uncontended session upgrades it to
  high and confirms the annual basis.
- **`tech:codenameone` — apply-ready (high).** Valid first
  capture. Free $0 (100 build credits/month, 8 per iOS build,
  4 MB JAR limit); the capture renders the annual-billing state
  ("Prices shown are monthly equivalents with yearly billing"):
  Basic $25/mo billed $300/year (unlimited credits, native
  sources, 50 MB JAR, 5,000 pushes/mo), Pro $85/mo billed
  $1,020/year (concurrent builds, Crash Protection to GitHub
  Issues, 1M pushes/mo, email support, 14-day trial), Enterprise
  $450/mo billed $5,400/year (priority builds/CI, on-device
  tests, 10M pushes/mo, phone support). Corporate "Starts at
  $25,000 USD/year, scoped per deployment" (private/on-prem
  cloud) drafted null with the annual figure in its summary.
  Per-developer-seat footnote; monthly-toggle prices were not
  rendered. The GPLv2-classpath-exception framework itself is
  royalty-free; tiers drafted are the cloud-build/service plans.
- **`tech:frontegg` — conditional-hold (high confidence in
  structure).** Attempts 1–2 contaminated (FastMCP, diffusers;
  discarded); Context answer spent; attempt 3 valid and agreeing
  with the answer. The page confirms exactly two plans: Pay as
  you go "$0 /month" at the calculator's zero state — FAQ: "$0 a
  month for up to 7,500 monthly active users and 5 enterprise
  SSO/SCIM connections… No credit card is needed" — beside a
  B2B/B2C usage calculator ("Pay only for what you use,
  starting free up to 7,500 users"); and Enterprise "Custom /
  Contact sales" (multiple environments, advanced fraud
  protection, 99.99% SLA, premium support; FAQ adds custom
  roles, entitlements, per-tenant MFA, unlimited environments,
  audit streaming, private deployment, HIPAA). Both tier names
  are page-confirmed, but no paid monthly figure exists: beyond
  the free allowance pricing is calculator-bound (per-unit
  rates not extracted from the rendered HTML) and Enterprise is
  custom — the batch-12 heap/steadybit custom-only pattern.
  Drafted conditional-hold so the leader can skip/hold or
  re-capture with calculator states exercised; do not apply
  Pay as you go as a flat $0 unlimited plan.
- **`tech:circleci` — apply-ready (high), starting-at caveat.**
  Attempt 1 contaminated (Gunicorn, discarded); attempt 2
  valid. Free "$0 /month, no credit card required" (up to 6,000
  build minutes small Docker, up to 5 active users/month, 30x
  concurrency, 30,000 free credits/month); Performance "Our
  most flexible plan. Pay only for what you use. / Starting at
  $15 /month" (30,000 credits included free, 5 active users,
  additional users $15/month, 80x concurrency; FAQ: additional
  credits $15 per 25,000, paid credits roll over 12 months) —
  drafted at the published starting-at $15 with its basis
  stated (batch-12 SigNoz minimum precedent; it is a credit
  starting point, not flat unlimited); Scale "Billed annually /
  Book a demo / Customizable plans" drafted null. Credit-metered
  consumption on every tier, but named plans with monthly
  figures pass the named-plan test (batch-12 Convex precedent);
  leader may hold Performance on a stricter pure-usage line.

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. `tech:nhost`, `tech:codenameone`,
`tech:frontegg` and `tech:circleci` rest on Craft-rendered
captures (named tiers + prices/structure read from the rendered
official pages) and are the tier1-capable pricing evidence in
this file if the leader wants that lane (frontegg's verdict is
still conditional-hold on pricing-structure grounds);
`tech:orbstack` is Context-answer only (all three Craft captures
contaminated) and should not be treated as tier1 evidence.
Leader-side currently-elite skipping still applies to all five
records.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify the capture subject URL matches before drafting;
   second/third back-to-back attempts recovered 4 of 6
   contaminated targets this batch): `tech:orbstack`
   (upgrade medium → high; confirm Pro annual basis),
   `tech:chargebee` (settle Flow/Enterprise card headings for
   the $0 + 0.80% / $99 + 0.65% figures; leader decision on
   %-of-volume draftability first), `tech:frontegg`
   (calculator states beyond the free allowance), plus the
   standing batch-12 upgrade queue: `tech:hasura`,
   `tech:typesense`, `tech:sendgrid` (correct Twilio pricing
   URL first), `tech:netbird`, `tech:growthbook`,
   `tech:browserstack`, `tech:balena`, `tech:spacelift`,
   `tech:logto`, `tech:fusionauth`, `tech:ngrok`,
   `tech:passbolt` Cloud-managed route.
2. Skipped this batch, leader decision or new source needed:
   `tech:gremlin` (valid capture; get-a-quote custom pricing,
   FAQ explains prices are deliberately unpublished),
   `tech:workos` (valid capture; pure per-MAU/per-connection
   calculators with no named tiers — draftable only if the
   leader accepts per-unit rates with null monthly prices),
   `tech:chargebee` (see 1). Earlier still open: `tech:openobserve`
   + `tech:uptrace` (batch 12, pure per-GB), `tech:quickwit`
   (404 link fix), `tech:mixpanel` (DNS), `tech:traefik` /
   `tech:steadybit` / `tech:heap` / `tech:segment` (batch 12,
   custom-only).
3. Unattempted count=0 candidates for the next batch (same
   named-plan test): `tech:stytch`, `tech:launchdarkly`,
   `tech:depot`, `tech:codefresh`, `tech:cirrusci`,
   `tech:blaxel`. Still open from earlier batches: count=1
   `tech:tiptap` licence/cloud mix, `tech:cursor` pricing-URL
   link fix (batch 6), `tech:highlight` /
   `tech:weights-and-biases` different-product redirects and
   `tech:1password` Secrets Automation source (batches 9–12),
   earlier spot-checks (`tech:greptile`, `tech:braintrust`,
   `tech:arize`, `tech:notion`, batch 8).
4. Process note for the leader: contamination worsened this
   batch — 11 of 17 Craft captures served an unrelated product
   (Firebird, hono, eslint-plugin-svelte, python-hyper, expo
   vector-icons, FastMCP, diffusers, html2canvas, go.dev, nx,
   Gunicorn) despite back-to-back open→capture in single
   sequential scripts, and verifying capture title/URL before
   drafting caught every one. One back-to-back retry recovered
   nhost/gremlin/circleci and a third attempt recovered
   frontegg; orbstack and chargebee failed three times each and
   consumed the full Context allowance (4/4). Running Craft
   batches strictly one-at-a-time remains the real fix.
