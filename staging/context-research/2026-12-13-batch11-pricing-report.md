# Context research batch 11 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-11.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **3 pages attempted**
  (one sequential script per target: open → capture → verify
  title/URL; capture output to `/tmp/opencode/craft-batch11-<slug>`;
  browser toolset already enabled, no `enable_toolset` call needed):
  - `tech:buf` open `ev_84ee0cacde558a3b41e7483e1d22d27754f88802b8af5a5e1b3196b15480bf17`
    + capture `ev_6256d361ea4dd1359377649f711cc934aeca51e0dc15019f31d18cfa00e1c5c0`
    — **valid** ("Pricing · Buf" at buf.build/pricing, tier cards
    read from rendered HTML)
  - `tech:hasura` open `ev_3a977170f6e3932256463670bd8be8504b7f163fd61d31f96670c410689f6a1b`
    (showed "Pricing that scales with your needs - Hasura" at
    hasura.io/pricing), capture `ev_76dc91f2365175812161ac851a3b9902d21e3cd5f3389e5fd3a10cbebe09177d`
    — **invalid for Hasura**: the capture served
    `https://cachetools.readthedocs.io/en/stable/` (cachetools
    documentation) content
  - `tech:hyperdx` open `ev_44733bf0d91f946f61fa8021aa298b2b5b4ad134280b4ea80c0455bdd1868ddb`
    + capture `ev_352322c04db88281364007c39f0fcb668dd11db24c72c12abdc17e8ef564ac0f`
    — **valid** ("Pricing - HyperDX" at www.hyperdx.io/pricing;
    tier cards read from rendered HTML, confirmed against the
    captured screenshot)
  - `curl -L` pre-checks on the queue URLs: buf.build/pricing,
    hasura.io/pricing and hyperdx.io/pricing all return 200 with
    no redirect. The contaminated hasura capture is therefore not
    a server redirect; with a correct title at open, an unrelated
    product at capture, and calls made back-to-back in a single
    sequential script, it matches the batch-7/8/9/10 pattern of
    concurrent navigation in a shared Craft browser session
    between open and capture. Cause not proven; the contaminated
    capture was discarded and nothing from it was drafted.
    The browser was left open (not closed) so as not to disrupt
    concurrent session work; no forms submitted, no logins.
- Confirmed Context.dev requests: **3 successful of 4 allowed
  (under cap)**, sequential, spent only where the Craft capture was
  invalid:
  - `tech:hasura` answer `16c6eb3e-cc32-4291-bca4-5b356c9bc1f2`
    (fast, official pricing page only via `controls.sources`;
    returned DDN Base $5/active model/month and DDN Advanced
    $30/active model/month, plus Hasura Cloud
    Free/Professional/Enterprise names with null prices/summaries)
  - `tech:hasura` verification scrape highlights
    `95411c9f-a425-4b1e-99c9-ad7380c8fd98` (corroborates $5 Base /
    $30 Advanced, the >1,000 accesses/month active-model footnote,
    30-day traces, and a Private DDN contact-sales comparison; no
    Cloud-tier fragments)
  - `tech:hasura` second verification scrape highlights
    `de586bb3-bbd8-41d8-8eb4-9202cf1da831` (Cloud-focused query;
    again only DDN Base/Advanced fragments, no Cloud
    Free/Professional/Enterprise names or prices)
  - No Context requests were spent on `tech:buf` or
    `tech:hyperdx` (valid Craft captures).
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed
  (the cachetools page served by the invalid capture was read
  only far enough to establish it was not the target product,
  then discarded).

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–10 (`tech:neon`,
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
`tech:growthbook`) — **127 candidates remain** (batch 10's 130
minus the three batch-10 records now carrying tiers).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is **1** (the same
34-record tie cohort; no count≥2 records remain; 93 records at
count=0). Per the batch-5/6/7/8/9/10 determination, no record in
that cohort qualifies under the batch rule (catalog summary
indicating NAMED plans on a subscription SaaS; skip pure
per-token usage APIs, licence-only records, and custom-only
records): the named-plan records there are licence-only
(`tech:ag-grid`, `tech:highcharts`) or custom/sales-gated with
no public prices (`tech:ryvn`, `tech:onlook`, `tech:paradedb`,
`tech:superglue`), and the rest are pure usage-priced
APIs/services. `tech:tiptap` (count=1, named monthly cloud
tiers) was encountered in that cohort and remains the
batch-6/7/8/9/10 open check — its licence/cloud multi-product
mix is unresolved, so it was not selected this batch. Selection
therefore fell through to the count=0 cohort (93 records),
following the batch-10 next-targets queue: `tech:buf` and
`tech:hasura` are the first two queue records, and the third
draft is the next named-plan SaaS in that cohort,
`tech:hyperdx` (catalog pricing summary: MIT-licensed open-core
self-hosting is free; HyperDX Cloud paid plans exist).

`tech:highlight` was considered for the third slot and
**skipped as a different-product redirect**: `curl -L` shows
`highlight.io/pricing` returns 200 at
`https://launchdarkly.com/` — the catalog pricing URL now lands
on a different product's root page, not Highlight pricing — the
batch-6 `tech:cursor` / batch-10 `tech:weights-and-biases`
pattern. The record needs a leader decision (new source or
removal of the pricing link); no Highlight draft was made.
`tech:weights-and-biases` was not re-attempted (batch 10:
redirects to CoreWeave Forge pricing). `tech:1password` remains
in the count=0 pool but was not re-attempted: batch 9 already
determined the generic pricing page prices Password Manager,
not the Secrets Automation product in the record, so it needs a
Secrets Automation-specific pricing source first.

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:buf` | freemium | high | **apply-ready** | https://buf.build/pricing | 4 (Community $0/Free, Teams $0.50/type/month, Pro $5/type/month* $3,000/month minimum spend, Enterprise custom/null) | Craft capture |
| `tech:hasura` | freemium | medium | **conditional — DDN tiers only** | https://hasura.io/pricing | 3 (DDN Base $5/active model/month, DDN Advanced $30/active model/month, Private DDN null/contact-sales flagged) | Craft invalid → answer + 2× scrape verify |
| `tech:hyperdx` | freemium | high | **apply-ready** | https://www.hyperdx.io/pricing | 3 (Free $0/mo up to 3 GB/mo, Starter $20/mo flat incl. 50 GB/mo, Enterprise custom/null) | Craft capture |

### Per-target notes

- **`tech:buf` — apply-ready (high).** The Craft capture renders
  the tier cards directly: Community "Free" (1 private repo,
  unlimited public repos, Community Slack support; FAQ caps the
  private repo at 100 types); Teams "$0.50 per type / month"
  (everything in Community plus unlimited private repositories,
  email support within 48 business hours, 30-day trial); Pro
  "$5 per type / month*" with "*Minimum spend of $3000/month"
  (private BSR instance, unlimited organizations, hosted custom
  plugins, SAML/OIDC SSO, dedicated subdomain, SCIM, audit
  logging); Enterprise "Custom" (full data isolation/dedicated
  resources, self-hosted/on-prem options, dedicated
  Slack/Customer Engineer, custom contract/retention terms).
  Billing unit is types (messages/enums/RPCs, averaged over the
  billing cycle); the per-type monthly rates are drafted in
  `price_usd_month` following the batch-6 Passbolt per-user
  precedent, with Pro's $3,000/month minimum stated in its
  summary rather than drafted as a flat price. No annual option
  exists for Teams/Pro (FAQ: annual only on Enterprise). The
  Apache-2.0 Buf CLI itself is not separately priced on this
  page; the drafted tiers are the Buf Schema Registry cloud
  plans.
- **`tech:hasura` — conditional (medium), DDN only.** Craft
  capture invalid (cachetools content; see Budget) — nothing
  from it was drafted. Answer + highlights scrapes on the
  official page corroborate the DDN model: DDN Base
  $5/active model/month (dedicated VPC, choice of cloud/regions
  for data residency), DDN Advanced $30/active model/month
  (Base plus unlimited API requests/month, 30-day traces),
  optional third-party/code-connector hosting at
  $0.075/vCPU-hour and $0.0075/GiB-hour, with an active model
  defined as any model/command accessed more than 1,000
  times/month, and a Private DDN comparison headed "DDN Base /
  DDN Advanced — Contact sales". Caution driving the
  conditional verdict: the web-answer also named Hasura Cloud
  Free/Professional/Enterprise tiers, but with null prices and
  null summaries, and neither highlights scrape (including a
  dedicated Cloud-focused second query) contains any such tier
  name, price, or detail — so those answer-only Cloud tiers
  were deliberately **not** drafted. Private DDN is drafted
  null and flagged "verify tier status" in its summary, since
  the highlights show it as a contact-sales deployment variant
  of Base/Advanced rather than a cleanly priced plan card.
  Recommendation: apply DDN Base/Advanced per-active-model
  rates (and Private DDN null only if accepted as a tier), or
  hold the record until a Craft re-capture in an uncontended
  session reads the full page — which would also upgrade it to
  high and settle whether Hasura Cloud tiers still exist on it.
- **`tech:hyperdx` — apply-ready (high).** The Craft capture
  renders the tier cards directly (confirmed against the
  captured screenshot): Free "$0/mo" (includes a 14-day Starter
  trial; up to 3 GB/mo, 3-day retention, up to 1 user, no credit
  card required); Starter "$20/mo" flat rate (includes 50 GB/mo,
  30-day retention, unlimited users; $0.40 per additional GB and
  $0.40 per 100 metric DPM; 14-day trial with no payment
  information taken); Enterprise "Custom Pricing" (custom
  contracts/retention, SAML SSO, volume discounts, contact
  sales). The page header and FAQ confirm billing is on ingested
  data volume only (no per-seat/per-host fees, no limits on
  alerts/dashboards/users), so Starter is drafted at its
  $20/mo flat included-volume price with overage rates in its
  summary. The MIT-licensed self-hostable core is not
  separately priced on this page; the drafted tiers are the
  HyperDX Cloud plan cards.

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. On evidence strength alone:
`tech:buf` and `tech:hyperdx` rest on Craft-rendered captures
(named tiers + prices read from the rendered official pages)
and are the tier1-capable pricing evidence in this file if the
leader wants that lane; `tech:hasura` is Context answer+scrape
only (its Craft capture was invalid) and should not be treated
as tier1 evidence. Leader-side currently-elite skipping still
applies to all three records.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify the capture subject URL matches before drafting):
   `tech:hasura` (settle whether Hasura Cloud tiers exist on
   the page and confirm Private DDN tier status; upgrade
   medium → high), `tech:netbird` (USD-locale Team/Business
   card prices; upgrade medium → high), `tech:growthbook`
   (Pro/Professional card name + $40/seat confirmation),
   `tech:browserstack` (Automate-tab tier prices), `tech:balena`
   (bundle card prices in both toggle states), `tech:spacelift`
   (batch-8 upgrade; read Business/Enterprise card prices),
   `tech:logto` (confirm "Proper" name), `tech:fusionauth`
   (MAU-calculator prices), `tech:ngrok` (batch-6 medium →
   high), `tech:passbolt` Cloud-managed route (batch-6 note).
2. Remaining count=0 named-plan SaaS (same explicit
   free+paid-plans / separate-commercial-cloud-tiers summary
   test): `tech:openobserve`, `tech:signoz`, `tech:typesense`,
   `tech:uptrace`. `tech:highlight` needs a leader decision
   first: its catalog pricing URL now redirects to
   launchdarkly.com (different product — see Selection), so it
   should not be queued until its source is fixed or replaced.
   `tech:weights-and-biases` likewise needs a leader decision
   (CoreWeave Forge redirect, batch 10). `tech:1password`
   still needs a Secrets Automation-specific pricing source
   (batch 9).
3. Still open: count=1 `tech:tiptap` licence/cloud mix
   (unresolved multi-product, encountered again this batch),
   `tech:cursor` pricing-URL link fix (batch 6), earlier
   spot-checks (`tech:greptile` Starter vs Free,
   `tech:braintrust` Pro $249, `tech:arize` Pro $50,
   `tech:notion` Enterprise embedded-price discrepancy,
   batch 8), `tech:browserstack` App Automate $1,099
   corroboration, `tech:balena` bundle fragments
   ($159/$188/$1,720) attribution, `tech:netbird` USD Team/
   Business prices, `tech:growthbook` Pro name + $40 price.
4. Process note for the leader: with open+capture back-to-back
   in single sequential scripts, one of three Craft captures
   this batch was still invalidated by concurrent navigation
   in the shared browser session (Hasura open → cachetools
   capture). Verifying capture title/URL against the target
   before drafting caught it correctly (2 accepted and drafted,
   1 discarded); running Craft batches strictly one-at-a-time
   remains the fix.
