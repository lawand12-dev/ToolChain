# Context research batch 5 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-5.json`.
No code/knowledge edits, no commit.

## Budget

- Confirmed Context.dev requests: **4 total** — 3 × `web-answers`
  (fast, official pricing page only via `controls.sources`) +
  1 × `web-scrape` (Stoplight pricing highlights verification;
  Stoplight was the shakiest candidate — its answer returned
  zero tiers). Sequential, one at a time; at the 4-request
  subagent cap.
  - `tech:arize` answer `e092880e-65bd-4f7d-a654-dfe6652d1a09`
  - `tech:stoplight` answer `f4c670ac-b52b-4de4-9304-06aae2bad5c4`
    (empty tiers); verification scrape
    `9aa8534b-d5b8-42eb-9c9d-33f704b88cb9`
  - `tech:freestyle` answer `b78a1626-9231-4f7c-8e06-6c6d9506ef5d`

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted in batches 1–4 (`tech:neon`, `tech:upstash`,
`tech:cloudflare-pages`, `tech:anthropic-api`, `tech:shopify`,
`tech:stripe-node`, `tech:together-ai`, `tech:github-actions`,
`tech:openrouter`, `tech:runpod`, `tech:openai-api`,
`tech:helicone`, `tech:braintrust`, `tech:greptile`) —
**146 candidates remain**.

Ranked by `generated/indexes/collections.json` member count desc
(batch 2/4 method): the maximum count in the remaining pool is
**1** (a 34-record tie cohort; no count≥2 records remain).
Within that count=1 cohort **no record qualifies** under the
batch rule (catalog summary indicating NAMED plans on a
subscription SaaS; skip pure per-token usage APIs, licence-only
records, and custom-only records): the named-plan records there
are licence-only (`tech:ag-grid`, `tech:highcharts`) or
custom/sales-gated with no public prices (`tech:ryvn`,
`tech:onlook`, `tech:paradedb`, `tech:superglue`), and the rest
are pure usage-priced APIs/services. Selection therefore fell
through to the count=0 cohort, where the three freemium
subscription SaaS records whose catalog pricing summaries
explicitly name tiers were taken: `tech:arize` ("free and paid
Pro/Enterprise tiers"), `tech:stoplight` ("Pro and Enterprise
plans named on official pages"), `tech:freestyle` ("Free, Hobby
and Pro VM plans", Freestyle Metal $20k/year). Next in that
cohort, `tech:passbolt` (paid Pro/Enterprise, but a
Community-edition self-host licence boundary) was
deprioritised; `tech:cursor` / `tech:appwrite` were also passed
over because their catalog summaries do not name tiers.

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:arize` | freemium | medium | **apply-ready** | https://arize.com/pricing | 3 (AX Free $0, AX Pro $50, AX Enterprise custom/null) | answer only |
| `tech:freestyle` | freemium | medium | **reviewer-may-skip** | https://freestyle.sh/pricing | 4 (Free $0, Hobby $50, Pro $500, Enterprise custom/null) | answer only |
| `tech:stoplight` | freemium | medium | **reviewer-may-skip** | https://stoplight.io/pricing | 6 (Free $0, Basic $44?, Startup $147?, Pro $362?, Team null, Enterprise null) | answer (empty) + scrape verify |

### Per-target notes

- **`tech:arize` — apply-ready (medium).** Official-page-only
  answer names AX Free $0 / AX Pro $50mo / AX Enterprise
  custom, with per-tier limits (signals, trace spans, ingestion,
  retention). No scrape was spent, so the $50 figure is
  unconfirmed; the catalog corroborates only that Pro/Enterprise
  tiers exist. Leader may spot-check $50 before applying if
  high confidence is required. Enterprise carries null (custom
  via sales/demo); the answer lists no usage overage.
- **`tech:freestyle` — reviewer-may-skip (medium).** Skip
  pending a Metal/Enterprise name check: the catalog (per
  official page) lists "Freestyle Metal $20k/year", but the
  answer names the fourth tier Enterprise (custom) and never
  mentions Metal — resolve rename vs separate offering before
  applying the fourth tier. Free/Hobby/Pro are corroborated by
  the catalog (names, Free 10 concurrent VMs, 50 GB Free /
  500 GB paid transfer, overages billed), so those three tiers
  are the strongest part of the draft; Hobby $50 / Pro $500
  rest on the answer only. The $20k/year Metal figure was
  **not** converted to a monthly price.
- **`tech:stoplight` — reviewer-may-skip (medium).** The
  answer returned zero tiers, so the draft rests on the one
  verification scrape. The scrape verifies on the official
  page: plan names Free/Basic/Startup/Pro/Team/Enterprise in
  the Feature Breakdown table, three `/month` prices ($44,
  $147, $362), and FAQ text billing monthly by number of
  Stoplight users (likely per-user pricing). It does **not**
  bind prices to tier names — the Basic $44 / Startup $147 /
  Pro $362 mapping follows page order and is unverified;
  Team/Enterprise prices were not captured (null, not
  invented) and no per-tier feature summaries were drafted.
  Budget a full-page scrape next batch to confirm the
  mapping, the Team price, and the per-user basis before
  applying. Confidence stays medium despite the scrape
  because the name↔price mapping is the load-bearing claim.

## Next targets

1. Verification scrapes (1 request each): `tech:stoplight`
   (name↔price mapping, Team price, per-user basis),
   `tech:freestyle` (Metal $20k/year vs Enterprise custom),
   `tech:arize` (Pro $50 spot-check) — any would upgrade its
   draft to high if confirmed.
2. Remaining count=0 named-plan SaaS not yet drafted:
   `tech:passbolt` (Pro/Enterprise; resolve Community
   self-host boundary first), `tech:cursor` (named tiers on
   page but unnamed in catalog summary; metered usage —
   check before drafting), `tech:appwrite` (free/paid Cloud
   tiers unnamed in catalog).
3. Still open from earlier batches: `tech:greptile` Starter
   vs Free naming, `tech:braintrust` Pro $249,
   `tech:github-actions` current billing page,
   `tech:anthropic-api` low-incomplete; count=1 licence
   records (`tech:ag-grid`, `tech:highcharts`, `tech:tiptap`)
   still need a schema-fit decision for perpetual licences.
