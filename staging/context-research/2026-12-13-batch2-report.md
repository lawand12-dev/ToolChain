# Context research batch 2 report — 2026-12-13

Drafts only (no apply; leader applies). Files:
`staging/context-research/2026-12-13-docs-drafts-2.json`,
`staging/context-research/2026-12-13-pricing-drafts-2.json`.

## Budget

- Confirmed Context.dev requests returned: **14 of 14 cap** —
  8 × `web-search` (compact, numResults=3, Batch A docs) +
  4 × `web-answers` (fast, official page only via `controls.sources`, Batch B pricing) +
  2 × `web-scrape` (pricing verification: Stripe pricing page,
  GitHub Actions billing page). All sequential, one at a time.
- Leader account budget (30 req/min) respected; no parallel calls.

## Batch A — docs links (ranks 17–24 from batch 1 report)

Rechecked in `generated/catalog.json` before researching: all 8 records
still have `links.documentation` null and `links.official_site` present.
Acceptance: https, official domain/subdomain, canonical != `official_site`
and != `repository`; confidence high only for direct official docs pages.

### Accepted drafts (7)

| record_id | documentation_url_draft | confidence | basis / request |
|---|---|---|---|
| `tech:ardent` | https://docs.tryardent.com/ | high | Result #1, docs subdomain of tryardent.com. Req `7fe5ef22-3414-4ebd-aa5d-e0d6b5ecfc7d`. |
| `tech:assistant-ui` | https://www.assistant-ui.com/docs | high | Result #1, official domain /docs. Req `8418f45c-2fbb-48f1-bef8-09e07d1619ab`. |
| `tech:autosana` | https://docs.autosana.ai/introduction | high | Result #2, docs-subdomain introduction (result #1 `/documentation` reads as marketing homepage — see draft note). Req `2abaf1a9-f080-4f74-8f25-7fccbe328997`. |
| `tech:blacksmith` | https://docs.blacksmith.sh/ | high | Result #2, docs-subdomain root "Blacksmith Docs" (result #1 is a deep CLI subpage). Req `0c136890-8d28-4388-8660-21333aa140a4`. |
| `tech:cactus-compute` | https://docs.cactuscompute.com/v2.0/ | medium | Result #1, versioned docs landing. Medium: a v2.2.2 docs path appears in results — reviewer confirm latest-version root before applying. Req `12d74dfb-38be-4071-98e2-6e9066d35dba`. |
| `tech:cekura` | https://docs.cekura.ai/documentation/introduction | high | Result #3, docs-subdomain introduction (result #1 = homepage dup). Req `2469c8e8-9c16-4f84-b295-c40c62205d52`. |
| `tech:cubic` | https://docs.cubic.dev/ai-review/introduction | high | Result #3, docs introduction (result #1 `/mcp` is an agent endpoint, not a human docs landing). Req `3b8ef5be-f0e9-4ed9-9ea7-d2a32228202a`. |

### Rejected (researched, 1)

- `tech:coval` — Top 3 results are gated login redirects
  (`https://docs.coval.dev/login?redirect=%2Fconcepts%2Fmonitoring%2Foverview.mdx`,
  `https://docs.coval.dev/login?redirect=%2Fconcepts%2Fevaluations%2Foverview`)
  and a sign-in page (`https://app.coval.dev/docs`). No clean public
  documentation URL returned; rejected rather than drafting a login URL.
  Req `4720f2a9-12b6-42c5-a696-6c77107894e5`. Reviewer may accept a gated
  docs link (cf. batch 1 Aqua medium) or retry for a public landing.

Deviation from batch 1 pattern, noted for reviewer: where result #1 was a
deep subpage / homepage dup / agent endpoint, the canonical docs
entry/introduction within the top 3 was drafted instead of result #1
(`tech:autosana`, `tech:blacksmith`, `tech:cekura`, `tech:cubic`).

## Batch B — pricing tiers (4 drafts)

Selection: `generated/catalog.json` records with pricing model
paid/freemium/usage_based/enterprise and no `pricing.tiers`, ranked by
`generated/indexes/collections.json` member count, excluding batch 1
drafts (`tech:neon`, `tech:upstash`, `tech:cloudflare-pages`,
`tech:anthropic-api`). The three count=2 records with an official pricing
link were taken; `tech:trino` (count=2) was excluded — no `links.pricing`,
summary states managed Trino is billed by providers, so no official
pricing page exists to draft from. `tech:shopify` (count=1, paid,
`links.pricing` present) fills the fourth slot.

| record_id | model | confidence | source_url | tiers drafted | request(s) |
|---|---|---|---|---|---|
| `tech:together-ai` | usage_based | medium | https://www.together.ai/pricing | 1 (synthesized "Pay as you go", null; page defines no named tiers — per-model rates) | `e137ac95-4428-4b28-badf-8cf45c218828` |
| `tech:github-actions` | freemium | low-incomplete | https://docs.github.com/en/billing/managing-billing-for-products/about-billing-for-github-actions | 2 (public $0; private null with per-minute overage) | answer `74b6467e-03ae-4a9d-aea6-0d4eb4576a40`; verification scrape `e92cabed-3d7a-4975-85f2-6c46e1da9d27` returned HTTP 404 — do not apply as-is, re-find current billing page |
| `tech:stripe-node` | usage_based | medium | https://stripe.com/pricing | 3 (Pay as you go / Subscription plan / Custom package, all null monthly) | answer `5ae8b8ba-b3bd-437a-bfed-411d7962ae8d`; verification scrape `89a2fcdc-3961-490a-820d-901f125d4a24` |
| `tech:shopify` | paid | high | https://www.shopify.com/pricing | 4 (Basic $39, Grow $105, Advanced $399, Plus $2300 — billed-monthly) | `4c91a7a0-ce67-4988-8fdb-e988bc2e33c0` |

Verification outcome (Stripe): web-answers claimed "0.7% per transaction";
the official-page scrape highlights show **2.9% + $0.30 per successful
transaction for domestic cards**. The 0.7% tier and an add-on line
("Data warehouse or cloud storage sync") were dropped from the draft;
see the draft's review note. Scope flag stands: tiers are Stripe platform
pricing applied to the `tech:stripe-node` SDK record.

Verification outcome (GitHub Actions): scrape of the record's current
`links.pricing` URL returned HTTP 404, so the answer's low confidence
stands uncorrected. Also worth a human look: the catalog's
`links.pricing` for `tech:github-actions` appears stale.

## Next targets

1. Docs, ranks 25–30 from the batch 1 top-30 table (all recheck-verified
   still missing `links.documentation` in `generated/catalog.json` with
   `official_site` present): `tech:current` (https://joincurrent.io),
   `tech:dedalus-labs` (https://www.dedaluslabs.ai), `tech:ellipsis`
   (https://ellipsis.dev), `tech:extend` (https://extend.ai),
   `tech:flashdrive` (https://flashdrive.com), `tech:gitnexus`
   (https://www.akonlabs.com; note repository is github.com/abhigyanpatwari/GitNexus).
   Beyond rank 30 the batch 1 ranking file ends — recompute the ranking
   for the next batch.
2. Docs retry/decision: `tech:coval` (gated docs behind
   docs.coval.dev login — accept gated or find public landing);
   `tech:cactus-compute` latest-version docs root (v2.2.2 path seen).
3. Pricing re-research before apply: `tech:github-actions` (current
   official billing page; included minutes by GitHub plan);
   `tech:together-ai` rate table scrape if unit tiers are wanted;
   batch 1 carry-over `tech:anthropic-api` (low-incomplete).
4. Pricing next candidates (count=1, no tiers, `links.pricing` present in
   catalog, not yet drafted): e.g. `tech:openrouter`
   (https://openrouter.ai/pricing), `tech:runpod`
   (https://www.runpod.io/pricing), `tech:openai-api`
   (https://openai.com/api/pricing — expect per-token tiers like the
   anthropic-api problem; scrape highlights may work better than answers).
   `tech:trino` remains blocked on having no official pricing page.
