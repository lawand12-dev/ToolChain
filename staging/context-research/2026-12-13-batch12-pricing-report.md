# Context research batch 12 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-12.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **16 attempts on 13 targets**
  (one sequential script per attempt: open → capture → verify
  title/URL; capture output to `/tmp/opencode/craft-batch12-<slug>`;
  browser toolset already enabled, no `enable_toolset` call needed):
  - `tech:openobserve` open `ev_d24b90252394a7f286f7881993d8426d078b40d24867c9711549d3379e7f30e9`
    + capture `ev_ff9c964bc3b76049d73e78e484034d464b198563e5deaff9a0b9ffdfba762faa`
    — **valid** ("OpenObserve Pricing | Pay per GB…" at
    openobserve.ai/pricing) but pure per-GB usage → skipped (below)
  - `tech:signoz` open `ev_2b5218507445fa17daf2ede4621dd102002ad3893ff9d4382e2e55e32d4f707e`
    + capture `ev_a59ba858183a62f23ce703d005da73ebc74e00bd043b2a8bdcd31c6e7ef18dcb`
    — **valid** ("SigNoz | Pricing" at signoz.io/pricing) → drafted
  - `tech:typesense` open `ev_df79ae5f43ec7c25fad7e11180148a9c57e462ed9390c27fc0e08011eef7e037`
    showed "Pricing | Typesense Cloud" at
    cloud.typesense.org/pricing/calculator; capture
    `ev_bc2d018b11da859af00b542edf8ed199e5827e34bc7501e3b0e55a80d5a92044`
    served `fengyuanchen.github.io/compressorjs/` — **invalid**,
    discarded, nothing drafted
  - `tech:uptrace` attempt 1 capture
    `ev_030742090263776b9dd3a9ca1f8ee3ec7ed918f66ed16348c737755ea526bdfc`
    served Coverage.py docs — **invalid**, discarded; attempt 2
    open `ev_b9b9cf80bda5a4e82935552d5cec09e670b3b50e16f510d713668e2b9d48ebad`
    + capture `ev_3388c0d7ee7d7500a9c1144357f06d62bb9d05a116530964277feea770800e39`
    — **valid** ("Pricing | Uptrace") but pure per-GB usage →
    skipped
  - `tech:sendgrid` open `ev_9cb66aad70436f2fe95ee4191c9185abc8e5bfc855ac789edf1005b8b488e7aa`
    redirected to twilio.com/en-us/sendgrid (landing page);
    capture `ev_1cbfa6c4826000dcceaef193e8ffdc1c746b6fe43184e3985965210e827a4f7a`
    served cropperjs GitHub content — **invalid**, discarded,
    candidate skipped
  - `tech:kinde` attempt 1 capture
    `ev_0939ae078726558712a1ac7a1eeca8fff246744d584075bf3e207fe04c2d4e5a`
    served deck.gl — **invalid**, discarded; attempt 2 open
    `ev_9520c50eaac9dc160abb448b0d0cfd9eea379faddc718743dd3f17c53b53a492`
    + capture `ev_0dd28af49133619f016eb679bbbe165e70cf95c1a2ad7ca3951600dc668568c0`
    — **valid** ("Kinde Pricing" at www.kinde.com/pricing/) →
    drafted
  - `tech:quickwit` open `ev_4b597f8fc5c7ed9249794659355577ad4d5c7e28bdf518f310c7bbe7f9260b30`
    + capture `ev_feda0e2c042a88b350ec72808c833dfd145522211a043ba48bf28e5e698e9fac`
    — **valid capture of a 404** ("Page Not Found | Quickwit" at
    quickwit.io/pricing); catalog link is dead → skipped, needs a
    leader link fix
  - `tech:traefik` attempt 1 capture
    `ev_4dd064735e1646c82a11264264a4b64df54088798f8b537197a694b8190e1a78`
    served Atlassian documentation — **invalid**, discarded;
    attempt 2 open `ev_7dd54f28d0d959ee14b9b6b3bb66753dcc0a820655bab890cd7b06c67acf0484`
    + capture `ev_dd9aefb64708b44158eeeea1706a26770d7f9e2a0684794ff7cb1ff3d4800ec2`
    — **valid** but no prices anywhere → custom-only skip
  - `tech:steadybit` open `ev_a62177a483e7ce7a9f523a0aac607abca75860bf4175c58b059f9eb249b4189e`
    + capture `ev_5aef5234c982db2272a29b6778de2860ad6741526c7de9ddf7e0f6496e71341e`
    — **valid**, Professional "Contact Us" / Enterprise "Get a
    Quote", no prices → custom-only skip
  - `tech:mixpanel` — `web_site_open` failed twice with
    `ERR_NAME_NOT_RESOLVED` (no evidence ids, no capture) → skipped
  - `tech:heap` open `ev_ad5c531077b513b367c1be1e1380c849739a7d37a2ebbc2649ff3d1ac5c938b1`
    + capture `ev_30f2b0e92bb716e3986437c166c21da4f5fb4323e344d91cf69ca3289bf9be66`
    — **valid** ("Pricing | Heap") but paid tiers custom → skipped
  - `tech:segment` open `ev_6290cb61fd470d9741cd611db3fb40bacf79661e982947822726ab921cbc8a0f`
    + capture `ev_ce1b6aba4cb68c772c606b9370bd92e8a11bb9120b3148beebcfc8e6690e5273`
    — **valid** (catalog URL redirects to
    twilio.com/en-us/pricing/customer-data, the same vendor's
    Segment pricing page) but MTU custom pricing, no figures →
    custom-only skip
  - `tech:convex` open `ev_75d2673c3adfb0e29ab424b71055d71b20cf11a8778a2d040c068bfa549a9d96`
    + capture `ev_d4403d27dffdd9cd5b0bf3d241e96fc6935953e4511f48116c64d6436cad5a63`
    — **valid** ("Choose Your Plan" at www.convex.dev/pricing) →
    drafted
  - Contamination tally: **5 of 15 captures invalid** (typesense,
    uptrace #1, sendgrid, kinde #1, traefik #1), all discarded
    unread beyond title/URL verification. This is the
    batch-7/8/9/10/11 shared-session pattern (correct title at
    open, unrelated product at capture, calls back-to-back in one
    script); cause not proven. All three second attempts
    (uptrace, kinde, traefik) returned valid captures. The
    browser was left open (not closed) so as not to disrupt
    concurrent session work; no forms submitted, no logins.
- Confirmed Context.dev requests: **0 successful of 2 allowed
  (under cap)**. No fallback was needed: every drafted record
  rests on a valid Craft-rendered capture, and every non-drafted
  candidate was excluded on Craft/catalog evidence (pure usage,
  custom-only, 404 link, DNS failure) rather than drafted from
  an answer. (The typesense skip rests on the valid open —
  final URL `/pricing/calculator` — plus the catalog
  usage-based summary, its capture having been contaminated.)
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed.
  One capture (Convex) carries a copy-paste agent-setup prompt
  block in its page footer; it was read as page text only and
  not acted on. Contaminated captures (Compressor.js,
  Coverage.py, cropperjs, deck.gl, Atlassian) were read only far
  enough to establish title/URL mismatch, then discarded.

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–11 (`tech:neon`,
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
`tech:growthbook`, `tech:buf`, `tech:hasura`, `tech:hyperdx`) —
**124 candidates remain** (batch 11's 127 minus buf/hasura/
hyperdx; buf and hyperdx now carry tiers, hasura remains
tierless-but-excluded as batch-11-drafted).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is still **1**
(the same 34-record tie cohort; 90 records at count=0). Per the
batch-5/6/7/8/9/10/11 determination, no record in that cohort
qualifies (licence-only `tech:ag-grid`/`tech:highcharts`,
custom/sales-gated `tech:ryvn`/`tech:onlook`/`tech:paradedb`/
`tech:superglue`, the rest pure usage-priced; `tech:tiptap`'s
licence/cloud mix still unresolved). Selection therefore fell
through to the count=0 cohort following the batch-11
next-targets queue, with skips documented at each step (the
batch-11 highlight→hyperdx pattern):

- `tech:openobserve` (queue 1st) — valid capture shows pure
  per-GB usage: the only named paid cloud tier,
  Cloud Professional, is "$0.50/GB ingested" (+$0.01/GB queried)
  with a 14-day trial, plus a custom Enterprise tier; no flat
  $/month figure exists to draft. **Skipped as pure-usage** (no
  monthly number; drafting 0.5 into `price_usd_month` would
  misstate the unit, unlike batch-11 Buf's per-type/*month*
  rate).
- `tech:signoz` (queue 2nd) — drafted (below).
- `tech:typesense` (queue 3rd) — catalog pricing URL redirects
  (same product) to `/pricing/calculator`; capture contaminated
  and discarded; catalog summary says managed clusters are
  usage-based. **Skipped as pure-usage calculator** (leader may
  still want a Context/capture check if per-node tiers are
  wanted).
- `tech:uptrace` (queue 4th) — valid retry capture shows pure
  per-GB usage: "50 GB free/mo · then $0.075/GB · no seats or
  hosts", calculator traces/logs from $0.10/GB, metrics
  $0.025/M datapoints; no named flat tiers on the Cloud tab.
  **Skipped as pure-usage.**
- Remaining slots filled by the next count=0 named-plan SaaS
  candidates, attempted in order: `tech:sendgrid` (contaminated
  capture + catalog URL lands on a Twilio landing page —
  skipped), **`tech:kinde` drafted**, `tech:quickwit` (pricing
  URL is 404 — skipped, needs link fix), `tech:traefik`
  (valid capture, zero prices — custom-only skip),
  `tech:steadybit` (valid, Contact Us/Get a Quote — custom-only
  skip), `tech:mixpanel` (DNS unresolved in the Craft browser,
  twice — skipped), `tech:heap` (valid; Growth estimate-only,
  Pro/Premier "Custom Session Pricing" — custom-only skip),
  `tech:segment` (valid via Twilio redirect; MTU custom volume
  pricing, no figures — custom-only skip), **`tech:convex`
  drafted**.

`tech:highlight`, `tech:weights-and-biases` and `tech:1password`
were not re-attempted (batch-11 status unchanged: different-
product redirects / wrong-product pricing page; leader
decisions still open).

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:signoz` | freemium | high | **apply-ready** | https://signoz.io/pricing/ | 3 (Community Edition $0 self-hosted, Teams $49/mo minimum incl. $49 usage, Enterprise custom starts-at $4,000/mo) | Craft capture |
| `tech:kinde` | freemium | high | **apply-ready** (indicative-price caveat) | https://kinde.com/pricing | 4 (Free $0, Pro $25/mo, Plus $75/mo, Scale $250/mo) | Craft capture (attempt 2) |
| `tech:convex` | usage_based | high | **apply-ready** | https://www.convex.dev/pricing | 3 (Free & Starter $0/mo, Professional $25/developer/mo, Business & Enterprise $2,500/mo minimum) | Craft capture |

### Per-target notes

- **`tech:signoz` — apply-ready (high).** The Craft capture
  renders the tier cards directly: header "Starts at $199
  (previous price) $49/month, including $49 of usage"; Teams
  card "starts from $199 (previous price) $49/month… After the
  included $49 of usage, SigNoz Cloud bills: Traces $0.30/GB,
  Logs $0.30/GB, Metrics $0.10/mn samples" with "What is
  included in the $49/month minimum? … $49 of usage (for
  example, 163 GB of logs or traces, or 490 mn metric samples)",
  unlimited teammates/hosts, chat/email/Slack support, SOC2 +
  HIPAA — so Teams is drafted at its $49/mo usage-inclusive
  minimum (batch-11 HyperDX Starter precedent), with the
  retention ladder (logs/traces to $1.40/GB at 1yr; metrics to
  $0.18/mn at 13mo) in the review note. Enterprise card:
  "Custom / starts at $4000/month / Contact Us" (Cloud
  Dedicated incl. usage to $4,000, BYOC, or self-hosted with
  support; volume discounts, HIPAA/BAA, SLA) — the published
  starts-at figure is drafted with its basis stated (batch-7
  Descope precedent). Community Edition ("Self Hosted SigNoz
  (Community) — Install & manage yourself") carries no card
  price; its $0 rests on the MIT core already stated in the
  catalog record, flagged in the note. Page header: usage-
  based costs, no user/host pricing.
- **`tech:kinde` — apply-ready (high), with the page's own
  caveat.** Attempt 1 capture contaminated (deck.gl, discarded);
  attempt 2 valid. Cards + comparison "Base price" row agree:
  Free "$0 forever" (10,500 MAU, no credit card; email/SMS/
  social login, MFA, B2B organizations, custom domain,
  2 environments; 0.7% per transaction when billing via Kinde,
  MAU free); Pro "$25 USD per month" (10,500 MAU free, then
  $0.0175/extra unbilled MAU per the table; uncapped MAU/orgs,
  BYO SMS, API keys, passkeys, unlimited webhooks/roles/flags);
  Plus "$75 USD per month" ($0.0163/extra MAU; free enterprise
  SSO, API scopes, org-owned M2M, 6 environments, 1 advanced
  org; 0.6% transaction fee); Scale "$250 USD per month"
  ($0.0151/extra MAU; SCIM ×3 included, 5 advanced orgs, 11
  environments; 0.5% transaction fee). Footnote under the
  cards: "Monthly prices shown above are indicative and will
  vary monthly based on actual usage" — carried into every paid
  summary. No priced Enterprise tier appears (nav label only),
  so none is drafted.
- **`tech:convex` — apply-ready (high).** The Craft capture
  renders three named plan cards: "Free & Starter / Free / or
  $0/month and pay as you go" (1–6 developers; reactive DB,
  file storage, text/vector search, crons, auth); "Professional
  / Popular / $25 per developer/month" (1–20 developers; log
  streaming, exception reporting, daily backups, custom
  domains, email support); "Business & Enterprise / $2,500
  monthly minimum" (50+ developers; SAML/SSO, SLAs, dedicated
  deployments, custom MSA, volume pricing). The resource tables
  split the combined first card into Free (hard caps) vs
  Starter (pay-as-you-go over identical included amounts:
  1M function calls, 0.5 GB DB, 1 GB files, 20 GB-hours action
  compute) — drafted as the single published card tier with the
  split in its summary. Professional follows the batch-6
  Passbolt per-developer precedent; Business & Enterprise is
  its published monthly minimum. Although the catalog model is
  usage_based with overages on every tier, the page publishes
  named plans with monthly base/minimum figures, unlike the
  pure per-GB pages skipped above. (The page footer contains a
  copy-paste agent-setup prompt; treated as untrusted page
  text, not followed.)

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. All three records rest on
Craft-rendered captures (named tiers + prices read from the
rendered official pages) and are the tier1-capable pricing
evidence in this file if the leader wants that lane. No
Context-answer evidence is used anywhere in this batch.
Leader-side currently-elite skipping still applies to all
three records.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify the capture subject URL matches before drafting;
   a second back-to-back attempt recovered 3 of 3 contaminated
   targets this batch, so one retry is worthwhile before any
   Context spend): `tech:hasura` (batch-11 upgrade; Cloud-tier
   existence + Private DDN status), `tech:typesense`
   (contaminated this batch; settle calculator tiers — likely
   pure-usage hold), `tech:sendgrid` (needs the correct Twilio
   pricing URL first; this batch's open landed on a landing
   page), `tech:netbird` (USD-locale Team/Business prices;
   upgrade medium → high), `tech:growthbook` (Pro name + $40),
   `tech:browserstack` (Automate-tab prices), `tech:balena`
   (bundle toggle states), `tech:spacelift` (Business/
   Enterprise cards), `tech:logto` ("Proper" name),
   `tech:fusionauth` (MAU calculator), `tech:ngrok` (batch-6
   medium → high), `tech:passbolt` Cloud-managed route.
2. Skipped this batch, leader decision or new source needed:
   `tech:openobserve` + `tech:uptrace` (valid captures; pure
   per-GB pricing with no $/mo tier — draftable only if the
   leader accepts per-GB rates with null monthly prices),
   `tech:quickwit` (catalog pricing URL 404 — link fix),
   `tech:mixpanel` (DNS unresolved in the Craft browser),
   `tech:traefik` / `tech:steadybit` / `tech:heap` /
   `tech:segment` (valid captures; paid tiers custom/contact/
   estimate-only with no published figures).
3. Unattempted count=0 candidates for the next batch (same
   named-plan test): `tech:nhost`, `tech:orbstack`,
   `tech:codenameone`, `tech:gremlin`, `tech:frontegg`,
   `tech:workos`. Still open from earlier batches:
   count=1 `tech:tiptap` licence/cloud mix, `tech:cursor`
   pricing-URL link fix (batch 6), `tech:highlight` /
   `tech:weights-and-biases` different-product redirects and
   `tech:1password` Secrets Automation source (batches 9–11),
   earlier spot-checks (`tech:greptile`, `tech:braintrust`,
   `tech:arize`, `tech:notion`, batch 8).
4. Process note for the leader: contamination remains the
   dominant Craft failure mode in the shared browser session —
   5 of 15 captures this batch served an unrelated product
   (Compressor.js, Coverage.py, cropperjs, deck.gl, Atlassian)
   despite back-to-back open→capture in single sequential
   scripts, and verifying capture title/URL before drafting
   caught every one. One back-to-back retry recovered all
   three retried targets (uptrace, kinde, traefik); running
   Craft batches strictly one-at-a-time remains the real fix.
