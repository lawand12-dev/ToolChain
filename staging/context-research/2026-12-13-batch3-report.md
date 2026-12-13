# Context research batch 3 report — 2026-12-13

Drafts only (leader applies selectively). Files:
`staging/context-research/2026-12-13-docs-drafts-3.json`,
`staging/context-research/2026-12-13-pricing-drafts-3.json`.

## Budget

- Confirmed Context.dev requests: **10 total** — 6 × `web-search`
  (compact, numResults=3, official domain restricted; docs) +
  3 × `web-answers` (fast, official pricing page only via
  `controls.sources`; pricing) + 1 × `web-scrape` (OpenRouter pricing
  highlights verification). All sequential, one at a time; under the
  14-request batch cap and the 30 req/min account limit.

## Docs (ranks 25–30 from batch 1 report)

Rechecked in `generated/catalog.json` first: all 6 still have
`links.documentation` null and `links.official_site` present.

### Accepted (3, all high)

| record_id | documentation_url_draft | basis |
|---|---|---|
| `tech:dedalus-labs` | https://docs.dedaluslabs.ai/ | Result #1, docs subdomain. Req `f7cba2fe-ec58-4ef0-ba97-eb0d2f3098f2`. |
| `tech:ellipsis` | https://www.ellipsis.dev/docs | Result #1, official-domain `/docs`. Req `c699fe9e-66f1-4c07-866d-3888f61a7e88`. |
| `tech:extend` | https://docs.extend.ai/ | Result #2, docs root (result #1 is the `.md` rendering). Req `2a8eaeef-52b4-43ad-8375-b64d1a97e54a`. |

### Rejected (3)

- `tech:current` — only result is the homepage (== official_site).
- `tech:flashdrive` — homepage / roadmap / pricing only, no docs page.
- `tech:gitnexus` — homepage / product page / app subdomain only; no
  documentation site on akonlabs.com results.

## Pricing (3 drafts)

| record_id | confidence | verdict |
|---|---|---|
| `tech:openrouter` | high | 4 named tiers verified on official page by scrape (Standard 5.5%, Business 8% platform fees; paid tiers usage-priced, Free $0). Apply. Req `00221c0c-…`, verify `dbeab7e3-…`. |
| `tech:runpod` | medium | Product lines, not plans — reviewer may skip (together-ai precedent). Req `c9b068aa-…`. |
| `tech:openai-api` | medium | Single synthesized pay-as-you-go tier; example per-model rates dropped as unverified. Reviewer may skip (anthropic-api precedent). Req `a9b72d74-…`. |

## Next targets

1. Docs ranking beyond the batch-1 top-30 table is exhausted — recompute
   the missing-documentation ranking from `generated/catalog.json`
   (popularity via collections/playbooks/evals) for batch 4.
2. `tech:cactus-compute` latest-version docs root (v2.2.2 path seen in
   batch 2) still open; `tech:coval` gated-docs decision still open.
3. Pricing: `tech:github-actions` current billing page re-research
   (batch 2 scrape 404'd) and batch-1 carry-over `tech:anthropic-api`
   remain open; next clean candidates are count-ranked records with
   `links.pricing` present, named plans, and no tiers yet.
