# MCP token & latency audit — 2026-12-13

Scope: make the current MCP server (`apps/mcp-server/src/register.ts`,
`payload.ts`, `format.ts`, `cards.ts`, `tools.ts`) faster and cheaper in
tokens. Research only; no code changed for this audit.

Method: `npm run report:tokens` run live (section 1), plus one-off `tsx`
probes (deleted after use, not committed) that (a) break payloads down by
field/key in bytes, (b) dissect `tools/list` per tool, (c) call the real
HTTP `POST` handler in `apps/mcp-server/src/http.ts` and measure raw wire
bytes and truncation, and (d) time in-process calls (5 runs each).
`npx tsx scripts/benchmark-scenarios.ts` run once.

Labels: **MEASURED** = observed in this audit's command output.
**ESTIMATED** = arithmetic extrapolation from measured parts; treat as a
hypothesis to re-measure after the change. Token counts everywhere use the
project convention `ceil(bytes/4)` (`scripts/token-report.ts:25-26`,
`apps/mcp-server/src/format.ts:15-17`).

Machine caveat: this laptop had parallel agents running during the audit
(leader note). Latency medians may be inflated; minimums are the more
trustworthy bound. All latency numbers are warm-cache, in-process unless
marked "wire".

## 1. Live baseline — `npm run report:tokens` (MEASURED)

Exact output of `npm run report:tokens` on 2026-12-13:

```
tools/list (core)                10590 B  ~ 2648 tok
tools/list (full)                24842 B  ~ 6211 tok
list_taxonomy                     2755 B  ~  689 tok
search_resources limit=5          2946 B  ~  737 tok
search_resources limit=5 full     5266 B  ~ 1317 tok
get_resource summary              2751 B  ~  688 tok
get_resources x3                  8381 B  ~ 2096 tok
compare_resources x2              2575 B  ~  644 tok
select_stack                     10071 B  ~ 2518 tok
upgrade_plan                      2162 B  ~  541 tok
audit problems                    4443 B  ~ 1111 tok
get_playbook all                 15217 B  ~ 3805 tok
get_playbook one                  1404 B  ~  351 tok
total                                     ~23356 tok
```

These match the leader's README figures exactly (core 10,590 B, full
24,842 B, search slim 737 tok, get summary 688 tok, compare 644 tok).
Catalog at audit time: 3,226 records, 37 collections, 31 playbooks
(MEASURED probe output; also `benchmark-scenarios.ts` output).

**Important blind spot (MEASURED):** `scripts/token-report.ts:84-87` calls
the `tools.ts` functions directly and wraps them with `withCatalog`. It
never goes through `register.ts:313-320` (`finish()`), so it does **not**
see (a) the default 3,000-token budget truncation, (b) `tokens_est`
attachment, or (c) the text+structuredContent wire duplication. Sections
3–4 show all three change the real numbers materially. The token report
should gain a wire-mode row set before future savings claims are trusted.

## 2. Where the `tools/list` tax goes (MEASURED)

Per-tool dissection of the raw `tools/list` JSON (probe via the same
`POST` handler `scripts/token-report.ts:90-114` uses):

Core profile (7 tools, 10,590 B raw):

| Component                          | Bytes | Share |
| ---------------------------------- | ----- | ----- |
| `inputSchema`                      | 4,884 | 46%   |
| `outputSchema`                     | 3,761 | 36%   |
| `annotations` (identical 89 B × 7) | 623   | 6%    |
| `description`                      | 441   | 4%    |
| names/envelope/other               | 881   | 8%    |

Full profile (24 tools, 24,842 B raw): input 12,833 B (52%), output
5,336 B (21%), annotations 2,136 B (8.6%), descriptions 1,749 B (7%),
envelope/names 2,788 B (11%).

Per-tool totals in core: `search_resources` 2,886 B (~722 tok),
`get_resource` 2,184 B (546 tok), `audit_project_manifest` 2,024 B
(506 tok), `compare_resources` 1,338 B (335 tok), `select_stack` 787 B
(197 tok), `pin_for` 723 B (181 tok), `never_use_for` 596 B (149 tok).

Findings:

- **Descriptions are not bloated.** Core descriptions total 441 B
  (~110 tok); even halving every description saves ~55 tok/session.
  Full-profile descriptions total 1,749 B (~437 tok); the longest single
  descriptions (`audit_mcp_configs` 119 B, `vet_mcp` 117 B,
  `verify_completion` 114 B, all in `register.ts`) cap the realistic
  saving at ~200 tok. Description compression is a low-value edit.
- **The tax is schema width × tool count.** `search_resources` alone is
  1,735 B of inputSchema with 32 properties
  (`register.ts:364-401`). `get_resource`'s `outputSchema` is 1,258 B and
  `audit_project_manifest`'s is 920 B (`register.ts:167-257`). Output
  schemas exist on only 6 of 24 tools (search, get_resource, compare,
  check_compatibility, audit, resolve_entity) yet contribute 3,761 B of
  the core list — because the core four are among them.
- **Annotations repeat verbatim** (89 B × 24 = 2,136 B in full). The
  object is defined once at `register.ts:112-117`
  (`READ_ONLY_ANNOTATIONS`) but serialized per tool. Whether the SDK
  allows omitting identical annotations is a client-compat question, not
  assumed here.
- Context7 comparison (leader-supplied figure, not re-measured here):
  ~985 tok for 2 tools ≈ 492 tok/tool. ToolChain core averages
  2,648/7 ≈ 378 tok/tool and full 6,211/24 ≈ 259 tok/tool. Per tool,
  ToolChain is already leaner than Context7; the total session tax is a
  tool-count issue, and the core profile (`register.ts:72-80`,
  default-resolved at `register.ts:98-110`) already addresses it.

## 3. Wire duplication: every payload is sent twice (MEASURED)

`renderPayload` (`format.ts:20-25`) returns the same object as
`content[0].text` (compact JSON string) **and** `structuredContent`.
Measured raw HTTP response / payload-once ratios (probe, one sample
each): search slim 6,448/2,963 B = **2.18×**, search full 2.16×,
get_resource summary 2.13×, get_resource full 2.09×, compare 2.14×,
select_stack 2.08×. The factor exceeds 2 because the text channel is
JSON-escaped inside the JSON-RPC envelope.

What this costs depends on the client: a client reading only
`structuredContent` pays once (the contract instructs exactly that,
`contract.ts:55-56`); a client that serializes the whole result into
context pays ~2.1×. `scripts/token-report.ts` counts once, so its
figures are the optimistic bound. This is partly an ecosystem
constraint — tools without `outputSchema` generally must keep the text
channel for strict clients — so "delete the text channel" is a
client-compat decision, not a free win. See proposal P4.

## 4. The 3,000-token budget silently truncates (MEASURED, correctness)

Every registered handler ends in `finish()` (`register.ts:313-320`),
which calls `enforceBudget(out, maxTokens)` with
`DEFAULT_MAX_TOKENS = 3000` (`payload.ts:248`) unless the caller passes
`max_tokens`. `enforceBudget` (`payload.ts:275-355`) trims array tails
(possibly repeatedly, chunkwise) until the estimate fits, then stamps
`truncated: true`, `dropped: {path: count}`, and a `note`. This is
token-cheap but currently **lossy without a recovery path** on several
tools. Wire-measured (probe, full profile where needed):

| Call                               | Direct (`tools.ts`)                                    | Via MCP wire                                | Effect                                                                                              |
| ---------------------------------- | ------------------------------------------------------ | ------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `get_playbook {}`                  | 15,217 B, 31 playbooks                                 | 12,007 B, **24 returned**, `total` still 31 | `dropped: {playbooks: 7}`; no cursor/limit param exists to fetch the rest (`register.ts:1040-1045`) |
| `get_resources` ×10 ids            | would be ~6,800 tok (extrapolated from ×3 = 2,096 tok) | **4 items returned**, `count` still 10      | `dropped: {items: 6}`; no pagination param                                                          |
| `get_resource detail=full`         | 12,896 B (~3,224 tok)                                  | 11,789 B (~2,948 tok)                       | `dropped: {"resource.evidence": 3}` — full evidence list silently shortened                         |
| `audit_project_manifest` (default) | 12,819 B (~3,205 tok)                                  | 11,650 B (~2,913 tok)                       | `dropped: {resolved_dependencies: 1}`                                                               |

Notes:

- The `truncated`/`dropped`/`note` stamps are present, so this is
  _flagged_ loss, but `total`/`count` fields contradict the surviving
  arrays (31 vs 24, 10 vs 4) and there is no way to page to the dropped
  tail on `get_playbook`/`get_resources`.
- `get_resource` default `summary` (688 tok) never binds the budget;
  only `full` does. `search_resources` cannot bind it at limit ≤ 20
  slim, but `limit=20&detail=full` plausibly can (ESTIMATED from the
  limit=5 full figure of 1,317 tok).
- Contract guidance says "keep single calls under ~1000 tokens"
  (`contract.ts:51`), while the server's silent cap is 3,000. The two
  numbers describe different things (advice vs hard trim) but agents
  only see the trim.

## 5. Payload anatomy: what dominates slim vs full (MEASURED)

Field byte-shares from the probe (sizes are JSON byte lengths of each
key's value; totals include the 52 B `catalog` object and, on the wire,
`tokens_est` ~19 B — both negligible per call, see section 7).

### `search_resources` limit=5 — slim 2,946 B vs full 5,266 B (+79%)

Slim card (`cards.ts:23-38`, 12 fields): `summary` 678 B (136 B/item,
26% of items), `match_reasons` 610 B (122 B/item, 23%), everything else
≤90 B/item. `match_reasons` is the single most questionable slim field:
it duplicates ranking rationale the agent may not need for a first pass,
and in `full` it coexists with `matched_fields` (267 B) — the same
signal twice.

Full card (`cards.ts:40-64`) adds, per 5 items: `categories` 467 B,
`links` 434 B, `matched_fields` 267 B, `evidence_ids` 167 B,
`subcategory` 105 B, `freshness` 100 B, plus status fields. The 9
full-only field names are enumerated at `register.ts:59-69`
(`FULL_CARD_ONLY_FIELDS`); naming one in `fields` auto-promotes the
request to full cards (`register.ts:430-436`) — a sharp edge: asking
for one extra field costs +580 tok per 5 results.

Pagination already exists and is well-built: opaque v2 cursors bind
offset+filterHash+catalogVersion (`payload.ts:32-63`,
`cards.ts:96-100`), stale cursors return `CURSOR_STALE`
(`register.ts:440-458`). Batch `queries` (max 5) exists
(`register.ts:366`). Server-side hard filtering is already implemented
(`tools.ts:378-404`). No proposal needed here beyond field-level trims.

### `get_resource` summary — 2,751 B (~688 tok)

Top keys (MEASURED): `fit` 501 B (18%), `links` 394 B (14%),
`coverage` 214 B, `security` 211 B, `available_sections` 182 B,
`pricing` 150 B, `summary` itself only 137 B, `unknowns` 70 B,
`license` 67 B, `evidence_ids` 55 B. The decision payload is mostly
provenance/meta around a 137 B summary (`tools.ts:668-688`).

Duplication inside one summary:

- `fit.evidence_ids` (from `leanFit`, `tools.ts:98-119`) overlaps the
  top-level `evidence_ids` (`tools.ts:683`): measured 2 of 6 ids
  duplicated for `tech:drizzle-orm` (~24 B; small but pure waste).
- `last_verified_at` appears three times: baseMeta (`tools.ts:565`),
  `coverage.last_verified_at`, and `coverage.freshness.last_verified_at`
  (`tools.ts:196-209`) — measured identical date string in all three.
- Null-valued baseMeta fields (`version_check`, `version_snapshot`,
  `resolved_from`) serialize as `null` (12 B each measured in batch
  items) because `dropNulls` (`tools.ts:91-95`) is applied to
  security/links/external_ids but not to baseMeta (`tools.ts:554-586`).
  ×10 batch = ~360 B (~90 tok) of literal `null`s (MEASURED per-item
  sizes ×3 items, extrapolated to 10 — ESTIMATED at 10).

`detail=full` returns the raw record (`tools.ts:691`): 12,475 B of the
12,896 B total, 33 keys including `_body` (1,864 B), `_sections`
(2,183 B), `evidence` bodies (2,468 B), and internal keys `_form`,
`_kind_dir`, `_slug`, `_path`, `_icon_url`, `_icon_mode` that no agent
decision needs. On the wire it is budget-truncated anyway (section 4),
so `full` currently pays full price for a lossy subset.

`get_resources` ×3 measures 8,381 B (~699 tok/item) — batching saves
round trips, not tokens; per-item anatomy mirrors `get_resource`
summary (`fit` 549 B/item, `links` 357 B/item, `available_sections`
182 B/item). `available_sections` in a batch summary is the clearest
per-item waste: section _names_ are only needed when about to fetch a
section, which the single-resource `sections` detail already serves
(`tools.ts:614-629`, hints capped at 120 chars).

Evidence bodies are correctly opt-in: slim search ships only
`evidence_count` (`cards.ts:37`), summary ships ids only, and full
claim/url/date objects come from deduped `evidenceRefs`
(`tools.ts:122-135`, keyed by evidence id) behind `include_evidence`.

### `compare_resources` ×2 — 2,575 B (~644 tok)

`matrix` 1,400 B, `dimensions` 357 B (19 default dimension names
repeated every call), `maintenance_risk` 204 B, `cost_summary` 192 B,
`identity` 123 B. The matrix design itself is token-sound (dimension
name once, `tools.ts:732-743`). The default dimension set measured at
19 entries (probe output) includes `profile.unknowns`, whose matrix
column alone is 192 B and overlaps the unknowns an agent already gets
from `get_resource`. A `dimensions` parameter already exists as the
projection mechanism (`register.ts:570`).

### `select_stack` — 10,071 B (~2,518 tok), the expensive core tool

MEASURED top keys: `selected` 5,400 B (11 items, ~491 B/item),
`rejected` 1,632 B, `security` 1,328 B, `unknowns` 592 B,
`revisit_triggers` 386 B, `preflight` 281 B. Three channels describe
the same selected set's trust posture: per-item fields,
top-level `security[]` (execution_model/permissions per selected id),
and the `preflight` receipt built by re-evaluating the selected
proposals as dependency checks (`tools.ts:1202-1216`). `selected[0]`
measured keys: layer/id/name/versions/license_spdx/why_matched/
tradeoff/guidance — tradeoff+guidance prose is roughly half the
per-item cost. `select_stack` has **no `fields` projection**
(`register.ts:659-668`); only search/get_resource/get_resources accept
`fields` (3 occurrences, `register.ts:398,492,537`). Default `brief`
detail already omits full rejection lists per the contract
(`contract.ts:68`), so 2,518 tok is close to the floor for this shape.

### `list_taxonomy` — compact 2,755 B (~689 tok) vs full 8,316 B (~2,079 tok)

Compact is slugs+counts only (`tools.ts:321-322`); `categories` is
2,460 B of `slug: count` maps across 9 categories/85 subcategories —
near-irreducible if the whole tree is returned, but there is no
pagination; `category` filter exists (`tools.ts:309-311`). Already
well-tiered; low priority.

### `get_playbook` — index 15,217 B (~3,805 tok); one summary 1,404 B (351 tok)

The no-argument index (`tools.ts:1494-1505`) returns all 31 playbooks ×
(`summary` 173 B/item + `related_resource_ids` 113 B/item + title/slug/
domain/date). Summary+related ids are 8,873 B of the 15,129 B items
total (MEASURED). There is no `limit`/cursor on this tool, so the
3,000-token budget becomes accidental pagination (section 4). One
playbook at `summary` is lean (351 tok); `steps` is 3,846 B (~962 tok)
with pitfalls/patterns/checklist/related hydrated
(`tools.ts:1464-1473`) — appropriately opt-in.

### `audit_project_manifest` — problems 4,443 B (1,111 tok) vs default(all) 12,819 B (3,205 tok)

MEASURED: default `only` omitted returns the full report
(`tools.ts:1546-1547`): `resolved_dependencies` 4,891 B, `sbom` 2,980 B,
`eol_or_outdated` 2,568 B, `cyclonedx_bom` 441 B, plus conflicts/
playbooks. `only: "problems"` drops resolved list and both SBOMs
(`tools.ts:1547-1560`) — a **measured 2,094 tok (−65%)** difference for
the same underlying audit. agent-accuracy note: `sbom` (CycloneDX+SPDX
bundle) and legacy `cyclonedx_bom` coexist by design
(`packages/catalog-core/src/audit.ts:189-204`, "kept unchanged for
existing consumers"); on the MCP wire the legacy 441 B (~110 tok) is a
subset duplicate of `sbom.cyclonedx.components`, and the default-audit
surviving payload was budget-truncated (section 4), dropping one
resolved dependency entirely.

### `context_pack` — budget applies to markdown only (MEASURED inconsistency)

Direct call: total 3,590 B (**898 tok**), `budget_tokens` 1,500
(default, `packages/catalog-core/src/context-pack.ts:98,374`),
`tokens_est` **567**. With `budgetTokens: 500`: total 2,950 B
(**738 tok**), `tokens_est` 410. So:

- `tokens_est` counts only `pack_markdown`
  (`context-pack.ts:421,432`); `unknowns` (614 B), `selected_ids`
  (188 B), and the `budget` object (206 B) ride outside both the budget
  and the estimate. At budget 500 the actual payload exceeds budget by
  238 tok (**+48%**).
- Because the core result already carries `tokens_est`, the register
  layer's `withTokenEstimate` is a no-op (`payload.ts:240-245`) and the
  understated estimate reaches the wire verbatim — contradicting the
  contract's "`tokens_est` is the payload price" (`contract.ts:51`).
- `unknowns` are shipped twice when the unknowns section is included:
  as markdown inside `pack_markdown` (`context-pack.ts:391`) and as the
  structured top-level array (`context-pack.ts:438`) — 614 B measured.
- The 3,000-token register budget does not bind here (898 < 3,000), so
  no truncation note warns the agent; the pack's own
  `budget.warning` logic (`context-pack.ts:422-428`) only fires against
  a caller-supplied `token_budget` tally, not `budget_tokens`.

## 6. Latency (MEASURED, warm, this laptop)

In-process medians of 5 runs (min/median), 3,226 records, jsonSource
(the same source `scripts/token-report.ts:23` uses):

| Call                                | min            | median         |
| ----------------------------------- | -------------- | -------------- |
| `search_resources` orm limit5       | 2.41 ms        | 2.55 ms        |
| `search_resources` orm limit20 full | 1.56 ms        | 2.08 ms        |
| `search_resources` broad "a" limit5 | 5.91 ms        | 6.39 ms        |
| `get_resource` summary / full       | 0.03 / 0.00 ms | 0.09 / 0.00 ms |
| `get_resources` ×10                 | 0.22 ms        | 0.36 ms        |
| `compare_resources` ×2              | 2.14 ms        | 2.32 ms        |
| `list_taxonomy`                     | 3.56 ms        | 5.31 ms        |
| `get_playbook` all                  | 0.01 ms        | 0.01 ms        |
| `select_stack`                      | 75.17 ms       | 79.25 ms       |
| `context_pack` (default)            | 164.90 ms      | 187.83 ms      |

Single-sample wire calls added ~20 ms overhead (search/get/compare
20–29 ms total; select_stack 117 ms total). Conclusions:

- Search/get/compare are already 0–6 ms — latency is a non-issue there;
  do not optimize.
- `select_stack` (~79 ms) and `context_pack` (~188 ms) are 30–75×
  slower than search. Structural reason visible in code:
  `selectStackTool` runs `selectStack` and then re-evaluates the same
  proposals through the dependency firewall (`tools.ts:1202-1216`);
  `contextPack` internally calls `selectStack` (`context-pack.ts:210-221`
  via `selectPins`) plus `neverUseFor` (`context-pack.ts:224`) and
  section builders over all records. A per-source cached scoring pass
  (the WeakMap pattern already used for `recordById`,
  `tools.ts:155-166`) is the obvious lever — ESTIMATED 2× or better on
  these two tools, must be profiled before committing to a figure.
- Cold start (`loadData`/`jsonSource` parsing the full catalog incl.
  section bodies) was not measured in this audit.

`benchmark-scenarios.ts` (run once; note the file now contains **10**
scenarios despite its header saying 7, `scripts/benchmark-scenarios.ts:3,200-262`):
records 3,226 / collections 37 / playbooks 31; scenarios 1–6 shown
pass; scenario 6 blueprint markdown 17,958 B (~4,490 tok — expensive if
an agent requests markdown export); scenario 7 `pass: true` with
`full_catalog_json_bytes: 45542110` and the script's >95% progressive
reduction assertion (`scripts/benchmark-scenarios.ts:144-152`). The
progressive-bytes figure was cut off by head-truncation in this run's
capture and is not quoted; the >95% claim is the script's own gate, not
independently re-derived here.

## 7. What is already good (do not regress)

- Compact JSON, no pretty-printing (`format.ts:20-25`); the file
  header notes pretty JSON would cost ~40% more — already banked.
- Core profile by default on both transports (`register.ts:98-110`);
  full is opt-in. 2,648 vs 6,211 tok of schema tax.
- Slim-by-default tiers everywhere with opt-in depth:
  search card/full (`cards.ts:21-65`), get summary/sections/section/
  spec/delta/full (`tools.ts:588-691`), taxonomy compact/full
  (`tools.ts:321-334`), playbook summary/steps/full
  (`tools.ts:1464-1473`), audit problems/all (`tools.ts:1546-1560`),
  select brief/full.
- Cursor pagination with filter/snapshot binding and stale detection
  on search (`payload.ts:32-100`, `register.ts:440-458`).
- `fields` projection on the three highest-traffic tools
  (`register.ts:398,492,537`; engine `payload.ts:191-234`, with
  unknown-field errors instead of silent drops).
- `max_tokens` budget plumbing + `tokens_est` on the wire path
  (`register.ts:313-320`, `payload.ts:240-248`).
- Batch paths that save round trips: `queries` ≤5, `get_resources` ≤10
  (`tools.ts:698-728`).
- Per-call fixed overhead is small: `catalog` object measured 52 B
  (`{"version":"sha256:f6e75922a15531cd","records":3226}`) + ~19 B
  `tokens_est` ≈ 18 tok/call, and it buys snapshot identity that lets
  clients skip refetches (`contract.ts:61-62`,
  `apps/mcp-server/src/catalog-meta.ts:68-79`). Not worth optimizing.

## 8. Ranked proposals

Saving column: **M** = measured basis (saving arithmetic from probe
numbers above), **E** = estimated/extrapolated. Effort: S ≈ hours,
M ≈ a day-ish, L ≈ multi-day + client coordination. Risk = behavior/
compat risk if done naively.

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                    | Saving                                                                                                                                                                                                                                                                                                                                                                              | Effort                                                                                                             | Risk                                                                                                                                                                                                                                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | **Flip `audit_project_manifest` default to `only: "problems"`** (keep `all` opt-in). Default currently returns resolved list + both SBOMs and gets budget-truncated mid-list.                                                                                                                                                                                                                               | **M: 3,205 → 1,111 tok/call (−2,094 tok, −65%)** measured direct; also removes the truncation case                                                                                                                                                                                                                                                                                  | S (`tools.ts:1546` guard + contract/README wording)                                                                | Medium: agents that relied on default `resolved_dependencies`/SBOM must now ask. Mitigate: keep `omitted` field (already emitted, `tools.ts:1559`) naming what to request                                                                                                                |
| P2  | **Make truncation recoverable**: add `limit`+cursor (search-style, `payload.ts:32-63`) to `get_playbook` index and `get_resources`; make `total`/`count` reflect surviving arrays or page bounds. Until then, budget drops are dead ends.                                                                                                                                                                   | M (correctness): playbook index 3,805 tok direct → wire already caps at ~3,000 by dropping 7/31 silently. Slimming the index form alone (drop `summary`+`related_resource_ids`, keep them in per-slug summary; measured 8,873 B of 15,129 B items) gives **E: ~3,805 → ~1,600 tok** for all 31; a limit=10 default alone gives ~1,230 tok; either beats the current silent 24-of-31 | M                                                                                                                  | Low-medium: new params are additive; changing index fields could break agents parsing `summary` from the list form — gate behind `detail`                                                                                                                                                |
| P3  | **Fix `context_pack` accounting**: `tokens_est` must be whole-payload (recompute in `finish()` unconditionally, or count all keys in core); include structured `unknowns`/`selected_ids` in the budget, or drop top-level `unknowns` when the unknowns markdown section is included.                                                                                                                        | **M: removes measured 614 B (~154 tok) duplication; makes budget=500 actually ≤ ~500 tok** (currently 738 actual vs 410 claimed)                                                                                                                                                                                                                                                    | S–M                                                                                                                | Low: `tokens_est` semantics change is a (correctness) breaking-ish fix for anyone asserting the old markdown-only value in tests                                                                                                                                                         |
| P4  | **Wire duplication**: for the 6 tools with `outputSchema`, evaluate structured-only responses; at minimum ship a wire-mode token report so the 2.1× is visible in CI. Server cannot force client behavior — the saving only materializes for clients that count both channels.                                                                                                                              | **M: wire bytes 2.08–2.18× payload**; potential −50% of wire-visible tokens where applicable                                                                                                                                                                                                                                                                                        | M–L (client compat matrix)                                                                                         | High if text channel dropped blindly: text-only clients break. Recommend report-first, drop-text only per-client evidence                                                                                                                                                                |
| P5  | **Add `fields` projection to `select_stack`, `compare_resources` (beyond `dimensions`), `audit_project_manifest`, `get_playbook`, `list_taxonomy`** — reuse `projectFields` (`payload.ts:191-234`). Today only 3 tools accept `fields`.                                                                                                                                                                     | E: select_stack projecting 11 selected items to id/name/version/license could save ~200–300 B/item ≈ **550–825 tok/call**; playbook/audit similar order                                                                                                                                                                                                                             | M                                                                                                                  | Low: additive param; unknown-field errors already specced                                                                                                                                                                                                                                |
| P6  | **Slim the `get_resource` summary default**: (a) `dropNulls` baseMeta nulls (~36 B/item measured), (b) dedupe `last_verified_at` (keep one of baseMeta/coverage/freshness), (c) drop `fit.evidence_ids` overlap (~24 B measured on drizzle), (d) move `available_sections` (182 B/item) out of `summary` into `sections` detail only.                                                                       | **M-basis: (a)+(b)+(c) ≈ 60–90 B/item; (d) 182 B/item ≈ 46 tok/item** — combined E: ~250 B/item, ~620 tok per ×10 batch                                                                                                                                                                                                                                                             | S (a–c), S–M (d: discoverability — agents use the list to pick a section; `sections` detail remains one call away) | Low for a–c; medium for d                                                                                                                                                                                                                                                                |
| P7  | **Search slim diet**: cap `match_reasons` (measured 610 B/5 items) to top-2, and/or add `detail: "minimal"` (id/name/kind/latest_stable/license_spdx/pricing_model only) for first-pass screening. Also fix the promotion edge: a `fields` entry naming a full-only field silently upgrades the whole page (+580 tok/5 measured).                                                                           | E: match_reasons cap ≈ −300 B/5 search (~75 tok); minimal ≈ −180 B/item vs slim (item non-summary/reasons ≈ 268 B measured)                                                                                                                                                                                                                                                         | S–M                                                                                                                | Low-medium: match_reasons is the "why" signal; cap rather than drop. The fields-promotion edge may be intentional (documented at `register.ts:430-436`) but should be in the contract text                                                                                               |
| P8  | **De-duplicate `select_stack` trust channels**: keep one canonical verdict channel (recommend `preflight`), drop top-level `security[]` redundancy or `preflight` when `security` present.                                                                                                                                                                                                                  | **M-basis: up to 1,609 B (~402 tok)/call** (security 1,328 B + preflight 281 B measured; realizable saving depends which channel survives)                                                                                                                                                                                                                                          | S–M                                                                                                                | Medium: clients may read either channel; check in-repo consumers/tests first                                                                                                                                                                                                             |
| P9  | **Drop legacy `cyclonedx_bom` from the MCP audit payload** (core lib keeps it, `audit.ts:192-193` says it is legacy for existing consumers; MCP layer can strip). Combined with P1 this is moot for default calls but matters for `only: "all"`.                                                                                                                                                            | **M: 441 B (~110 tok)/all-audit call**                                                                                                                                                                                                                                                                                                                                              | S                                                                                                                  | Low-medium: external consumers of the HTTP API may read the legacy key; version the change in release notes                                                                                                                                                                              |
| P10 | **Trim `compare_resources` defaults**: 19 default dimensions (357 B names + matrix). Default to a core 8 (identity, versions, license, pricing, lifecycle, verification, platforms, unknowns-off) with `dimensions: ["auto"]`-style opt-in to the rest; drop `profile.unknowns` matrix column by default (192 B measured).                                                                                  | E: ~400–600 B/call (~100–150 tok)                                                                                                                                                                                                                                                                                                                                                   | S                                                                                                                  | Low: `dimensions` param already lets callers re-add                                                                                                                                                                                                                                      |
| P11 | **`tools/list` schema slimming (not descriptions)**: (a) compress the 6 `outputSchema`s — they are looseObjects with every field optional (`register.ts:119-127`); e.g. `get_resource` outputSchema is 1,258 B for a contract `structuredContent` readers may not need typed. (b) Consider moving `pin_for`+`never_use_for` (723+596 B) from core to full.                                                  | **M-basis: (a) up to 3,761 B (~940 tok)/session core if outputSchemas dropped entirely; (b) 1,319 B (~330 tok)/session = 12.5% of core tax**                                                                                                                                                                                                                                        | S each (one-line config)                                                                                           | (a) Medium-high: loses typed structuredContent contract (`contract.ts:55`); test with real clients first. (b) Medium: firewall tools are differentiators; agents lose them by default. Description compression explicitly **not** recommended: ceiling is ~110 tok core (441 B measured) |
| P12 | **Wire the unused cache hints**: `MCP_CACHE_HINTS` (`register.ts:278-281`, 300 s public TTL) is exported but has **zero call sites** (grep: 1 match repo-wide) and no `registerTool` config carries it. Attach per-tool cache hints where the SDK/client supports them (verify current SDK API before coding — not verified in this audit), keyed safely by the `catalog.version` already in every payload. | E: repeat identical calls within TTL → 0 tok; magnitude depends on agent repeat patterns (unmeasured — no usage telemetry consulted)                                                                                                                                                                                                                                                | M                                                                                                                  | Medium: stale pins/decisions up to 5 min; catalog hash changes per snapshot deploy bound the staleness in practice if clients revalidate on version change                                                                                                                               |
| P13 | **Latency: single scoring pass for `select_stack`/`context_pack`** (reuse firewall evaluation inputs instead of re-scoring; cache rankings per source via the existing WeakMap pattern `tools.ts:153-166`).                                                                                                                                                                                                 | **M-basis: 79 ms / 188 ms medians are the targets; E: ≥2× on these two tools** — profile first, no token saving                                                                                                                                                                                                                                                                     | M                                                                                                                  | Medium: cache invalidation must key on catalog snapshot (`catalogMeta` version) to avoid cross-snapshot staleness                                                                                                                                                                        |

Explicitly not recommended: compressing tool descriptions (P11 note —
measured ceiling ~110 tok core), removing the per-call `catalog`/`tokens_est`
fields (~18 tok/call, they buy skip-refetch), and further slimming
`list_taxonomy` compact (already slugs+counts; full is opt-in).

Sequencing suggestion: P1+P3+P6(a–c) are measured, small, and
correctness-positive — do first. P2 next (it converts silent data loss
into pageable retrieval). P5/P7/P10 are additive trims. P4/P11/P12 need
client evidence — add a wire-mode mode to `scripts/token-report.ts`
(counting text+structured as a text-channel client would, and flagging
`truncated` payloads) plus optional per-tool call counters before
deciding.

## 9. Gaps in this audit (honest unknowns)

- No per-tool usage telemetry was consulted; P11(b) rests on schema
  cost alone, not on how often agents call `pin_for`/`never_use_for`.
- Context7's ~985 tok / 2 tools is the leader's supplied figure, not
  re-measured here.
- SDK support/shape for per-tool cache hints (2026-07-28 protocol) was
  not verified against the installed SDK version; P12 needs that check.
- Client behavior on `structuredContent` vs text varies; the 2.1× wire
  factor is measured wire bytes, not a claim about any specific
  client's billed context.
- Cold-start cost (catalog load) and the SQLite-backed source latency
  (vs the jsonSource measured here) were not measured.
- Latency medians taken under parallel-agent machine load; treat
  absolute ms as ±load-sensitive, relative ordering (select/context ≫
  search) as robust.
