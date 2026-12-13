# Context research batch 4 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-4.json`.
No code/knowledge edits, no commit.

## Budget

- Confirmed Context.dev requests: **4 total** — 3 × `web-answers`
  (fast, official pricing page only via `controls.sources`) +
  1 × `web-scrape` (Helicone pricing highlights verification).
  Sequential, one at a time; at the 4-request subagent cap and
  under the 30 req/min account limit.
  - `tech:greptile` answer `6d3fc6c9-8561-4b09-9200-11b4950845f6`
  - `tech:braintrust` answer `2deed0f1-c025-4a94-864c-90e8fe5122fe`
  - `tech:helicone` answer `d7e3ee6b-ac0e-42ca-b4dc-5cff1a0e3c8c`;
    verification scrape `1fe09bc3-985e-45b5-8bac-62d44d14bd54`

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, no `pricing.tiers`,
`links.pricing` present, excluding already drafted/applied
`tech:neon`, `tech:upstash`, `tech:cloudflare-pages`,
`tech:anthropic-api`, `tech:shopify`, `tech:stripe-node`,
`tech:together-ai`, `tech:github-actions`, `tech:openrouter`,
`tech:runpod`, `tech:openai-api` — 149 candidates remain.

Ranked by `generated/indexes/collections.json` member count desc
(batch 2 method): the maximum count in the remaining pool is **1**
(a 37-record tie cohort; no count≥2 records remain). Within that
top cohort, the three freemium subscription SaaS records whose
catalog summaries explicitly indicate named free/paid plans on an
official pricing page were taken: `tech:braintrust`,
`tech:greptile`, `tech:helicone`. Deprioritised in the same cohort:
licence-only records (`tech:ag-grid`, `tech:highcharts`,
`tech:tiptap`), custom-only records (`tech:onlook`,
`tech:paradedb`, `tech:ryvn`, `tech:superglue`), and pure
usage-priced APIs (`tech:amazon-bedrock`, `tech:groq`,
`tech:fireworks`, AWS/GCP services, etc.) — per the batch
instruction to prefer subscription SaaS with named tiers and skip
pure per-token usage pricing (synthesized single tiers get skipped
at apply).

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:helicone` | freemium | high | **apply-ready** | https://www.helicone.ai/pricing | 4 (Hobby $0, Pro $79, Team $799, Enterprise custom/null) | answer + scrape verify |
| `tech:braintrust` | freemium | medium | **apply-ready** | https://www.braintrust.dev/pricing | 3 (Starter $0, Pro $249, Enterprise custom/null) | answer only |
| `tech:greptile` | freemium | medium | **reviewer-may-skip** | https://greptile.com/pricing | 3 (Starter $0, Pro null at $1/prepaid credit, Enterprise custom/null) | answer only |

### Per-target notes

- **`tech:helicone` — apply-ready (high).** Tier names and the
  $79/$799 monthly prices are verified verbatim on the official
  page by the highlights scrape (comparison table Hobby/Pro/Team/
  Enterprise; retention 7 days / 1 month / 3 months / forever).
  Verification correction: the answer gave Hobby `price_usd_month`
  null while describing it as free — corrected to 0. Unconfirmed
  answer claims (SOC-2/HIPAA, dedicated Slack, Enterprise
  MSA/SAML/on-prem, alerts/HQL inclusion) were dropped from tier
  summaries. Paid tiers carry usage-based charges beyond the
  included free quota (page table), noted in the draft.
- **`tech:braintrust` — apply-ready (medium).** Official-page-only
  answer names Starter $0 / Pro $249 / Enterprise custom. No
  scrape was spent, so $249 is unconfirmed, and the answer's
  specific overage unit rates were omitted from summaries as
  unverified (batch 3 `tech:openai-api` precedent). Leader may
  spot-check the $249 figure before applying if high confidence
  is required.
- **`tech:greptile` — reviewer-may-skip (medium).** Official-page
  answer names Starter $0 / Pro (usage-based, $1 prepaid shared
  credits, no seat fees) / Enterprise custom. Skip pending a name
  check: the catalog summary calls the free plan "Free", the
  answer names it "Starter" — budget a verification scrape next
  batch before applying.

## Next targets

1. Verification scrapes (1 request each): `tech:greptile` (Starter
   vs Free naming), `tech:braintrust` (Pro $249) — either would
   upgrade its draft to high if confirmed.
2. Remaining count=1 freemium SaaS cohort not yet drafted:
   `tech:unsloth`, `tech:tiptap` (licence/cloud mix — check for
   named monthly cloud tiers first), `tech:ag-grid` /
   `tech:highcharts` (licence tiers; monthly-price schema may not
   fit perpetual licences), `tech:ellipsis` / `tech:extend`
   (usage_based in catalog — check for named subscription plans
   on the page before drafting).
3. Batch 2/3 carry-overs still open: `tech:github-actions`
   current billing page, `tech:anthropic-api` low-incomplete.
