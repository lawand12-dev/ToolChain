# Context research batch 5 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-5.json`.

## Budget

- Confirmed Context.dev requests: **10 total** (at the hard cap) —
  8 × `web-search` (compact, numResults=3, official domain restricted;
  docs), one per target, plus 2 × `web-scrape` spent only on ambiguity
  between candidate docs URLs: the llama.cpp `/docs` directory (parent
  of three deep docs files in the top 3) and `getartcraft.com/tutorials`
  (vs the `/apps/craft-anything` product page). All sequential, one at a
  time; under the 30 req/min account limit.

## Docs (8 targets)

Rechecked in `generated/catalog.json` first: all 8 still miss
`links.documentation` (`null` for 7; the `mcp:storytold-craft-anything`
record has no `documentation` key at all) — none skipped as already
filled. Acceptance: https on the official domain/subdomain (or a
distinct github.com docs path for no-`official_site` records), canonical
!= `official_site` and != `repository`; confidence high only for a
direct official docs landing/introduction; GitHub repo-root READMEs
duplicate the repository canonical and were rejected.

### Accepted (2: 1 high, 1 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `resource:owasp-asvs` | https://asvs.owasp.org/ | high — result #1, owasp.org subdomain overview page ("Overview \| OWASP Application Security Verification Standard"). Result #2 is the project identity-card page; result #3 duplicates `official_site`. Req `988c485f-b00c-4ec1-9d0d-ad407d4f8a05`. |
| `tech:llama-cpp` | https://github.com/ggml-org/llama.cpp/tree/master/docs | medium — search (github.com restricted, owner/repo in query) returned three deep docs files (`docs/models.md`, `docs/speculative.md`, `docs/backend/OPENVINO.md`), no landing; the parent `/docs` directory was scraped to resolve the canonical entry (title "llama.cpp/docs at master"). Medium: the directory URL was not itself a search result — reviewer confirm it is the preferred canonical docs entry. Distinct from repository `https://github.com/ggml-org/llama.cpp`. Reqs `55b35da2-619d-428d-b58e-88132d404277`, scrape `e239b5d4-4a68-49df-8865-c70b07592761`. |

### Rejected (6)

- `tech:koboldcpp` — top 3 on koboldai.org are `/chatbot-template/`, a
  status-page JSON (`status.koboldai.org/index.json`), and a
  `/novitacpp/` service-alert page; no documentation page. Req
  `76911702-4ba7-4a92-b7ed-7652b0c87c5a`.
- `tech:faster-whisper` — result #1 is the repo-root README
  (`blob/master/README.md`), result #2 the repository root, result #3 an
  unofficial fork mirror; repo-root README == repository canonical →
  dup, rejected. Req `0b221957-3518-4d71-9329-73abdc60a131`.
- `tech:kokoro` — result #1 is the repo-root README
  (`blob/main/README.md`), result #2 the repository root, result #3 an
  unofficial fork mirror; repo-root README dup → rejected. Req
  `c7cc87c7-c911-484c-b810-eb4409f35af6`.
- `tech:codex` — the record summary matches OpenAI's open-source
  terminal coding agent (repo `openai/codex`), so (deviation from the
  site:github.com rule for no-`official_site` records) the search was
  restricted to `developers.openai.com` to exclude unrelated "codex"
  products. Top 3 are the developers root, `/api/reference/overview`,
  and `/learn/docs-mcp` — no Codex-specific docs page; rejected rather
  than drafting the generic developers root. Req
  `bc6fbcf8-cb77-4713-9856-b5ea607a63bd`.
- `tech:orca-security` — homepage (== `official_site`) / `/platform/`
  product page / `/platform/api-security/` product page only; no
  documentation page. Req `a4562e73-543f-4042-a839-c9fa45e592b1`.
- `mcp:storytold-craft-anything` — homepage (== `official_site`) /
  `/apps/craft-anything` product page / `/tutorials`. Scrape of
  `/tutorials` (ambiguity resolution vs the product page) shows
  ArtCraft Studio video tutorials ("2D Editor Basics" etc.), not Craft
  Anything MCP docs — rejected. The scraped nav links a Wiki at
  `https://craft.wiki` (different domain, not in search results,
  unverified) — not drafted; see next targets. Reqs
  `d72d4c68-a59d-4928-ae4d-0381ca2de0ba`, scrape
  `52ba105a-68ad-435a-99d5-7b48a7c067c6`.

## Next targets / open items

1. `tech:llama-cpp`: confirm the `/docs` directory is the preferred
   canonical docs entry before applying the medium draft (a specific
   introduction file may be preferable).
2. `tech:codex`: retry with a Codex-path-specific query on
   `developers.openai.com` (this batch's generic query returned no
   Codex page in the top 3); keep excluding unrelated "codex" products.
3. `mcp:storytold-craft-anything`: verify the `https://craft.wiki` Wiki
   linked from the official site's navigation (seen in this batch's
   scrape) — if it is the official Craft Anything/ArtCraft docs wiki
   on a distinct domain, it needs its own acceptance decision.
4. `tech:koboldcpp`: retry with a different query/domain (this batch's
   koboldai.org top 3 had no docs page).
5. `tech:faster-whisper`, `tech:kokoro`, `tech:orca-security`: no
   distinct public docs page found in this batch (repo-root README dup
   for the two GitHub records); revisit only if a docs site appears.
