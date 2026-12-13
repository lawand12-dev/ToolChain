# Catalog build + search speed audit — 2026-12-13

Research/measurement only. No code changed. One pass per measurement, sequential.

## TL;DR

- **Full catalog chain today: ~29s of stage time (measured per stage, summed)**, likely
  ~31–34s as `npm run build:catalog` once npm/npx launcher overhead is added. Not 3+ minutes.
- **Top bottleneck: `scripts/build-sqlite.mjs` at 14.75s (50% of measured chain)** — it builds
  every INSERT as an escaped SQL _string_, holds all of them in one in-memory array, then
  `db.exec()`s each statement (parse-per-statement), with indexes and FK checks live during load.
- **Second structural waste: five separate Node processes each re-parse the same 44MB
  pretty-printed `generated/catalog.json`** (build-sqlite, site-data, static-site, llms-txt,
  plus the writer), each peaking ~440–460MB RSS.
- **Search is not the problem.** Cold CLI search (fresh process): **0.72s**. MCP stdio
  initialize-only smoke: **0.98s** — but that includes an eager parse of all 3,226 records at
  server startup (~194MB RSS per server instance, before any tool call).
- **Honest 10x:** a clean full build getting 10x (29s → 3s) is not credible from tuning alone;
  ~3x (→ ~9–10s) is. 10x _is_ realistic for the **contributor edit loop** (incremental,
  hash-keyed rebuild: one edited record → ~2–3s) and for **end users** (prebuilt
  `catalog.sqlite` download already exists; install-to-first-search is then download-bound,
  not build-bound).

## Method and caveats

- Machine: this Ubuntu laptop, 5GB RAM, 8 cores, swap partially used (~1.3GB) at measure time.
- **Other agents were running concurrently** (their untracked scripts were in the tree).
  Treat every number as contention-inflated, roughly ±30%. Stage _ordering_ is robust;
  exact values will be better on an idle machine.
- Each stage timed **once**, sequentially, with `/usr/bin/time -v`. The full
  `npm run build:catalog` was **not** run as one command (per audit instructions);
  the chain total below is the sum of its six stages plus an overhead allowance.
- `build-sqlite.mjs` was timed writing to `/tmp/opencode/catalog-audit.sqlite`
  (its argv[3] output parameter) so the live `generated/catalog.sqlite` other
  processes may hold open was not clobbered. Output size identical (81MB).
- Stage 1–2 timings include cold `npx tsx` startup (not isolated).
- After timing, tracked outputs (`CATALOG.md`, category READMEs) were verified
  unchanged: the build is deterministic (`SOURCE_DATE_EPOCH`/git-log timestamp),
  and `knowledge/` HEAD (2026-12-12 22:29) matches the previous build.

## Measured timings (single pass each)

| #   | Stage (from `package.json:32`, in chain order)                   |       Wall | Max RSS | Output                                                                            |
| --- | ---------------------------------------------------------------- | ---------: | ------: | --------------------------------------------------------------------------------- |
| 1   | `npx tsx scripts/build-catalog.ts`                               |      6.30s |   437MB | 3,226 records + 31 playbooks; catalog.json + 8 indexes + 3,227 per-resource JSONs |
| 2   | `npx tsx scripts/build-sqlite.mjs`                               | **14.75s** |   445MB | 81MB sqlite, 3,226 FTS5 rows, 21 redirects, 37 collections, 31 playbooks          |
| 3   | `node scripts/build-site-data.js`                                |      3.38s |   449MB | site-data/catalog.json (records embedded a 2nd time)                              |
| 4   | `node scripts/build-static-site.js`                              |      3.17s |   434MB | 3,226 HTML pages + index                                                          |
| 5   | `node scripts/build-downloads.js`                                |      0.75s |   169MB | copies ~125MB to dated downloads dir + SHA256                                     |
| 6   | `node scripts/build-llms-txt.js`                                 |      1.06s |   227MB | llms.txt + llms-full.txt                                                          |
|     | **Sum of stages**                                                | **29.41s** |         | full `build:catalog` ≈ 31–34s (estimate, incl. launchers)                         |
| 7   | CLI search, cold process (`search postgres database -n 5`)       |      0.72s |   113MB | plain-token query → FTS subset path                                               |
| 8   | MCP stdio smoke (`scripts/smoke-mcp-stdio.mjs`, initialize only) |      0.98s |   194MB | includes eager all-records parse (see below)                                      |

## Artifact sizes (`generated/`, 125MB total)

| Artifact                        | Size | Note                                                                                                                         |
| ------------------------------- | ---: | ---------------------------------------------------------------------------------------------------------------------------- |
| `catalog.sqlite`                | 81MB | body stored ~3×: `resources.body`, embedded `_body` in `resources.json`, `sections` slices, plus contentful FTS5 shadow copy |
| `catalog.json`                  | 44MB | pretty-printed (2-space); re-parsed by 4 later stages                                                                        |
| `resources/*.json`              | 42MB | 3,227 per-record files; **all rewritten every build**                                                                        |
| `indexes/`                      | 20MB | dominated by `catalog-lite.json` 13MB (minified)                                                                             |
| `knowledge/resources/` (source) | 28MB | 3,226 `.md` files, ~8KB average                                                                                              |

## Where the time goes (by code reading)

### Stage 1 — `scripts/build-catalog.ts` (566 lines, 6.30s)

- **Full reread + revalidate every build, no cache anywhere.** The main loop
  (`build-catalog.ts:492–521`) walks all 3,226 files (`walkResourceFiles`, :130),
  `readFileSync` + `yaml.load` (`readFrontmatter`, :84–95 — note it also `split("\n")`s
  the whole file just to count lines, and `Buffer.byteLength`s it), Ajv-validates every
  record (`validateResourceV2`, :497; validators are compiled once at module load in
  `packages/catalog-schema/src/validate.ts:17,48`, so this is per-record schema-walk cost,
  not compile cost), extracts sections by re-splitting the body (`extractSections`, :104),
  normalizes, and re-reads version-snapshot files (`loadVersionSnapshots`, :147).
  Everything is synchronous and sequential — no parallelism, no mtime/hash shortcut.
- **Output writing is volume-heavy and unconditional:**
  - `catalog.json` pretty-printed with `JSON.stringify(..., null, 2)` (:556) → 44MB.
  - `writeIndexes` (:259–445) writes 8 indexes **plus one `writeFileSync` per record**
    into `generated/resources/` (:339–344) — 3,227 small-file writes, every build,
    changed or not.
  - Category READMEs + root `CATALOG.md` rewritten every build (tracked files;
    deterministic timestamp at :54–74 keeps them byte-identical when inputs don't change).
- Cost split inside the 6.30s was not instrumented (single-pass rule); by code shape the
  likely order is: YAML+Ajv CPU ≈ output stringify/writes > sync file reads. 28MB of
  reads is not the constraint; per-file overhead and validation are.

### Stage 2 — `scripts/build-sqlite.mjs` (88 lines, 14.75s) ← bottleneck

- `rmSync(OUT)` then **rebuild from scratch, always** (:31). No incremental path exists.
- Parses the 44MB pretty JSON (:28), then for every record generates SQL _strings_:
  `insertsForRecord` (`packages/catalog-store-sqlite/src/sql.ts:141–220`) escapes every
  field via `sqlString` (:131), `JSON.stringify`s the whole record again for the `json`
  column (:158), plus per-evidence/compat/section/snapshot statements. The `stmts` array
  (`build-sqlite.mjs:43–44`) accumulates **all** statement text in memory before execution.
- Execution is one transaction (`BEGIN`…`COMMIT`, :74–76 — good), but each statement goes
  through `db.exec(sql)`, i.e. **SQLite re-parses tens of thousands of INSERT strings**.
  No prepared statements, no bound parameters.
- **Indexes are created by the migrations before the data load** (`sql.ts:117–128`,
  `migrations/sqlite/001…004`), so every insert maintains ~10 indexes + FK checks
  (`PRAGMA foreign_keys = ON`, :34) incrementally. Classic bulk-load mistake; indexes
  after load is the standard fix.
- No pragmas tuned: default journal mode (`delete`), `synchronous=FULL`, default 2MB
  page cache. For a regenerable throwaway snapshot, journal/sync are pure cost.
- FTS populate (`FTS_POPULATE_SQL`, `sql.ts:293–296`) is a single
  `INSERT … SELECT` with a correlated `group_concat` subquery per row — acceptable,
  but the FTS5 table is **contentful** (`USING fts5(name, summary, body, categories)`,
  `sql.ts:128`): the full text lives twice (table + FTS index). External-content FTS5
  would store only the index over `resources` columns.

### Stages 3–6 — downstream re-parsers (7.36s combined)

`build:catalog` (`package.json:32`) is six sequential Node processes. Stages 2, 3, 4, 6
each independently `JSON.parse` the same 44MB pretty `catalog.json` into a fresh object
graph (~440–460MB RSS each; stages 3 and 4 are 3.38s/3.17s mostly for parse + re-stringify).
`build-static-site.js` additionally `rmSync`s its output dir and writes 3,226 HTML files
(:124–138). `build-downloads.js` copies 125MB and SHA256s both large files (0.75s — cheap,
page-cache friendly). None of these stages can skip work when inputs are unchanged.

### Search path (`catalog-core` + `catalog-store-sqlite`)

- **SQLite plain-token path (what CLI search measured, 0.72s cold):**
  `ftsSubsetRecords` (`store.ts:421–445`) unions FTS5 bm25 ids (`searchFts`, :325–340)
  with a `json LIKE '%segment%'` supplement (`jsonSubstringIds`, :387–404) — a
  **full scan of the 44MB `json` column** per distinct query (cached per DB handle after
  first use, :388–392). The supplement exists because FTS only indexes
  name/summary/body/categories, while core candidates also match aliases, tags,
  subcategory, fit text, external_ids. Only subset records are then JSON-parsed
  (`getResource`, cached per handle :132–155), gated/ranked by the shared core pipeline.
- **Fallback full-scan path:** symbol queries (`C++`), scoped names (`@angular/core`),
  facets, `compatibleWith` filters, and zero-FTS-hit queries call `allRecords`
  (`store.ts:121–130`): `SELECT json … ORDER BY id` + JSON.parse of all 3,226 rows on
  first use per handle. In a one-shot CLI process that is pure added latency; in the
  long-lived MCP server it is paid once and cached (including per-record `preparedRecord`
  lowercased haystacks in `rank.ts:35–86`, another ~tens of MB).
- `rankResources` (`rank.ts:139–279`) does a doc-frequency pass plus a scoring pass,
  substring-testing every token against ~9 fields per record (`containsQueryTerm`);
  zero-hit queries additionally re-run with synonym expansion (:268–278). Fine at
  subset scale (≤1,000); at full-catalog scale it scans ~28MB of body text per token —
  acceptable but strictly worse than the FTS path. `candidateRecords` (`search.ts:164–174`)
  narrows via a WeakMap-cached inverted index keyed on array identity — effective for the
  long-lived server, rebuilt per subset array.
- `openCatalog` (`store.ts:84–91`) sets **no pragmas**: no `cache_size`, no `mmap_size`.
  For the MCP server (81MB read-only DB, repeated queries) `mmap_size` + a ~64MB page
  cache would make warm queries OS-cache-independent.

### MCP startup (0.98s, 194MB — initialize only, no tool call)

`apps/mcp-server/src/server.ts:33` → `sqliteSource` (`source-sqlite.ts:27–35`) **eagerly**
calls `allRecords(c)` at construction, plus taxonomy, collections, playbooks, redirects —
i.e. every server spawn pays a full 3,226-record JSON parse before `connect()` (:25),
even though most tools then use the FTS-subset or by-id paths that never needed them.
On this 5GB machine with parallel agents, idle MCP servers at ~194MB RSS each are a real
capacity tax (≈1.2GB for six). The 0.98s smoke cannot separate SDK-load vs parse cost
(single pass), but `allRecords` is the only catalog-scale work in the startup path.

## Ranked proposals

Gains are against the measured baselines above. "Expected" = engineering estimate from
code shape, not measured.

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Expected gain                                                                                                                              | Confidence / cost                                                                                                                                            |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **SQLite bulk-load fixes**: prepared statements with bound params (kill `sqlString` + giant `stmts` array + parse-per-`exec`); create indexes **after** load; `PRAGMA journal_mode=OFF` (or MEMORY), `synchronous=OFF`, `cache_size=-64000`, larger `page_size` set pre-schema. All safe: output is a regenerable snapshot.                                                                                                                                                                             | Stage 2: 14.75s → **3–5s** (~3–4x). Removes the single biggest block (50% of chain).                                                       | High. Small, localized change in `build-sqlite.mjs` + `sql.ts`.                                                                                              |
| 2   | **Single-parse downstream**: fold site-data/static-site/llms-txt (and downloads copy/hash) into one process fed by the already-parsed records (or one shared parse), instead of 3 extra 44MB `JSON.parse`s at ~450MB RSS each. Optionally emit `catalog.json` minified (like `catalog-lite`, 13MB) to shrink every downstream parse/read.                                                                                                                                                               | Stages 3+4+6: 7.6s → ~2–3s; peak RSS churn down ~3×450MB-processes. Combined with #1: chain → ~12s.                                        | High. Mechanical refactor.                                                                                                                                   |
| 3   | **Incremental build keyed by content hash** (the contributor-loop 10x): cache per-file parse+validate+normalize output keyed by `sha256(file)` + schema/taxonomy/redirects/brand-icons version. Unchanged files skip YAML+Ajv+normalize; unchanged outputs (per-resource JSONs, indexes, sqlite, site pages) are not rewritten; skip sqlite/static/downloads entirely when `catalog.json` hash is unchanged.                                                                                            | Edit-one-record loop: 29s → **~2–3s** (mostly sqlite no-op check + changed-file work). Clean build: unchanged (~29s, or ~12s with #1+#2).  | Medium-high. Needs careful cache invalidation (global inputs hashed in). This is where "10x" honestly lives.                                                 |
| 4   | **Parallel parse/validate with a hard worker cap**: `worker_threads` over the 3,226 files, cap = `min(4, cpus−2)` normally but **2 on ≤8GB machines** (this laptop class; each worker ~100MB RSS → uncapped `os.cpus()` workers on a shared 5GB box with other agents risks OOM/swap thrash). Env-overridable.                                                                                                                                                                                          | Stage 1: 6.30s → ~2–3s at cap 2–4. Not 10x; YAML/Ajv are the parallelizable CPU.                                                           | Medium. Only worth it after #3 (incremental makes most files skip work anyway; parallelism then matters mainly for clean builds/CI).                         |
| 5   | **Incremental SQLite** (proper version of #3's sqlite step): upsert changed ids (delete child rows + FTS entry, re-insert), delete removed ids, one transaction. Pair with **FTS5 external-content** (`content='resources'`) so FTS tracks the base table and the ~15–25MB duplicated FTS text copy disappears.                                                                                                                                                                                         | Stage 2 on 1-record change: 14.75s → <1s. Full rebuild also faster (no FTS populate pass; smaller DB).                                     | Medium. Correctness risk around child tables/FTS 'delete' commands — needs parity tests (the repo already has `parity.test.ts` infrastructure). Do after #1. |
| 6   | **Lazy MCP source**: don't call `allRecords()` in `sqliteSource` construction (`source-sqlite.ts:29`); load on first tool that needs the full set, keep per-handle cache. Same for taxonomy/collections/playbooks list loads where a by-id/list query exists.                                                                                                                                                                                                                                           | MCP startup 0.98s → ~0.3–0.5s (estimate; parse portion not isolated); idle RSS 194MB → ~80MB per instance. First full-scan tool pays once. | High benefit/cost. Verify no tool assumes `source.records` pre-populated at registration.                                                                    |
| 7   | **Kill the JSON-LIKE supplement**: add aliases/tags/subcategory/fit/external_ids as extra FTS5 columns (or a second FTS table) so FTS alone is a superset of core candidates; drop the per-query 44MB `LIKE` scan (`store.ts:387–404`). Add `cache_size`/`mmap_size` pragmas in `openCatalog` for server handles.                                                                                                                                                                                       | Cold CLI search 0.72s → ~0.5s (startup-bound floor); warm MCP queries avoid a 44MB scan per novel query.                                   | Medium-high. Must preserve exact candidate-set parity (existing tests cover this contract).                                                                  |
| 8   | **Watch mode for contributors** (`fs.watch` on `knowledge/`, debounced, running #3+#5): no full-chain rerun per keystroke-save.                                                                                                                                                                                                                                                                                                                                                                         | Human loop latency ≈ incremental rebuild time; saves _rerunning_ 29s manually, doesn't speed one rebuild.                                  | Depends on #3/#5. Without them, watch-on-full-build still burns 29s + ~450MB per stage — worse than manual on this machine. Ship last.                       |
| 9   | **Prebuilt artifacts for users (mostly already done)**: dated downloads + SHA256 exist (`build-downloads.js`); CLI `update` fetches `downloads/latest/catalog.sqlite` (`apps/catalog-cli/src/index.ts:1020`); MCP/CLI already fall back to a `catalog.sqlite` sitting next to `dist/` (`apps/mcp-server/src/index.ts:12`). Remaining gap: actually bundle or auto-fetch that file in the published packages so `npx` users do zero build (tradeoff: +81MB package/download size, or a first-run fetch). | User install-to-first-search: 29s build → download time only.                                                                              | Already-built plumbing; packaging decision, not perf work. **Do not spend build-speed effort for end users — they should never build.**                      |

### What 10x would actually require

- **Clean full build 29s → 3s: not credible.** Even #1+#2+#4 stacked land around
  ~8–10s (~3x). The remaining floor is YAML/Ajv over 3,226 files, ~400MB of output
  writes, and FTS index construction.
- **Contributor edit loop → 10x: credible** via #3 (+#5): hash-skip unchanged work,
  rewrite only changed outputs. 29s → ~2–3s for a one-record edit.
- **End-user setup → effectively 10x+: already available** via prebuilt
  `catalog.sqlite` (#9); the work is packaging/distribution, not speed.

## Risks / constraints for this machine class

- Every full-build stage peaks **~440–460MB RSS** (44MB pretty JSON → object graph).
  Sequential is fine on 5GB; **never parallelize stages**, and cap any future worker
  pool at 2 here (see #4). A minified or NDJSON intermediate would cut both parse time
  and peak RSS materially.
- `generated/catalog.json` pretty-printing is bought back 4× downstream; if any
  consumer needs pretty JSON, generate it once at the end from the minified form,
  not as the inter-stage interchange format.
- Any incremental scheme (#3/#5) must include global inputs in the cache key
  (taxonomy, redirects, brand-icons, collections, playbooks, schema version,
  validator version) or it will silently serve stale indexes — the failure mode is
  wrong answers, not crashes.

## Key files referenced

- `package.json:32` — `build:catalog` chain (6 sequential processes)
- `scripts/build-catalog.ts` — :84 frontmatter/YAML, :492 main loop, :556 pretty output, :339 per-resource writes
- `scripts/build-sqlite.mjs` — :28 parse, :31 rm+rebuild, :43 stmts array, :74 exec-per-statement, :78 FTS populate
- `packages/catalog-store-sqlite/src/sql.ts` — :117 indexes pre-load, :128 contentful FTS5, :131 string escaping, :293 FTS populate SQL
- `packages/catalog-store-sqlite/src/store.ts` — :84 open (no pragmas), :121 allRecords, :387 LIKE supplement, :421 FTS subset
- `packages/catalog-core/src/search.ts` / `rank.ts` — :164 candidate index, :35 preparedRecord, :139 ranking
- `apps/mcp-server/src/source-sqlite.ts:29` — eager `allRecords` at startup; `scripts/smoke-mcp-stdio.mjs` — initialize-only
- `scripts/build-downloads.js`, `apps/catalog-cli/src/index.ts:1020` — prebuilt download/update path
