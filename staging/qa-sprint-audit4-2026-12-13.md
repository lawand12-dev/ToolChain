# QA audit #4 — sprint, read-only — 2026-12-13

Auditor: read-only subagent. No file edited except this report. No apply,
nothing committed. `npm run validate` regenerates `generated/` and
category READMEs by design (Check 1); that side effect is expected and
is not an auditor edit. Helper output kept in `/tmp/opencode/qa4_full.diff`.

HEAD at audit start and end: `9a080eb`. All timestamps `+03:00`
(`date -Is`), recorded at each check. Tree was moving (leader + drafting
agents); every check below states its own snapshot time.

## Knowledge-modified count, start/end

| Time | State |
|---|---|
| 2026-12-13T20:06:15+03:00 (start) | `git diff --name-only HEAD` 848 tracked files; knowledge-modified **842**; untracked 69 (`git ls-files --others --exclude-standard`); `git status --porcelain` 915 lines |
| 2026-12-13T20:06:57+03:00 (Check 2 snapshot) | knowledge-modified **842** |
| 2026-12-13T20:08:17+03:00 (Check 4 capture) | knowledge-modified **842**; full tracked diff md5 `7fb2293599b10f0ff3313dccd261a457` |
| 2026-12-13T20:08:45+03:00 (artifact scan) | knowledge-modified **842**; untracked 71; full tracked diff md5 identical `7fb2293599b10f0ff3313dccd261a457`; `git status --short` 916 lines |
| 2026-12-13T20:08:54+03:00 (pre-write poll) | knowledge-modified **842**; `git status --short` 916 lines; HEAD `9a080eb` |
| 2026-12-13T20:09:20+03:00 (post-write poll) | knowledge-modified still **842**, but tracked diff md5 changed to `df3eabc688bddcd3f494ea21c51eb7d0` (see post-write note below) |
| 2026-12-13T20:09:36+03:00 (post-write recheck) | knowledge-modified **842**; untracked 73 (incl. this report); tracked diff md5 `b62a9720fc91157c4e0a8004862d67e8` — tree still moving |

Knowledge-modified count is unchanged start→end (842 → 842). The tracked
diff md5 was identical at the two Check 4 polls (20:08:17 and 20:08:45,
`7fb2293599b10f0ff3313dccd261a457`) and is the snapshot all checks below
refer to. Untracked count moved 69 → 71 during the checks (73 by
20:09:36, including this report).

**Post-write tree movement (after the checks above, 20:09:20+03:00):**
`knowledge/resources/ai-ml/ai-sdks-frameworks/transformers.md` changed —
tier2 PyPI `requires` evidence entries replaced with tier1
`transformers@5.27.0` setup.py claims (`source_url`
`https://github.com/huggingface/transformers/blob/v5.27.0/setup.py`).
Tracked diff md5 changed accordingly (`df3eabc6…` at 20:09:20,
`b62a9720…` at 20:09:36; diff line count unchanged 265230, added lines
180094, token hits still 0/0/0 on the 20:09:20 capture). Mini-recheck of
that file at 20:09:36+03:00: 452 lines, 29 evidence entries (now all
`tier1_official_primary`), 0 Check-2 violations in the file. Because
`report:perfect` reads `generated/catalog.json`
(`scripts/report-perfect.ts:54`), regenerated only by `validate` (last
run 20:06:30+03:00, pre-change), the elite=122 figure in Check 3 is
stale w.r.t. this knowledge change until validate is re-run.
Re-validate/re-audit required if post-20:09:36 movement continues.

## Verdict summary

Hard errors first:

1. **Check 3 — FAIL (known tradeoff, not a schema error).** Elite count
   is **122**, against the 147 HEAD baseline (net −25 on the brief
   trajectory; §Check 3). Mechanism: appended `tier2_registry_advisory`
   evidence on formerly all-tier1 records trips `evidence_not_all_tier1`
   (`packages/catalog-core/src/perfect.ts:78-83`) and demotes
   elite → strict (`perfect.ts:85-86`). Needs a leader decision; it is
   not a validation failure.
2. **Post-check tree movement (2026-12-13T20:09:20+03:00):**
   `transformers.md` tier2→tier1 evidence replacements landed after
   Check 3 ran; tracked diff md5 changed `7fb22935…` →
   `df3eabc6…` → `b62a9720…` (20:09:36+03:00). Knowledge count still
   842; that file mini-rechecks clean (29/29 tier1, 0 violations).
   Elite 122 is stale until validate regenerates `generated/catalog.json`.
   See the post-write note in the tree-movement table.
3. **Check 2 risk flag (not a fail):** `knowledge/resources/ai-ml/ai-sdks-frameworks/litellm.md`
   is **586 lines** (>580 risk, ≤600 cap). No resource record exceeds
   600 lines. The only literal >600 line in the modified set is the
   generated category README (§Check 2), excluded from the cap by design.

No other hard errors: validate passes, zero violations in all
programmatic knowledge checks, zero token-pattern hits in added lines,
all targeted tests pass, zero tsc artifacts beside sources.

| Check | Verdict |
|---|---|
| 1. `npm run validate` | **PASS** (exit 0) |
| 2. Programmatic audit (842 modified knowledge files) | **PASS** (0 violations; 1 risk flag) |
| 3. `report:perfect` elite vs 147 baseline | **FAIL** — elite 122 (known demotion tradeoff) |
| 4. Token patterns in added lines | **PASS** (0 hits) |
| 5. Targeted tests + artifact count | **PASS** (88/88; 0 artifacts) |

## Check 1 — `npm run validate` — PASS

- Start 2026-12-13T20:06:30+03:00, end 20:06:41+03:00, exit **0**.
- Output: `Built 3226 canonical resources + 31 problem playbooks ->
  generated/catalog.json, generated/indexes/ (8 indexes), CATALOG.md,
  and 9 category READMEs`; `Reference, taxonomy, duplicate, redirect,
  collection, and security checks OK for 3226 records`. No `INVALID`
  lines. 52 non-failing duplicate-repository warnings (pre-existing
  monorepo-sharing pattern, e.g. `tech:aider` / `resource:aider-polyglot-benchmark`
  sharing `https://github.com/aider-ai/aider`).
- Knowledge-modified count before this run: 842 (§start table).
- Validate regenerates `generated/` (catalog, indexes, `CATALOG.md`,
  category READMEs). Expected per brief; not counted as auditor edits.

## Check 2 — Programmatic audit of modified knowledge files — PASS

- Run window 2026-12-13T20:06:57+03:00 → 20:07:51+03:00, snapshot =
  `git diff --name-only HEAD` filtered to `knowledge/*.md`: **842 files**.
- Method: YAML-frontmatter parse of every snapshot file (PyYAML).
  Catalog-id set = all frontmatter `id`s across all on-disk
  `knowledge/**/*.md` (3280 files → **3226 ids**, 0 id parse errors).
  Tier enum: `tier1_official_primary`, `tier2_registry_advisory`,
  `tier3_independent_audit`, `tier4_community_unverified`
  (`packages/catalog-schema/src/types.ts:25-29`).
  Tier shape: `{name, price_usd_month, summary}`
  (`packages/catalog-schema/src/types.ts:98`).

Counts (all entries in snapshot files, not only added lines):

- Files: **842** = 838 resource records with frontmatter + 4 generated
  category READMEs with no frontmatter (`application-engineering`,
  `data-systems`, `foundations`, `infrastructure-ops`; each begins
  `<!-- GENERATED BY scripts/build-catalog.ts. DO NOT EDIT MANUALLY. -->`).
  Parse failures among records: **0**.
- Evidence entries: **8003** in 838 files — failures **0**:
  `source_tier` outside enum 0; `id` not matching `^ev-\d+$` 0;
  duplicate `id` within a file 0; `claim` >260 chars (or non-string) 0;
  `source_url` not starting `https://` 0.
- Pricing: 838 files carry `pricing`; `pricing.summary` checked in 837,
  >240 chars: **0**. Tier entries: **177** in 53 files — shape failures
  **0** (every entry has exactly keys `name`, `price_usd_month`,
  `summary`; name/summary non-empty strings; price numeric or null;
  tier `summary` >240 chars: **0**).
- `links.documentation`: 601 non-null of 838 records — non-https: **0**.
- Relationships: **5258** entries in 694 files — `target_id` absent from
  the catalog-id set: **0**; duplicated `(target_id, relation)` pair
  within a record: **0**.
- Line counts (snapshot files): no resource record >600. Risk
  (>580, ≤600): `knowledge/resources/ai-ml/ai-sdks-frameworks/litellm.md`
  **586 lines** (HEAD: 100 lines; `+488/-2`). Next largest:
  `vllm.md` 526, `google-cloud-aiplatform.md` 490.
  Literal >600 in snapshot: only
  `knowledge/resources/application-engineering/README.md` (**1064 lines**,
  unchanged vs HEAD — `git show HEAD:` also 1064; diff is 3+/3− generated
  lines). It is excluded from the cap by design:
  `walkResourceFiles` skips `README.md` (`scripts/build-catalog.ts:138`),
  cap `MAX_LINES = 600` at `scripts/build-catalog.ts:46`, applied at
  `scripts/build-catalog.ts:494`. Recorded as exempt, not a failure.

Sample file:line evidence (final tree, this audit):

- `knowledge/resources/agent-ecosystem/agent-browsers/agentweb.md:99`
  `- id: ev-004`; `:102` `source_tier: tier2_registry_advisory`;
  `:108` next tier2 entry.
- `knowledge/resources/agent-ecosystem/mcp-servers/filesystem.md:165`
  first `source_tier: tier2_registry_advisory`.
- `knowledge/resources/application-engineering/fullstack-frameworks/nextjs.md:168`
  first `source_tier: tier2_registry_advisory`.
- `knowledge/resources/quality-security/testing-frameworks/vitest.md:137-167`
  tier1 `source_tier` lines; `:173` first appended tier2 line (see Check 3).
- `knowledge/resources/infrastructure-ops/secrets-config/passbolt.md:34`
  `tiers:`; `knowledge/resources/infrastructure-ops/cloud-hosting/appwrite.md:34`
  `tiers:`; `knowledge/resources/infrastructure-ops/networking-edge/ngrok.md:32`
  `tiers:`.
- `knowledge/resources/ai-ml/ai-sdks-frameworks/litellm.md:21` inline
  `pricing: {model: "open_source_free", ...}`; file total 586 lines (risk).

Cross-check: Check 2 totals (842 files, 8003 evidence, 177 tiers, 5258
relationships, 601 doc links, litellm 586) are identical to the final
842-file pass recorded in `staging/qa-sprint-audit3-2026-12-13.md`
(§Check 2), consistent with the unchanged tracked-diff md5.

## Check 3 — `npm run report:perfect` elite trajectory — FAIL (known tradeoff)

- Run 2026-12-13T20:08:06+03:00 → 20:08:07+03:00, exit **0**,
  knowledge-modified 842, HEAD `9a080eb`. Verbatim tiers lines:

  ```
  records 3226 as of 2026-12-13
  tiers thin 1375 core+ 1851 strict+ 1170 elite 122
  ```

- Elite trajectory (brief-supplied baseline/intermediates; current leg
  measured this audit): **147 baseline → 142 (audit) → 136 post-tier1 →
  122 → current 122**. Current elite = **122**, i.e. −25 vs the 147
  baseline, and unchanged from audit #3's final 842-file snapshot
  (`staging/qa-sprint-audit3-2026-12-13.md` §Check 3: elite 122 at
  20:05:43+03:00; its interim snapshots were 132 @682 files,
  136 @686 files post-tier1, 122 @842 files).
- Demotion mechanism: elite requires strict-plus (all elite gaps absent)
  **and** every evidence entry `source_tier === "tier1_official_primary"`
  (`packages/catalog-core/src/perfect.ts:78-83` pushes
  `evidence_not_all_tier1` otherwise; `perfect.ts:85-86` then lands the
  record at `strict`). Appending even one tier2 staging-draft evidence
  entry to a formerly all-tier1 record therefore demotes it
  elite → strict by construction, with no other change needed.
- In-run illustration (verbatim from this run's top targets):
  `#2 tech:vitest tier=strict score=17 gaps=evidence_not_all_tier1` —
  vitest has tier1 lines at `vitest.md:137-167` but appended tier2
  lines from `vitest.md:173` onward. Same pattern at
  `filesystem.md:165` and `nextjs.md:168` (tier2 samples, §Check 2).
- Staleness: this run (20:08:06+03:00) predates the 20:09:20+03:00
  `transformers.md` tier1 replacements (tree-movement table, post-write
  note). `report:perfect` reads `generated/catalog.json`
  (`scripts/report-perfect.ts:54`); that file was last regenerated by
  validate at 20:06:30+03:00. Elite may rise on re-validate; 122 is the
  count for the generated snapshot as audited.
- The 147 baseline itself was reconstructed in audit #3 by classifying
  all 3226 HEAD records (not recomputed in audit #4). Verdict stands:
  **122 < 147 = FAIL against the baseline**, classified as a known
  tradeoff requiring a leader decision (accept elite→strict for
  tier2-evidence records, or change the elite rule), not as a
  schema/validation error.

## Check 4 — Token patterns in added lines — PASS

- Capture 2026-12-13T20:08:17+03:00 (knowledge-modified 842):
  full `git diff -U0 HEAD` = 265230 lines, md5
  `7fb2293599b10f0ff3313dccd261a457` (identical md5 re-polled at
  20:08:45+03:00). Added lines (excluding `+++` headers): full diff
  **180094**; knowledge-only diff (`git diff -U0 HEAD -- knowledge/`,
  52706 lines) **46854**.
- Hits in added lines (full diff; knowledge-only identical):

  | Pattern | Hits |
  |---|---|
  | `gho_[A-Za-z0-9]{20,}` | **0** |
  | `sk-proj-` | **0** |
  | `AKIA[0-9A-Z]{16}` | **0** |

- Raw-substring controls also 0: `gho_`, `sk-proj`, `AKIA` in added lines.
- Scope note: added lines are tracked-diff additions vs HEAD; untracked
  files are not part of a diff. Untracked content at scan time was
  12 `*.ts` + 43 `*.json` + 16 `*.md` (71 files, §Check 5) — no token
  check was run over untracked file bodies in this check.

## Check 5 — Targeted tests + tsc artifact count — PASS

- Combined run 2026-12-13T20:08:22+03:00 → 20:08:24+03:00
  (knowledge-modified 842):
  `npx vitest run scripts/apply-staging-drafts.test.ts scripts/draft-github-homepage-docs.test.ts scripts/draft-pypi-dependency-edges.test.ts scripts/draft-dependency-edges-ext.test.ts scripts/draft-other-tracked.test.ts scripts/draft-crates-versions.test.ts scripts/draft-github-latest.test.ts`
  — exit **0**, `Test Files 7 passed (7)`, `Tests 88 passed (88)`.
- Per-file runs 20:08:27+03:00 → 20:08:37+03:00 (identical totals,
  sum 17+10+17+10+16+8+10 = 88):

  | File | Result |
  |---|---|
  | `scripts/apply-staging-drafts.test.ts` | 17 passed (17) |
  | `scripts/draft-github-homepage-docs.test.ts` | 10 passed (10) |
  | `scripts/draft-pypi-dependency-edges.test.ts` | 17 passed (17) |
  | `scripts/draft-dependency-edges-ext.test.ts` | 10 passed (10) |
  | `scripts/draft-other-tracked.test.ts` | 16 passed (16) |
  | `scripts/draft-crates-versions.test.ts` | 8 passed (8) |
  | `scripts/draft-github-latest.test.ts` | 10 passed (10) |

- tsc artifacts beside sources (report only), scan
  2026-12-13T20:08:43+03:00: untracked files total 71
  (43 `*.json`, 16 `*.md`, 12 `*.ts`); untracked `*.js`/`*.d.ts`/`*.map`
  beside a same-stem `.ts`/`.tsx` source: **0**. Filesystem-wide
  supplementary scan (excluding `node_modules/`, `dist/`, `coverage/`,
  `.git/`, `.next/`, `build/`): `*.js`/`*.d.ts`/`*.map` with a
  same-stem `.ts`/`.tsx` sibling anywhere: **0**. Nothing deleted.

## Counts audited

- Validate: 1 run, exit 0, 3226 records, 52 non-failing warnings.
- Knowledge files audited: 842 (838 records + 4 generated READMEs);
  evidence entries 8003; pricing tiers 177; pricing summaries checked
  837; documentation links 601; relationships 5258; catalog ids 3226.
- Elite: current 122 (verbatim tiers line, §Check 3) vs 147 baseline.
- Diff greps: 180094 added lines (full), 46854 (knowledge); token
  pattern hits 0/0/0.
- Tests: 88 passed across 7 files (1 combined + 7 per-file runs).
- Artifacts beside sources: 0 (untracked and filesystem scans).
- Knowledge-modified: 842 at start (20:06:15+03:00) and 842 at end
  (20:08:54+03:00 pre-write poll; still 842 at 20:09:36+03:00 post-write
  recheck); HEAD `9a080eb` throughout. Tracked diff md5
  `7fb2293599b10f0ff3313dccd261a457` for all check snapshots; changed
  after 20:09:20+03:00 (`transformers.md`, §tree table) — re-audit if
  movement continues past 20:09:36+03:00.
