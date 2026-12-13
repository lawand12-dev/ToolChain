# Context research batch 10 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-10.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **3 pages attempted**
  (one sequential script per target: open → capture → verify
  title/URL; capture output to `/tmp/opencode/craft-batch10-<slug>`;
  browser toolset already enabled, no `enable_toolset` call needed):
  - `tech:netbird` open `ev_8a7928bb5dc222ce98b064b6833879db5e510ced7efabd6b3bfbf5be8aadb930`
    (showed "Pricing - NetBird" at netbird.io/pricing), capture
    `ev_7a7e92ace93be3d6d2595daf5def6a44b77164dc352cf73566875c3539d6ed91`
    — **invalid for NetBird**: the capture served
    `https://pyav.basswood.io/docs/stable/` (PyAV Documentation)
    content
  - `tech:zitadel` open `ev_86bd61651a8a0ac4813693794f0961f771a5b98c32d4fea1a7d8feaae93eaca4`
    (showed "ZITADEL - Identity Infrastructure, Simplified" at
    zitadel.com/pricing), capture `ev_25399bcf3aac0ce67650c51eb6e84f155061c9a83a4d28a325c079201b0e8ff0`
    — **valid** (ZITADEL tier cards read from rendered HTML;
    title/URL unchanged between open and capture)
  - `tech:growthbook` open `ev_a5c9fb0d5645b6c478be8bd237d3483cd9cdd4f03b6f599be20fd3a628ea1f54`
    (showed "Predictable Pricing – Free Tiers, Enterprise Plans |
    GrowthBook" at growthbook.io/pricing), capture
    `ev_d8d30ca60bdc5bc321753b781cb79c8c8262cbd7ff9ce07c909252010f6a6d79`
    — **invalid for GrowthBook**: the capture served
    `https://blinker.readthedocs.io/en/stable/` (Blinker
    Documentation) content
  - `curl -L` pre-checks on the queue URLs: netbird.io/pricing,
    zitadel.com/pricing and growthbook.io/pricing all return 200
    with no redirect. The two contaminated captures are therefore
    not server redirects; with correct titles at open, unrelated
    products at capture, and calls made back-to-back in single
    sequential scripts, they match the batch-7/8/9 pattern of
    concurrent navigation in a shared Craft browser session
    between open and capture. Cause not proven; both contaminated
    captures were discarded and nothing from them was drafted.
    The browser was left open (not closed) so as not to disrupt
    concurrent session work; no forms submitted, no logins.
- Confirmed Context.dev requests: **4 successful of 4 allowed
  (at cap)**, sequential, spent only where the Craft capture was
  invalid:
  - `tech:netbird` answer `4f542257-c89f-46b0-9026-186ff4743418`
    (fast, official pricing page only via `controls.sources`;
    returned Free $0/user/month up to 5 users / 100 machines and
    named Team/Business/Enterprise with null prices)
  - `tech:netbird` verification scrape highlights
    `4d109778-50e2-44b0-af5e-7ec4923b115b` (EUR-locale page:
    Free €0/user/month, Team €6/user/month section-attributed,
    additional machine €0.50/month; a €12/user/month calculator
    fragment not cleanly attributed to Business; Enterprise no
    fixed price in highlights)
  - `tech:growthbook` answer `1b2c43e3-7972-419d-9721-833ff8435c9f`
    (fast, official page only; returned Starter $0 free up to
    three users, Professional $40/seat/month, Enterprise custom,
    and a free self-hosted option)
  - `tech:growthbook` verification scrape highlights
    `d4d78e20-0514-427e-81ee-441659d43227` (corroborates Starter
    free for up to three users with unlimited feature flags and
    experiments on cloud, the free self-hosted plan has unlimited
    users, and the seat-based model; contains no $40 paid-tier
    price fragment, and its FAQ headings call the paid tier
    "Pro")
  - No Context requests were spent on `tech:zitadel` (valid
    Craft capture).
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed
  (the PyAV and Blinker pages served by the invalid captures were
  read only far enough to establish they were not the target
  products, then discarded).

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–9 (`tech:neon`,
`tech:upstash`, `tech:cloudflare-pages`, `tech:anthropic-api`,
`tech:shopify`, `tech:stripe-node`, `tech:together-ai`,
`tech:github-actions`, `tech:openrouter`, `tech:runpod`,
`tech:openai-api`, `tech:helicone`, `tech:braintrust`,
`tech:greptile`, `tech:arize`, `tech:freestyle`,
`tech:stoplight`, `tech:passbolt`, `tech:appwrite`,
`tech:ngrok`, `tech:cursor`, `tech:descope`, `tech:logto`,
`tech:fusionauth`, `tech:sonarcloud`, `tech:spacelift`,
`tech:notion`, `tech:particle`, `tech:balena`,
`tech:browserstack`) — **130 candidates remain** (batch 9's 133
minus the three batch-9 records now carrying tiers).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is **1** (the same
34-record tie cohort; no count≥2 records remain; 96 records at
count=0). Per the batch-5/6/7/8/9 determination, no record in
that cohort qualifies under the batch rule (catalog summary
indicating NAMED plans on a subscription SaaS; skip pure
per-token usage APIs, licence-only records, and custom-only
records): the named-plan records there are licence-only
(`tech:ag-grid`, `tech:highcharts`) or custom/sales-gated with
no public prices (`tech:ryvn`, `tech:onlook`, `tech:paradedb`,
`tech:superglue`), and the rest are pure usage-priced
APIs/services. `tech:tiptap` (count=1, named monthly cloud
tiers) remains the batch-6/7/8/9 open check — its licence/cloud
mix is unresolved, so it was not selected this batch. Selection
therefore fell through to the count=0 cohort (96 records),
following the batch-8/9 next-targets queue: `tech:netbird` and
`tech:zitadel` were the two remaining queue records, and the
third draft is the next named-plan SaaS in that cohort,
`tech:growthbook` (catalog pricing summary: MIT-licensed
open-core project free to self-host; GrowthBook Cloud tiers are
separate commercial offerings with their own pricing).

`tech:weights-and-biases` was considered for the third slot and
**skipped as a different-product redirect**: `curl -L` shows
`wandb.ai/pricing` 301-redirects via `/site/pricing` to
`https://www.coreweave.com/forge-pricing` (CoreWeave Forge
pricing after the CoreWeave acquisition), i.e. the catalog
pricing URL no longer prices the Weights & Biases product this
record describes — the batch-6 `tech:cursor` pattern. The
record needs a leader decision (new source or removal of the
pricing link); no W&B draft was made. `tech:1password` remains
in the count=0 pool but was not re-attempted: batch 9 already
determined the generic pricing page prices Password Manager,
not the Secrets Automation product in the record, so it needs a
Secrets Automation-specific pricing source first.

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:zitadel` | freemium | high | **apply-ready** | https://zitadel.com/pricing | 3 (Free $0/month, Pro $100/month from 25k DAU included, Enterprise custom/null) | Craft capture |
| `tech:netbird` | freemium | medium | **conditional — Free only** | https://netbird.io/pricing | 4 (Free $0/user/month; Team/Business/Enterprise null with €6 / €12-fragment EUR figures in summaries, not converted) | Craft invalid → answer + scrape verify |
| `tech:growthbook` | freemium | medium | **conditional — hold Professional** | https://www.growthbook.io/pricing | 3 (Starter $0 up to 3 users, Professional $40/seat answer-only flagged, Enterprise custom/null) | Craft invalid → answer + scrape verify |

### Per-target notes

- **`tech:zitadel` — apply-ready (high).** The Craft capture
  renders the tier cards directly: Free "US$ 0 /Month" (try all
  features; unlimited users/organizations, 100 Daily Active
  Users, all security features, data residency EU/US/Switzerland/
  Australia, 3 identity providers, custom workflows); Pro
  "US$ 100 /Month" (everything in Free, starts with 25,000 Daily
  Active Users/month included, 3 identity providers included,
  custom domain, 99.5% uptime, professional support during
  business hours); Enterprise "Custom" (cloud or own
  infrastructure, unlimited Daily Active Users, custom support
  SLA, technical account manager, volume discounts, commercial
  license, custom contract/MSA, contact sales). The Pro card's
  optional Support & Availability SLA add-on (+$999/month,
  99.95% uptime, 24/7 support) was deliberately not drafted as
  a tier. No annual/monthly price variants are shown (flat
  monthly card prices only). The record's AGPL-3.0 self-hosted
  core is not separately priced on this page; the drafted tiers
  are the vendor's published plan cards.
- **`tech:netbird` — conditional (medium), Free only.** Craft
  capture invalid (PyAV content; see Budget) — nothing from it
  was drafted. Answer + highlights scrape on the official page:
  Free $0/user/month (up to 5 users, 100 machines; scrape shows
  €0 in the EUR locale, metadata says no credit card required),
  Team unlimited users with 100 machines + 10 per user (SSO/MFA,
  SCIM, audit logging, ticketing support; additional machine
  €0.50/month), Business = everything in Team plus device
  approvals, MDM/EDR device controls, device posture checks and
  traffic-events logging/streaming, Enterprise unlimited
  users/machines. The scrape renders EUR: Team's €6/user/month
  is section-attributed, but the €12/user/month fragment comes
  from calculator text and is not cleanly attributed to
  Business, and neither extraction produced a USD paid-tier
  price. Per the batch-8 Notion never-convert-EUR precedent,
  Team/Business/Enterprise are drafted null with the EUR
  figures/limits in their summaries — the €6/€12 figures are
  deliberately **not** in `price_usd_month`. Recommendation:
  apply Free $0 only, or hold the paid tiers until a Craft
  capture in an uncontended session reads the USD-locale card
  prices (which would also upgrade the record to high; spot-check
  whether USD shows $6/$12 before pinning).
- **`tech:growthbook` — conditional (medium), hold / spot-check
  Professional.** Craft capture invalid (Blinker content; see
  Budget) — nothing from it was drafted. Answer + highlights
  scrape corroborate the free tier and the model: Starter is
  free for up to three users with unlimited feature flags and
  experiments on GrowthBook cloud (FAQ verbatim in highlights),
  pricing is seat-based (pay for people who run experiments,
  not end users), and the free self-hosted plan has unlimited
  users. Two cautions drive the hold verdict on the paid tier:
  (1) Professional $40/seat/month rests on the web-answer alone
  — the scrape contains no $40 price fragment; (2) the tier
  name is uncertain, since the page's FAQ headings say "What's
  included in the Pro plan?" (Pro vs Professional). Enterprise
  is custom/contact-sales in the answer with enterprise
  support/SLA FAQ headings but no fixed price in either
  extraction. The free self-hosted option was not drafted as a
  Cloud tier (batch-8 SonarCloud OSS precedent; the page has a
  separate "Compare Self-Hosted Plans" section). Recommendation:
  apply Starter $0 + Enterprise null only, or hold Professional
  until a spot-check of the live Pro/Professional card confirms
  name and seat price; a Craft re-capture in an uncontended
  session would upgrade the record to high.

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. On evidence strength alone:
`tech:zitadel` rests on a Craft-rendered capture (named tiers
+ prices read from the rendered official page) and is the
tier1-capable pricing evidence in this file if the leader wants
that lane; `tech:netbird` and `tech:growthbook` are Context
answer+scrape only (their Craft captures were invalid) and
should not be treated as tier1 evidence. Leader-side
currently-elite skipping still applies to all three records.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify the capture subject URL matches before drafting):
   `tech:netbird` (USD-locale Team/Business card prices;
   upgrade medium → high), `tech:growthbook` (Pro/Professional
   card name + $40/seat confirmation), `tech:browserstack`
   (Automate-tab tier prices), `tech:balena` (bundle card
   prices in both toggle states), `tech:spacelift` (batch-8
   upgrade; read Business/Enterprise card prices),
   `tech:logto` (confirm "Proper" name), `tech:fusionauth`
   (MAU-calculator prices), `tech:ngrok` (batch-6 medium →
   high), `tech:passbolt` Cloud-managed route (batch-6 note).
2. Remaining count=0 named-plan SaaS (same explicit
   free+paid-plans / separate-commercial-cloud-tiers summary
   test): `tech:buf`, `tech:hasura`, `tech:highlight`,
   `tech:hyperdx`, `tech:openobserve`, `tech:signoz`,
   `tech:typesense`, `tech:uptrace`. `tech:weights-and-biases`
   needs a leader decision first: its catalog pricing URL now
   redirects to CoreWeave Forge pricing (different product —
   see Selection), so it should not be queued until its source
   is fixed or replaced. `tech:1password` still needs a Secrets
   Automation-specific pricing source (batch 9).
3. Still open: count=1 `tech:tiptap` licence/cloud mix,
   `tech:cursor` pricing-URL link fix (batch 6), earlier
   spot-checks (`tech:greptile` Starter vs Free,
   `tech:braintrust` Pro $249, `tech:arize` Pro $50,
   `tech:notion` Enterprise embedded-price discrepancy,
   batch 8), `tech:browserstack` App Automate $1,099
   corroboration, `tech:balena` bundle fragments
   ($159/$188/$1,720) attribution, `tech:netbird` USD Team/
   Business prices, `tech:growthbook` Pro name + $40 price.
4. Process note for the leader: with open+capture back-to-back
   in single sequential scripts, two of three Craft captures
   this batch were still invalidated by concurrent navigation
   in the shared browser session (NetBird open → PyAV capture;
   GrowthBook open → Blinker capture). Verifying capture
   title/URL against the target before drafting caught all
   cases correctly (1 accepted and drafted, 2 discarded);
   running Craft batches strictly one-at-a-time remains the fix.
