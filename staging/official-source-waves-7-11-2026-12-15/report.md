# Official-source waves 7-11 — 2026-12-15

Gap-fill waves 7 through 11: 1,040 records targeted, 988 moved to
elite using official primary sources only. Registry-derived version,
lifecycle, demand, and relationship entries were replaced with official
GitHub release tags and release history, official manifests at the
recorded tag, license files, and vendor documentation. No registry
URL was promoted to tier 1; download-count claims with no official
primary source were left tier 2 (honestly blocked, listed below).

## Wave summary

| Wave | Targeted | Elite | Notes |
| --- | --- | --- | --- |
| 7 | 66 | 66 | 15 tracked-majors only; 34 evidence re-tiers (incl. druid/javalin/vertx majors); 17 relationships + majors |
| 8a | 32 | 30 | NOT_T1-only, ≤3 tier2; chrome-devtools, cranelift blocked |
| 8b | 32 | 32 | NOT_T1-only, ≤3 tier2 |
| 8c | 32 | 31 | NOT_T1-only, ≤3 tier2; vercel blocked (no official 69.0.0 source) |
| 9a | 32 | 32 | NOT_T1-only, 4-6 tier2 |
| 9b | 14 | 12 | NO_MAJOR+NOT_T1; segment blocked, ksqldb skipped (repo 404) |
| 9c | 34 | 32 | NOT_T1-only, 4-6 tier2; 2 demand entries blocked |
| 10a | 32 | 31 | NOT_T1-only, 7-8 tier2; eslint-plugin-sonarjs partial |
| 10b | 32 | 32 | NOT_T1-only, 8 tier2 |
| 10c | 6 | 6 | Single-gap majors (3) and docs links (3) |
| 10d | 32 | 32 | NOT_T1-only, 9-11 tier2 |
| 10e-10w | 456 | 456 | rel_lt3 + NOT_T1 combos, 24 per slice (19 slices) |
| 10x | 24 | 24 | NOT_T1 + docs_link |
| 10y | 24 | 6 | NOT_T1 + docs_link; 18 demand entries blocked |
| 10z | 24 | 24 | NOT_T1 + docs_link |
| 11a | 32 | 31 | NOT_T1-only, 12-15 tier2; bruno 1 entry blocked |
| 11b | 32 | 19 | NOT_T1-only, 15-20 tier2; 12 demand-blocked, insightface blocked |
| 11c | 32 | 25 | NOT_T1-only, 20-27 tier2; 7 demand-blocked |
| 11d | 24 | 19 | NOT_T1-only, 27-41 tier2; 5 demand-blocked |
| 11e | 24 | 24 | NOT_T1 + docs_link (12 repo-as-docs fallbacks) |
| 11f | 24 | 24 | NOT_T1 + docs_link |

1,035 record files edited. Every edited record increments
`record_revision`; `last_verified_at` set to `2026-12-15`.
Recorded `latest_stable` values were kept (no version bumps).
Main-thread fixes after editor waves: velox repointed to
`velox-foundation/velox` + `velox-lib.io` docs (velox.io dead);
k9s blob/master branch fix; livekit-agents scoped tag fix;
9 `api.github.com` evidence URLs repointed to GitHub releases
pages; open-interpreter claim shortened to schema limit.

## Blocked records (52 targeted, not elite)

Untouched (5): `tech:chrome-devtools`, `tech:cranelift`,
`tech:vercel`, `tech:insightface`, `tech:ksqldb` (skipped).

Partial — one or more tier2 entries left honestly (47):
`tech:segment`, `tech:langchain-openai`,
`tech:pulumi-kubernetes`, `tech:eslint-plugin-sonarjs`,
`tech:bruno`, plus demand/download `ev-002` entries in:
google-genai, hey-api-openapi-ts, bufbuild-protobuf,
class-variance-authority, confluentinc-kafka-javascript,
deno-shim-deno, rainbow-me-rainbowkit, serve-static,
tailwind-merge, body-parser, class-validator, commonmark,
parse5, pulumi-docker, alembic, cachecontrol, cheerio,
coral-xyz-anchor, ccxt, cellpose, cattrs, gunicorn, memray,
oracledb, pillow, xarray, cartopy, psutil, curl-cffi,
nitropack, moderngl-window, ipython, dask, networkx,
artillery, crawlee, eas-cli, astropy, huggingface-hub, daft,
dlt, litellm.

One combo-pool record remains untargeted: `tech:zrok`.

## Verification

- `npm run build:catalog` — 3226 records, 0 invalid
  (one over-length claim fixed before final build).
- `npx tsx scripts/check-catalog-quality.ts` — errors 0,
  warnings 3503.
- `npm run check:revisions` — exit 0.
- `npx tsx scripts/report-perfect.ts --json` — elite
  **1232** (244 before waves 7-11, +988).
- `git diff --check` — clean.
- URL sweep: all 3,190 added evidence/docs URLs in the diff
  curled; 3,178 HTTP 200, 9 `api.github.com` 403 rate-limits
  repointed to GitHub releases pages (verified 200), k9s and
  livekit-agents 404s fixed and verified 200. One extracted
  URL (`api.openai.com/v1`) occurs only inside claim text.

Gap movement, waves 7-11 combined:

| Gap | Before | After |
| --- | --- | --- |
| evidence_not_all_tier1 | 2661 | 1711 |
| relationships_lt_3 | 2092 | 1619 |
| missing_docs_link | 1068 | 945 |
| missing_tracked_majors | 896 | 853 |
| elite | 244 | 1232 |
