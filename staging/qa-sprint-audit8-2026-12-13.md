# QA sprint audit #8 — 2026-12-13

Repo: `/home/lawand/ToolChain` · HEAD `006d6aa` (`docs: wave 7 final metrics`) throughout all checks.
Method: READ-ONLY. Only file written by auditor: this report. No apply, no commit.
Tree moving: every check timestamped (UTC). Tree was already dirty at first probe
`2026-12-13T17:57:06Z` (172 status lines: 156 modified tracked + 16 untracked;
152 modified knowledge files vs HEAD). Counts were stable at every snapshot in the
audit window (knowledge diff 152 at `17:57:16Z`, `17:57:36Z`, `17:58:46Z`, `17:58:55Z`,
`17:59:07Z`, `17:59:11Z`); HEAD never moved.
Final pre-write snapshot `2026-12-13T17:59:11Z`: 172 status lines (156 modified,
16 untracked), 152 modified knowledge files, diffstat `156 files changed, 1638
insertions(+), 172 deletions(-)`. This report itself adds 1 untracked file after
that snapshot.

## Verdict summary

| # | Check | Verdict | Evidence (one line) |
|---|-------|---------|---------------------|
| 1 | `npm run validate` | **PASS** | exit `0`; 3226 records; reference/taxonomy/duplicate/redirect/collection/security checks OK |
| 2 | Programmatic audit, modified knowledge files vs HEAD | **PASS (records)** / FLAG+EXEMPT noted | 152 files = 151 records + 1 generated README; 864 evidence / 13 pricing tiers / 92 docs / 369 relationships, all violations `0`; generated README literal >49152B but exempt by design (HEAD same size) |
| 3 | `npm run report:perfect --silent` tiers line | **PASS** (value recorded) | verbatim: `tiers thin 1369 core+ 1857 strict+ 1180 elite 135` |
| 4 | Token patterns in added lines (`git diff -U0`) | **PASS** | `gho_…{20,}` 0, `sk-proj-` 0, `AKIA[0-9A-Z]{16}` 0; total 0 over 1638 added lines |
| 5 | Vitest (9 named files) + untracked JS beside TS | **PASS** | 9 files present, 120 tests passed; untracked total 16, untracked `*.js`/`*.d.ts`/`*.map` 0, beside TS 0 |

Hard errors: **none** in records. One literal-scope flag (generated category README
over the byte cap, exempt by design, HEAD same) is detailed under Check 2 — not a
record hard error.

---

## Check 1 — `npm run validate` — PASS

- Window: `2026-12-13T17:57:18Z` → `2026-12-13T17:57:25Z`, HEAD `006d6aa`.
- Exit code: **0**.
- Output (decisive lines, verbatim):

  ```
  Built 3226 canonical resources + 31 problem playbooks -> generated/catalog.json, generated/indexes/ (8 indexes), CATALOG.md, and 9 category READMEs
  Reference, taxonomy, duplicate, redirect, collection, and security checks OK for 3226 records
  ```

- Non-failing note: 53 duplicate-repository warnings printed (script labels them non-failing).
- Side effect: `build-catalog` regenerated `generated/` outputs and category READMEs
  by design. Diff count was unchanged before/after the run (156 files vs HEAD at
  both `17:57:16Z` and post-run snapshots; 152 of them knowledge files).

## Check 2 — Programmatic audit over `git diff --name-only HEAD -- knowledge/` — PASS (records)

- Window: `2026-12-13T17:57:36Z` → `2026-12-13T17:58:24Z` (record-maxima recheck
  `2026-12-13T17:58:46Z`, same 152-file set), HEAD `006d6aa`.
- Scope: **152** modified knowledge files vs HEAD, all status `M`:
  **151** record `.md` files with YAML frontmatter + **1** generated category
  README with no frontmatter (`knowledge/resources/agent-ecosystem/README.md`),
  counted separately as non-record (see EXEMPT below).
- Canonical id set: all frontmatter `id`s across on-disk `knowledge/**/*.md` = **3226 ids**
  (matches Check 1 record count). Built for the relationships existence rule.
- Tier enum used: `tier1_official_primary`, `tier2_registry_advisory`,
  `tier3_independent_audit`, `tier4_community_unverified`.
- Rule results (over the 151 record files):
  - Evidence entries checked: **864**. Violations 0 each: `source_tier` outside enum;
    `id` not matching `^ev-\d+$`; duplicate `id` within a file; `claim` >260 chars;
    `source_url` not starting `https://`; missing id/claim/source_url/source_tier.
    Tier distribution: `tier1_official_primary` 174, `tier2_registry_advisory` 690,
    `tier3_independent_audit` 0, `tier4_community_unverified` 0.
    Max claim: **259** chars (`knowledge/resources/ai-ml/multimodal-generation/av.md:ev-007`).
  - `pricing.tiers` entries checked: **13**. Violations 0: entry keys not exactly
    `{name, price_usd_month, summary}`; tier `summary` >240 chars.
    Max tier summary: **178** chars (`knowledge/resources/application-engineering/api-protocols/buf.md` tier[1] Teams).
  - `links.documentation`: present in **92** records, absent in **59** (92+59=151) — non-https **0**.
  - Relationships entries checked: **369**. Violations 0: `target_id` absent from the
    3226-id set; duplicated `(target_id, relation)` pair within a file.
  - Size caps (records): files >600 lines **0**; files >49152 bytes **0**;
    FLAG (>580, ≤600 lines) **0**. Parse errors **0**.
    Records maxima: `306` lines / `12092` bytes
    (`knowledge/resources/data-systems/messaging-pipelines/temporal.md`, the line-maximum record);
    byte-maximum record `15636` bytes / `301` lines
    (`knowledge/resources/developer-tools/terminal-shells/eas-cli.md`).
  - **EXEMPT (literal over cap, generated, HEAD same):**
    `knowledge/resources/agent-ecosystem/README.md` **280 lines / 69470 bytes**
    (HEAD: 280 / 69472; the 1-line working-tree diff only flips LibreChat
    `unknown` → `0.8.9` in a generated table row). Excluded from the caps by design:
    `walkResourceFiles` in `scripts/build-catalog.ts:138` skips `README.md`, and the
    `MAX_LINES = 600` / `MAX_BYTES = 49152` caps (`scripts/build-catalog.ts:46-47`)
    are applied at `:494` to walked resource files only. Literal all-152-files reading:
    1 file >49152 bytes, 0 files >600 lines.
- Auditor helper kept outside the repo: `/tmp/opencode/audit8.py`, `/tmp/opencode/audit8.json`,
  `/tmp/opencode/audit8-check2.log` (adapted from audit #7 helper; no-frontmatter files
  counted as non-record instead of parse errors).

## Check 3 — `npm run report:perfect --silent` tiers line — PASS (value recorded)

- Window: `2026-12-13T17:58:49Z` → `2026-12-13T17:58:51Z`, exit **0**, HEAD `006d6aa`.
  Ran against `generated/catalog.json` regenerated by Check 1, so it reflects the
  current working tree.
- Tiers line (verbatim):

  ```
  tiers thin 1369 core+ 1857 strict+ 1180 elite 135
  ```

- Header line same run: `records 3226 as of 2026-12-13`.
- Context: audit #7 recorded `tiers thin 1373 core+ 1853 strict+ 1178 elite 132`;
  current values differ (thin −4, core+ +4, strict+ +2, elite +3) against the dirty
  working tree. No expected value was supplied in the audit #8 brief, so this check
  records the verbatim value only.

## Check 4 — Token patterns in added lines — PASS

- Window: `2026-12-13T17:58:54Z` → `2026-12-13T17:58:55Z`, HEAD `006d6aa`.
- Scope: `git diff -U0 HEAD`, added lines only (lines starting `+`, excluding `+++`).
  Diff size at capture: 188131 bytes / 2752 diff lines; added lines: **1638**.
  Modified files in diff at capture: **156** (152 knowledge + 4 `generated/indexes/*.json`).
- Results: `gho_[A-Za-z0-9]{20,}` **0**; `sk-proj-` **0**; `AKIA[0-9A-Z]{16}` **0**.
  Total **0** — matches expectation.
- Caveat (scope): untracked files are not in `git diff`. The 16 untracked files present
  at Check 5 (`staging/**/*.json|md`, listed there) were therefore not covered by this
  grep; none is a `*.js`/`*.d.ts`/`*.map` artifact.

## Check 5 — Tests + untracked JS beside TS — PASS

- Window (presence probe): `2026-12-13T17:58:57Z`, HEAD `006d6aa`.
- Named files — all **9 present**, none skipped/absent:
  `scripts/apply-staging-drafts.test.ts`, `scripts/draft-github-tracked.test.ts`,
  `scripts/draft-github-repo-search.test.ts`, `scripts/draft-github-homepage-docs.test.ts`,
  `scripts/draft-pypi-dependency-edges.test.ts`, `scripts/draft-dependency-edges-ext.test.ts`,
  `scripts/draft-other-tracked.test.ts`, `scripts/draft-crates-versions.test.ts`,
  `scripts/draft-github-latest.test.ts`.
- Window (tests): `2026-12-13T17:59:01Z` → `2026-12-13T17:59:03Z`, HEAD `006d6aa`.
- Command: `npx vitest run` on those 9 files.
- Result (verbatim tail): `Test Files  9 passed (9)` / `Tests  120 passed (120)`,
  exit **0**, duration 844ms.
- Untracked beside-TS count (`2026-12-13T17:59:07Z`):
  `git ls-files --others --exclude-standard` = **16** untracked total
  (all under `staging/`: apply-reports / context-research / evidence-upgrades /
  github-repo-search3 / github-tracked2 / github-tracked3 / relationship-research
  JSON+MD, plus `staging/qa-sprint-audit7-2026-12-13.md`); untracked `*.js` / `*.d.ts` / `*.map` = **0**;
  of those, beside a sibling `.ts`/`.tsx` = **0**. Report-only item; nothing deleted.
- Tree-motion note: status total **172**, knowledge-diff count **152**, and HEAD `006d6aa`
  were unchanged at every snapshot, including the final pre-write snapshot
  `2026-12-13T17:59:11Z` (156 modified + 16 untracked, before this report was written).

---

Auditor note: no files edited except this report. No apply, no commit.
