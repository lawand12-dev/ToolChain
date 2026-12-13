# Context research batch 4 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-4.json`.

## Budget

- Confirmed Context.dev requests: **8 total** — 8 × `web-search`
  (compact, numResults=3, official domain restricted; docs), one per
  target, all sequential. 7 returned results; 1 returned an empty result
  set (`tech:pydantic-ai`, request still counted). No scrapes. Under the
  8-request batch cap and the 30 req/min account limit.

## Docs (8 targets)

Rechecked in `generated/catalog.json` first: all 8 still have
`links.documentation` null and `links.official_site` present — none
skipped as already filled. This includes `tech:cactus-compute`: the
batch 2 medium draft (`https://docs.cactuscompute.com/v2.0/`) was never
applied, so it is re-drafted below. Acceptance: https on the official
domain/subdomain, canonical != `official_site` and != `repository`;
confidence high only for a direct official docs landing/introduction.

### Accepted (3: 2 high, 1 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:cactus-compute` | https://docs.cactuscompute.com/v2.0/ | medium — result #2, versioned docs landing (result #1 is the older v1.8 root; result #3 is a deep `v2.0/docs/cactus_graph/` subpage). Medium: v2.0 is only the latest version in this top 3, no unversioned/latest root returned, and batch 2 saw a v2.2.2 path — reviewer confirm latest-version root before applying. Req `4a49af1c-ba49-499d-a241-c57d6ba16bf8`. |
| `tech:momentic` | https://momentic.ai/docs | high — result #1, official-domain `/docs` ("Welcome to Momentic"). Req `3f303eec-2e85-4e9f-922c-19ed889f363e`. |
| `tech:onlook` | https://docs.onlook.com/start/welcome | high — result #1, docs-subdomain welcome page ("Onlook documentation"). Req `cb3f504d-4635-410e-a19c-c3221f5d844e`. |

### Rejected (5)

- `tech:antinuous` — homepage (== official_site) / `/platform` product
  page / use-case page only; no documentation page. Req
  `64ec5a09-28d1-4edd-8509-468d3f34ece5`.
- `tech:aqua-security` — result #1 `docs.aquasec.com/` is a gated
  sign-in page ("Sign In to Aqua Security"); result #2
  `cloud.aquasec.com/developers` is a developer portal/API entry page,
  not a docs landing; result #3 is a vulnerability-database page.
  Rejected rather than drafting the gated login URL; reviewer may
  revisit the gated root or developers portal. Req
  `df1a29b9-15d4-4a53-a731-6e5035bec26e`.
- `tech:lightsprint` — `/skills/tdd` agent-skills page / homepage
  (== official_site) / `/engineering` product page only; no docs
  landing. Req `d1da2449-7882-4afe-9f02-add324597345`.
- `tech:memory-store` — only result is the sign-in page
  (`app.mem.store/`); gated/login only. Req
  `51b0bc26-e753-4195-b272-67333648d855`.
- `tech:pydantic-ai` — search restricted to `ai.pydantic.dev` returned
  no results; also `official_site` is itself the docs domain/root, so a
  distinct documentation subpath would be needed and none was returned.
  Req `ddb4b85a-c326-4c66-9a0b-6d1ea823eb42`.

## Next targets / open items

1. `tech:cactus-compute`: confirm the latest-version docs root before
   applying the medium v2.0 draft (batch 2 saw a v2.2.2 path; this
   batch's top 3 showed only v1.8 and v2.0).
2. `tech:pydantic-ai`: retry with a different query or domain
   restriction to find a distinct documentation subpath under
   `ai.pydantic.dev` (the root duplicates `official_site`).
3. `tech:aqua-security`: gated-docs decision (accept `docs.aquasec.com`
   root, accept the `cloud.aquasec.com/developers` portal, or leave
   null) — cf. the still-open `tech:coval` gated-docs decision from
   batch 2.
4. `tech:antinuous`, `tech:lightsprint`, `tech:memory-store`: no public
   docs page found on the official domain in this batch; revisit only
   if a docs site appears.
