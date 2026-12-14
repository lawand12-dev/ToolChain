# QA sprint audit #11 — 2026-12-13

Repo: `/home/lawand/ToolChain` · HEAD `5e4f21c9`
(`5e4f21c91122c6c07adf24fc594d410b8b0d2e47`,
`docs: waves 8-11 final metrics`) at every capture in the audit window.
Method: READ-ONLY. Only file written by the auditor in the repo: this report.
No apply, no commit, no `npm run validate` (it regenerates
`generated/catalog.json`, which was read as-is; gitignored, mtime
`2026-12-13 22:32:47+03:00`, 52,942,295 bytes).
All checks are local (`tsx`/Python scripts in `/tmp/opencode/`, no external
API calls). Every check is timestamped (`+03:00` local time).

Tree state at first probe `2026-12-13T22:37:52+03:00` and unchanged at
`22:40:59+03:00` and final pre-write snapshot `2026-12-13T22:41:18+03:00`:
HEAD `5e4f21c9`; modified: `knowledge/resources/engineering-resources/curated-datasets-benchmarks/open-images.md`
(the 1 repo-search apply, uncommitted) and 3 generated index files
(`generated/indexes/catalog-index.json`, `categories.json`, `lifecycle.json`,
1 line each per `git diff --stat`); untracked:
`staging/apply-reports/repo-search-offset123.json`,
`staging/github-repo-search-offset123/`. This report adds 1 untracked file
after the final snapshot. Auditor helpers live outside the repo:
`/tmp/opencode/audit11.mts`, `/tmp/opencode/audit11.json`,
`/tmp/opencode/audit11b.mts`, `/tmp/opencode/audit11-baseline.py`,
`/tmp/opencode/audit11-baseline-classes.json`.

Load-bearing caveats:

- Check 2's pricing-**tier**-summary subcheck is vacuous **within the sample**
  (0 tier entries in the 30 sampled records). It is non-vacuous over the
  full corpus (620 tier entries, 0 violations), which is what the verdict
  rests on.
- The tier1-official-domain subcheck uses a registrable-domain heuristic
  (evidence host's eTLD+1 vs the record's `links.*` + `maintainer.url`
  domains). Two of its four sample flags are adjudicated false positives
  (below). The full-corpus heuristic count (336/6049 tier1 entries,
  dominated by `www.ycombinator.com` 95, `raw.githubusercontent.com` 63,
  `github.com` path mismatches 28) is **not** a violation count and must
  not be read as one.

## Verdict summary

| # | Check | Verdict | Evidence (one line) |
|---|-------|---------|---------------------|
| 1 | Tier recount via `classifyRecord` vs documented finals | **PASS** | thin 1359 / core+ 1867 / strict+ 1185 / elite 145 exact; 10/13 gaps exact, 3 gaps ±1 fully explained by the open-images repo-search apply |
| 2 | Integrity spot checks (seeded sample n=30 + full-corpus extensions) | **FAIL (narrow — tier1-official subcheck only)** | claims/https/pricing/dup-ids/relationships all pass (sample + full corpus); 2/47 sampled tier1 entries cite npmjs.com as `tier1_official_primary` — **MEDIUM** F1 |
| 3 | Known issues: elite 145 vs 149; accelerate claims | **PASS** | baseline 149 reconstructed exactly; 28 demoted (all via sole `evidence_not_all_tier1`), 24 promoted, net 145; `claim: "."` remnants 0 repo-wide, all 14 identifiable accelerate claims intact |
| 4 | Schema sanity + relationship targets | **PASS** | 0 records missing any of 17 required v2 fields (+3 generated extras); 0/9569 relationships point to nonexistent ids |

Hard errors: **none** (no broken references, no empty/overlong claims, no
non-https evidence URLs, no duplicate ids). One **MEDIUM** finding (F1,
evidence-tier mislabelling of registry sources, 3 currently-elite records
affected under the repo's own taxonomy) and one **LOW** info note (F2,
accelerate count 14 identifiable vs brief's 13).

---

## Check 1 — Tier recount — PASS

- Window: `2026-12-13T22:37:52+03:00` → `22:41:18+03:00`, HEAD `5e4f21c9`.
- Method: `tsx` script importing `classifyRecord` / `countPerfectTiers` /
  `countPerfectGaps` from `packages/catalog-core/src/perfect.ts:46-88,152-174`
  over `generated/catalog.json` as-is (3226 records). No validate run.
- Tier recount (exact partition): **thin 1359, core 682, strict 1040,
  elite 145**. Derived: core+ **1867**, strict+ **1185**.
  Sum check: 1359 + 1867 = 3226 ✓.

| Metric | Documented | Recount | Δ |
|--------|-----------:|--------:|--:|
| thin | 1359 | 1359 | 0 |
| core+ | 1867 | 1867 | 0 |
| strict+ | 1185 | 1185 | 0 |
| elite | 145 | 145 | 0 |

- Gap recount vs documented finals (Δ = recount − documented):

| Gap | Documented | Recount | Δ |
|-----|-----------:|--------:|--:|
| evidence_not_all_tier1 | 2343 | 2344 | **+1** |
| relationships_lt_3 | 2245 | 2245 | 0 |
| missing_docs_link | 1078 | 1078 | 0 |
| missing_tracked_majors | 920 | 920 | 0 |
| missing_license_spdx | 523 | 523 | 0 |
| missing_repo_link | 519 | 518 | **−1** |
| no_relationships | 498 | 498 | 0 |
| pricing_missing_tiers | 383 | 383 | 0 |
| evidence_lt_3 | 369 | 368 | **−1** |
| missing_spec | 194 | 194 | 0 |
| version_unpinned | 175 | 175 | 0 |
| pricing_unknown | 71 | 71 | 0 |
| missing_maintainer | 18 | 18 | 0 |

- The three ±1 deltas are exactly the repo-search apply's footprint,
  verified record-level on `resource:open-images` in the generated catalog:
  `links.repository` now `https://github.com/quiltdata/open-images`
  (removes `missing_repo_link`); evidence grew 2 → 3 with new
  `ev-003` (`tier2_registry_advisory`, github.com/quiltdata/open-images,
  claim 140 chars) (removes `evidence_lt_3`, adds
  `evidence_not_all_tier1`). Source: `open-images.md:14` (repository link)
  and `open-images.md:55-60` (ev-003). Tier unchanged (thin; remaining gaps
  `missing_license_spdx`, `pricing_unknown`, `missing_tracked_majors`,
  `relationships_lt_3`, `evidence_not_all_tier1`). No unexplained mismatch:
  documented finals are pre-apply; post-apply recount matches mechanism.

## Check 2 — Integrity spot checks — FAIL (narrow)

- Window: same as Check 1. Sample: seeded RNG `mulberry32(20261213)`,
  index = `floor(rand × 3226)`, n=30 unique, sorted by catalog index:
  `resource:aider-polyglot-benchmark`, `resource:squad`,
  `resource:windsurf-rules`, `tech:anthropic-ai-sdk`, `tech:autogen`,
  `tech:brunch`, `tech:catboost`, `tech:cmake`, `tech:dockerode`,
  `tech:extjs`, `tech:formkit-auto-animate`, `tech:heap`, `tech:lark`,
  `tech:lucia`, `tech:markdownlint`, `tech:motherduck`, `tech:numeral`,
  `tech:percona`, `tech:pkgroll`, `tech:plumbum`, `tech:pmd`,
  `tech:pyglet`, `tech:pylint`, `tech:raml`, `tech:react-pdf`,
  `tech:secretstorage`, `tech:sora`, `tech:speakeasy`, `tech:wait-on`,
  `tech:wxwidgets`. Sample tiers: thin 14 / core 5 / strict 10 / elite 1.
- **Evidence claims — PASS.** Sample: 138 evidence entries, 0 empty,
  0 >260 chars (max 248). Full corpus extension: 17,647 entries, 0 empty,
  0 >260 (max exactly 260).
- **Evidence `source_url` https — PASS.** Sample 0 violations; full corpus
  0/17,647 non-https.
- **Tier1 cites official domains — FAIL (2 genuine / 47 sampled tier1).**
  Heuristic flags 4; adjudicated:
  - False positive: `resource:squad` ev-002
    (`knowledge/resources/engineering-resources/curated-datasets-benchmarks/squad.md:61`,
    arxiv.org/abs/1606.05250) — the dataset's primary paper, labelled
    `version_scope: "paper"`; defensible tier1.
  - False positive: `tech:autogen` ev-003
    (`knowledge/resources/agent-ecosystem/agent-frameworks/autogen.md:145`,
    raw.githubusercontent.com/microsoft/autogen/…/LICENSE-CODE) — official
    repository file; registrable-domain mismatch only.
  - **Genuine: `tech:brunch` ev-003** (`knowledge/resources/foundations/build-systems/brunch.md:48`,
    www.npmjs.com/package/brunch, `tier1_official_primary`; claim itself
    reads "confirmed via npm registry").
  - **Genuine: `tech:markdownlint` ev-003** (`knowledge/resources/quality-security/linting-formatting/markdownlint.md:87-88`,
    www.npmjs.com/package/markdownlint-cli2, `tier1_official_primary`;
    claim reads "confirmed via npm registry").
  Repo taxonomy is explicit: official docs/source/releases = tier1, package
  registries (npm/PyPI/crates.io/…) = tier2
  (`docs/engineering-intelligence/04_EVIDENCE_AND_PROVENANCE_MODEL.md:63-64`;
  `docs/architecture/knowledge-repository-architecture.md:2235-2236`).
  Full-corpus extension with a registry-host set (npmjs/registry.npmjs.org/
  PyPI/crates.io/RubyGems/Hex/NuGet/Maven Central/pkg.go.dev): **89
  registry-host tier1 entries in 83 records**. Three currently-elite
  records would demote elite → strict if those entries were downgraded to
  tier2: `tech:zod` ev-001 (`knowledge/resources/application-engineering/api-protocols/zod.md:125-126`),
  `mcp:chrome-devtools-mcp` ev-005 (`knowledge/resources/agent-ecosystem/mcp-servers/chrome-devtools-mcp.md:159-160`),
  `mcp:oraios-serena` ev-005 (`knowledge/resources/agent-ecosystem/mcp-servers/oraios-serena.md:227-228`).
  → **F1 [MEDIUM]**: claims appear accurate (registries are maintainer
  distribution channels) and neither sampled record's current tier changes
  (brunch strict via other gaps; markdownlint core), but the tier label
  contradicts the repo taxonomy and overstates elite by up to 3
  (145 → 142 under a strict downgrade).
- **Pricing summaries ≤240 — PASS.** Sample: 0 pricing-summary violations
  (max sampled `pricing.summary` 151 chars); 0 tier entries in sample
  (vacuous in-sample). Full corpus: `pricing.summary` max 235, 0 >240;
  `pricing.tiers[]` 620 entries, max 239, 0 >240.
- **Duplicate ids — PASS.** Full corpus: 3226 ids, 3226 unique, 0 duplicates.
- **Relationships exist — PASS.** Sample: 60 relationships, 0 bad. Full
  corpus: 9,569 relationships, 0 targets absent from the id set,
  0 records with a bad target (see also Check 4).

## Check 3 — Known issues — PASS

### 3a. Elite 145 vs baseline 149 (tier2-demotion tradeoff) — mechanism confirmed

- Baseline reconstruction: `git archive 05989563` (`44d977fb^`, knowledge
  state before the perfect-record factory applies) extracted to
  `/tmp/opencode/audit11-baseline/`; YAML frontmatter of all 3226 records
  classified with a Python replica of `perfect.ts:46-88` (0 parse errors).
  Result reproduces the documented baseline **exactly**: thin 1886 /
  core 338 / strict 853 / elite **149**, gaps identical to
  `staging/perfect-report-2026-12-13.json` (e.g. `evidence_not_all_tier1`
  2087, `missing_tracked_majors` 2780). Replica cross-checked against the
  `tsx` recount on the current catalog (identical histograms).
- Baseline → current elite flow: **149 − 28 demoted + 24 promoted = 145** ✓.
- Mechanism is universal, not sampled: **all 28** demoted records went from
  baseline gaps `[]` to current tier `strict` with gaps exactly
  `[evidence_not_all_tier1]` (0 exceptions). Sample of 5 (sorted by id;
  non-tier1 evidence in current catalog, all `tier2_registry_advisory`):
  `mcp:filesystem` (ev-006, ev-007; registry.npmjs.org),
  `plugin:cline` (ev-005…ev-024, 20 entries; registry.npmjs.org),
  `plugin:continue` (ev-005; registry.npmjs.org),
  `plugin:oh-my-claudecode` (ev-005…ev-011, 7 entries; registry.npmjs.org),
  `resource:create-turbo` (ev-005…ev-008, 4 entries; registry.npmjs.org).
- Corroboration from the baseline top-500 list
  (`staging/perfect-report-2026-12-13.json`, 48 elite ids): 44 still elite,
  4 now strict-sole-gap (`tech:cypress`, `tech:duckdb`, `tech:e2b`,
  `tech:puppeteer` — each carrying tier2 PyPI/npm staging-draft evidence),
  0 in any other state.
- Promotions (24 vs baseline): 11 via sole `[evidence_not_all_tier1]` →
  `[]` reversal, 13 via other gaps also being fixed (tracked majors, docs
  links, relationships, evidence count, pricing tiers). Docs phrase this as
  "30 records restored to elite" (`docs/plans/perfect-record-factory.md`) —
  a restoration-event count (includes records demoted and restored within
  the window), not the net-vs-baseline promotion count (24). No
  contradiction proven; counting bases differ.
- Verdict: elite 145 < 149 is the documented tier2-evidence tradeoff,
  mechanism confirmed for every demotion. **PASS** (known tradeoff, not a
  regression introduced in this wave).

### 3b. Repaired accelerate claims — intact, 0 remnants

- Repo-wide remnant grep over `knowledge/resources` (3,235 `.md` files):
  `claim: "."`, `claim: '.'`, `"claim": "."` patterns — **0 hits**.
  Generated catalog: evidence entries with `claim == "."` — **0/17,647**
  (and 0 empty claims, Check 2).
- Identifiable accelerate-dependency evidence claims in the current
  catalog: **14 records** carry a `tech:accelerate` relationship with a
  matching evidence claim, all intact full sentences (106–206 chars, none
  truncated): tier1 pinned-tag ×4 (`tech:axolotl` ev-013,
  `tech:diffusers` ev-015, `tech:llamafactory` ev-005,
  `tech:transformers` ev-015) and tier2 staging-draft ×10
  (`tech:deepspeed` ev-014, `tech:fastchat` ev-018, `tech:lmdeploy` ev-020,
  `tech:ms-swift` ev-005, `tech:outlines` ev-020, `tech:parler-tts` ev-009,
  `tech:petals` ev-006, `tech:tensorrt-llm` ev-005, `tech:trl` ev-003,
  `tech:unsloth` ev-016). `tech:accelerate` itself: strict, sole gap
  `evidence_not_all_tier1`, 25 evidence entries.
- → **F2 [LOW, info]**: brief states 13 repaired claims; 14 identifiable
  accelerate claims exist and all 14 are intact. No repair log exists in
  the repo (`git log -S 'claim: "."'` empty, no staging/docs mention), so
  the exact repaired-13 set cannot be isolated; the extra identifiable
  claim is `tech:deepspeed` ev-014 (accelerate under extra `dev` only,
  `knowledge/resources/ai-ml/fine-tuning-training/deepspeed.md`
  ev-014 block). Remnant/intact verdict itself: **PASS**.

## Check 4 — Schema sanity — PASS

- Window: same as Check 1. Required-field set = non-optional `ResourceV2`
  fields (`packages/catalog-schema/src/types.ts:312-344`): `schema_version`,
  `id`, `record_revision`, `kind`, `name`, `summary`, `primary_category`,
  `subcategory`, `tags`, `links`, `license`, `software_status`,
  `verification`, `versions`, `fit`, `evidence`, `unknowns`.
  Missing per field over 3226 records: **0 for every field**; records with
  any missing required field: **0**.
- Generated extras (`categories`, `lifecycle`, `profile`, added by
  `normalizeV2Record`, `packages/catalog-schema/src/validate.ts:182-235`):
  missing **0** each. `schema_version` is `"2.0.0"` on all 3226 records.
- Optional-field absences (expected, corroborate gap counts):
  `maintainer` absent 18 (= `missing_maintainer` 18), `spec` absent 194
  (= `missing_spec` 194), `pricing` absent 3, `aliases` absent 38,
  `external_ids` absent 420.
- Relationships to nonexistent ids: **0 entries / 0 records** of 9,569
  (canonical id set = 3226 generated ids). Matches Check 2 full-corpus
  result.

## Findings

- **F1 [MEDIUM]** Registry sources labelled `tier1_official_primary`
  contrary to repo taxonomy (registries = tier2,
  `docs/engineering-intelligence/04_EVIDENCE_AND_PROVENANCE_MODEL.md:63-64`):
  sampled `tech:brunch` ev-003 (`brunch.md:48`), `tech:markdownlint` ev-003
  (`markdownlint.md:87-88`); full corpus 89 entries / 83 records;
  3 currently-elite records affected (`tech:zod` ev-001 `zod.md:125-126`,
  `mcp:chrome-devtools-mcp` ev-005 `chrome-devtools-mcp.md:159-160`,
  `mcp:oraios-serena` ev-005 `oraios-serena.md:227-228`).
- **F2 [LOW/info]** Accelerate-claim count: 14 identifiable intact claims
  vs brief's 13 repaired (extra: `tech:deepspeed` ev-014); remnants 0 —
  no repair log in repo to isolate the exact set.

## Counts audited

- Records classified (`tsx` + `classifyRecord`): 3226 current; 3226
  baseline replica (elite 149 exact). Demoted 28 / promoted 24.
- Evidence entries: sample 138 (47 tier1); full corpus 17,647 (6,049 tier1).
- Relationships: sample 60; full corpus 9,569. Bad targets: 0.
- Pricing: sample 30 records (0 tier entries — vacuous in-sample);
  full corpus summaries max 235, 620 tier entries max 239, 0 violations.
- Accelerate claims verified intact: 14 (remnant grep 0 over 3,235 files).
- Schema: 17 required v2 fields + 3 generated extras × 3226 records, 0 missing.
- Final tree state: HEAD `5e4f21c9`, `git diff --stat` 4 files
  (open-images.md +7/−1, 3 index files 1 line each), stable
  `22:37:52+03:00` → `22:41:18+03:00` pre-write snapshot.

---

Auditor note: no repo files edited except this report. No validate run
(would regenerate `generated/catalog.json`), no apply, no commit.
Baseline archive and all scripts/outputs kept in `/tmp/opencode/`.
