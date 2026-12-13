# Context research batch 7 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-7.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **3 pages (at cap)** —
  official pricing page opened and captured per target, tier
  name↔price mapping read from the rendered HTML where valid:
  - `tech:descope` open `ev_da92e1a6afcade364bfe2d70ed5b2121bb20b5f4bf9d6f2ccb59add693eefad1`,
    capture `ev_1542ee2f347566df6fc8f6113fd0c9d7574f165f39be89e90439f6f41e1ee755`
    — **valid** (Descope tier cards + comparison table)
  - `tech:logto` open `ev_f32a7651c42424cba45609bca3b8a0f93ce229d6d884048805b46a5d515e70e4`
    (showed "Pricing · Logto" at logto.io/pricing), capture
    `ev_62385dedc0e61d975464e97fa4a065691c2361ff178a9ac5f6826b9eae22c08c`
    — **invalid for Logto**: the capture served
    `https://www.wiz.io/` content (zero Logto mentions)
  - `tech:fusionauth` open `ev_9eca2d6b8defe47352cc21aa24f782ed9e95a6f3e1ce722f392d136ca466d083`
    (showed the FusionAuth pricing title), capture `ev_0d91f674d807ff0563434f3241409a7a497c9ce440b78fc3b58fa16e2e225ef5`
    — **invalid for FusionAuth**: the capture served
    `https://agents.md/` content (zero FusionAuth mentions)
  - `curl -I` on both catalog URLs returns HTTP 200 with no
    redirect, so neither flip is a server redirect (contrast
    batch 6 `tech:cursor`); the pattern — correct title at open,
    unrelated product at capture, calls made back-to-back — is
    consistent with concurrent navigation in a shared Craft
    browser session between open and capture. Cause not proven;
    treat both captures as unusable for their targets. The
    browser was left open (not closed) so as not to disrupt any
    concurrent session work; no forms submitted, no logins.
- Confirmed Context.dev requests: **3 successful of 4 calls
  attempted (at cap)**, sequential, spent only where the Craft
  capture was invalid/incomplete:
  - `tech:logto` answer `aeeb1d62-840b-4322-8f82-004d3c65e7ed`
    (fast, official pricing page only via `controls.sources`)
  - `tech:fusionauth` answer `c9b7a3dd-fd79-47b0-b102-ecde030240cc`
    (fast, official pricing page only; named tiers/billing,
    extracted no paid prices)
  - `tech:fusionauth` verification scrape highlights
    `c3999773-1d86-4db0-8e7b-80df1514aa88` (confirms tier names,
    Community free, paid tiers billed annually, MAU-selection
    pricing widget; numeric /mo figure in clipped text)
  - 1 further call (`tech:fusionauth` json scrape) was rejected
    with a 400 schema-validation error before any research ran
    (`69e71471-592d-4669-8fc4-5d067323057e`, malformed
    `jsonParams.schema`); not retried, to stay within the
    4-request cap under any counting.
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed
  (the wiz.io and agents.md pages served by the two invalid
  captures were read only far enough to establish they were not
  the target products, then discarded).

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied in batches 1–6 (`tech:neon`,
`tech:upstash`, `tech:cloudflare-pages`, `tech:anthropic-api`,
`tech:shopify`, `tech:stripe-node`, `tech:together-ai`,
`tech:github-actions`, `tech:openrouter`, `tech:runpod`,
`tech:openai-api`, `tech:helicone`, `tech:braintrust`,
`tech:greptile`, `tech:arize`, `tech:freestyle`,
`tech:stoplight`, `tech:passbolt`, `tech:appwrite`,
`tech:ngrok`, `tech:cursor`) — **139 candidates remain**
(batch 6's 143 minus the batch-6 exclusions).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is **1** (a
34-record tie cohort; no count≥2 records remain). Per the
batch-5/6 determination, no record in that count=1 cohort
qualifies under the batch rule (catalog summary indicating
NAMED plans on a subscription SaaS; skip pure per-token usage
APIs, licence-only records, and custom-only records): the
named-plan records there are licence-only (`tech:ag-grid`,
`tech:highcharts`) or custom/sales-gated with no public prices
(`tech:ryvn`, `tech:onlook`, `tech:paradedb`,
`tech:superglue`), and the rest are pure usage-priced
APIs/services. `tech:tiptap` (count=1, named monthly cloud
tiers) remains the batch-6 open check — its licence/cloud mix
is unresolved, so it was not selected this batch. Selection
therefore fell through to the count=0 cohort (105 records),
following the batch-6 next-targets queue: `tech:descope`
(hosted auth SaaS with free and paid plans), `tech:logto`
(Logto Cloud free and paid plans), and `tech:fusionauth`
(free/community and paid tiers; Community boundary checked
on-page).

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:descope` | freemium | high | **apply-ready** | https://www.descope.com/pricing | 4 (Free Forever $0, Pro from $249/mo billed annually, Growth from $799/mo billed annually, Enterprise custom/null) | Craft capture |
| `tech:logto` | freemium | medium | **apply-ready** (spot-check tier name) | https://logto.io/pricing | 3 (Free $0, Proper $24/mo, Enterprise custom/null) | Craft invalid → answer |
| `tech:fusionauth` | freemium | medium | **conditional — Community only** | https://fusionauth.io/pricing | 4 (Community $0; Starter/Essentials/Enterprise null — MAU-dependent billed-annually prices not extracted) | Craft invalid → answer + scrape verify (incomplete) |

### Per-target notes

- **`tech:descope` — apply-ready (high).** The Craft rendered
  capture shows an exact name↔price mapping in the tier cards,
  corroborated by the in-depth comparison table ("Base monthly
  price": $0 / $249 / $799 / Speak with us): Free Forever $0
  (7,500 MAUs, 10 tenants, 3 SSO connections, no overages),
  Pro "Starts at $249/mo" billed annually (usage overages
  apply; extra MAU $0.05, tenant $1, SSO connection $50 per
  the comparison table), Growth "Starts at $799/mo" billed
  annually, Enterprise "Contact Us". Both paid figures are
  billed-annually only (no monthly-billed variant shown) and
  are recorded with that basis in their summaries.
- **`tech:logto` — apply-ready (medium), spot-check advised.**
  Craft capture invalid (wiz.io content; see Budget) — Wiz
  plans were not drafted. The official-page-only answer names
  Free $0 (50K MAU/tokens, 3 apps) / Proper $24/mo (unlimited
  MAU, extras at $8/$96/$4) / Enterprise custom. No annual
  variant was returned, so none is recorded. The exact middle
  tier name ("Proper") and token-fee detail rest on that single
  answer — no verification scrape was spent (cap reached on
  fusionauth) — so the leader should spot-check the name on
  the official page before applying. A Craft capture in an
  uncontended session would upgrade this to high.
- **`tech:fusionauth` — conditional (medium).** Craft capture
  invalid (agents.md content; see Budget). Answer + highlights
  verify the on-page structure: Community free/unlimited
  self-hosted, and Cloud Starter/Essentials/Enterprise billed
  annually with prices driven by an MAU-selection widget
  ("How many monthly active users?"); the numeric /mo figure
  was in clipped text and was not extracted by either call.
  The draft therefore carries Community $0 and null paid tiers
  whose summaries state plainly that null = MAU-dependent price
  not extracted, **not** custom-only. Recommendation: apply
  only the Community $0 tier, or hold the record until one
  Craft capture in an uncontended session reads the
  calculator's displayed prices per tier. The batch-6
  Community-boundary concern is resolved by the page itself:
  Community is the free self-hosted edition presented
  alongside the paid Cloud tiers.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify the capture subject URL matches before drafting):
   `tech:logto` (upgrade medium → high; confirm "Proper"
   name), `tech:fusionauth` (read MAU-calculator prices for
   Starter/Essentials/Enterprise; do not apply paid nulls as
   custom), `tech:ngrok` (batch-6 medium → high),
   `tech:passbolt` Cloud-managed route (batch-6 note).
2. Remaining count=0 named-plan SaaS from the batch-6 queue
   (same explicit free+paid-plans summary test):
   `tech:sonarcloud`, `tech:spacelift`, `tech:notion`,
   `tech:1password`, `tech:browserstack`, `tech:balena`,
   `tech:particle`, `tech:netbird`, `tech:zitadel`.
3. Still open: count=1 `tech:tiptap` licence/cloud mix,
   `tech:cursor` pricing-URL link fix (batch 6), earlier
   spot-checks (`tech:greptile` Starter vs Free,
   `tech:braintrust` Pro $249, `tech:arize` Pro $50).
4. Process note for the leader: two of three Craft captures
   this batch were invalidated by unrelated concurrent
   navigation in the shared browser session — running Craft
   batches strictly one-at-a-time (or checking capture subject
   URLs before drafting) would avoid burning cap pages.
