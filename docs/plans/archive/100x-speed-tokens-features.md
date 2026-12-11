# 100× plan — speed, token cost, features, publish prep

Status: implemented 2026-12-11 (see git history); publish actions still gated on approval. Baseline measured 2026-12-11 (288 records).

Baseline: `tools/list` full 16,323 B (~4,080 tok), core 8,421 B.
`search_resources` limit=5 ≈ 1,260 tok. `get_resource` summary ≈ 673 tok.
SQLite search 22.6 ms avg (re-parses all records per query). Version
snapshots 9/288, pricing tiers 45/288, OSV ecosystem 186/288, OpenSSF 0/288.

## Batch A — speed (no behavior change)

- [x] SQLite: cache `allRecords` + prepared statements + schema probes on
      the DB handle; fetch only FTS candidate rows (`store.ts`).
- [x] FTS lookup: single JOIN query instead of N+1 (`searchFts`).
- [x] Core: precompute per-record normalized fields once (WeakMap) in
      `rank.ts` / `search.ts`; inverted-index candidate narrowing stays
      inside shared search so HTTP/stdio parity holds.
- [x] `enforceBudget`: single-pass size accounting, no re-stringify loop
      (`payload.ts`).

## Batch B — tokens (no signal loss)

- [x] Default MCP profile = `core`; `full` opt-in via env.
- [x] Slim default search card; `detail: "full"` restores rich card.
- [x] `get_resource` default detail = `summary`; `full` opt-in.
- [x] `DEFAULT_MAX_TOKENS` 6000 → 3000.
- [x] Re-measure with `npm run report:tokens`.

## Batch C — features

- [x] `get_version_delta` tool: majors between two versions from
      `tracked_majors` + snapshots (full profile).
- [x] Security: `security.advisories[]` + `max_cvss` schema/types,
      build-time OSV fetch script (staging pattern, weekly workflow),
      `exclude_advisory_severity` search filter, audit surfacing.
- [x] Synonym query expansion shared by memory + FTS paths (parity-safe);
      Levenshtein suggestions in `suggestIds`.
- [x] TCO: `pricing.free_tier_limits`, `api.lock_in` already typed —
      surface in compare default dimensions; no invented numbers.
- [x] Signed catalog: `SHA256SUMS` generation script + CLI `verify`.
- [x] Decision-card compact mode for `select_stack` (opt-in).

## Batch D — publish prep (no publish without approval)

- [x] Clean-room tarball smoke (empty dir, Node 22): install packed
      tarballs, stdio initialize + one tool call per package.
- [x] Post-publish smoke step in `publish.yml` (runs only on tag).
- [x] Fix README tool counts (14 vs 15). Registry-listings doc: npm
      scope/trusted-publishing checklist + brand-logo redistribution
      check item.
- [x] Full gates: lint, typecheck, tests, validate, benchmark, tokens.

## Top-10 feature candidates (after this plan)

1. Auto version-delta drafts from GitHub Releases (weekly bot → staging).
2. CVE/OSV feed baked at build + severity filters.
3. Cost model: free-tier limits + 1×/10×/100× TCO ranges in compare.
4. Exit-cost/lock-in scoring from `api.lock_in` + evidence.
5. Typo-tolerant + synonym retrieval with CI eval gates (recall@5/nDCG).
6. Signed, verifiable catalog snapshots (`verify` in CLI/MCP).
7. `since-cutoff` notes: write version-delta into starter-kit `AGENTS.md`.
8. Subcategory depth ≥6 for `agent_skill` / `mcp_server` / `ai_model`.
9. Decision cards with revisit triggers as first-class compare output.
10. Freshness SLA badges per record driven by `last_verified_at` tiers.

## Round 2 — remaining 10 features (done 2026-12-11)

- [x] Auto version-delta drafts from GitHub Releases into `staging/version-drafts/` (major-only, human-reviewed)
- [x] TCO honesty layer: known-price cost summary in compare, unknowns explicit
- [x] Lock-in schema (`lock_in.level`) + compare dimensions + staging draft suggester (11 drafts)
- [x] Security depth: CVSS v3.1 numeric scores, OpenSSF scorecard promotion (163 records), idempotent promote script
- [x] Search facets over the query-matched set (opt-in)
- [x] Context7 handoff tool (`get_docs_handoff`, full profile #17)
- [x] Since-cutoff version currency notes in starter-kit `AGENTS.md`
- [x] Revisit triggers in compare + select_stack
- [x] CLI parity for all new search filters
- [x] Signed catalog: Ed25519 `SHA256SUMS.sig` when signing key present, `catalog verify --sig/--pubkey`

Gates: 342 tests, typecheck, validate, eval recall@5 0.958, clean-room smoke.
Publish itself still gated on approval.
