# QA sprint audit #7 — 2026-12-13

Repo: `/home/lawand/ToolChain` · HEAD `006d6aa` (`docs: wave 7 final metrics`) throughout all checks.
Method: READ-ONLY. Only file written by auditor: this report. No apply, no commit.
Tree moving: every check timestamped (UTC). Tree started clean at `2026-12-13T17:46:28Z`
(0 modified, 0 untracked, 0 knowledge diff vs HEAD; first probe `2026-12-13T17:46:10Z` also clean).
Final pre-write snapshot `2026-12-13T17:47:34Z`: 3 modified files (validate-regenerated
`generated/indexes/*.json`, timestamp-only), 1 untracked (`staging/github-repo-search3/2026-12-13.json`,
appeared after Check 4), **0 modified knowledge files**. HEAD never moved.
This report file itself adds 1 untracked file after that snapshot.

## Verdict summary

| # | Check | Verdict | Evidence (one line) |
|---|-------|---------|---------------------|
| 1 | `npm run validate` | **PASS** | exit `0`; 3226 records; reference/taxonomy/duplicate/redirect/collection/security checks OK |
| 2 | Programmatic audit, modified knowledge files vs HEAD | **PASS (vacuous)** | 0 modified knowledge files at audit window and final snapshot; all rule counters 0; canonical id set 3226 |
| 3 | `npm run report:perfect --silent` tiers line | **PASS** (value recorded) | verbatim: `tiers thin 1373 core+ 1853 strict+ 1178 elite 132` |
| 4 | Token patterns in added lines (`git diff -U0`) | **PASS** | `gho_…{20,}` 0, `sk-proj-` 0, `AKIA[0-9A-Z]{16}` 0; total 0 over 3 added lines |
| 5 | Vitest (6 named files) + untracked JS beside TS | **PASS** | 6 files present, 92 tests passed; untracked total 1, untracked `*.js`/`*.d.ts`/`*.map` 0, beside TS 0 |

Hard errors: **none**.

---

## Check 1 — `npm run validate` — PASS

- Window: `2026-12-13T17:46:28Z` → `2026-12-13T17:46:34Z`, HEAD `006d6aa`.
- Exit code: **0**.
- Output (decisive lines, verbatim):

  ```
  Built 3226 canonical resources + 31 problem playbooks -> generated/catalog.json, generated/indexes/ (8 indexes), CATALOG.md, and 9 category READMEs
  Reference, taxonomy, duplicate, redirect, collection, and security checks OK for 3226 records
  ```

- Non-failing note: 53 duplicate-repository warnings printed (script labels them non-failing).
- Side effect: `build-catalog` regenerated `generated/` indexes. After the run,
  `git diff --name-only HEAD` = 3 files (`generated/indexes/catalog-index.json`,
  `generated/indexes/categories.json`, `generated/indexes/lifecycle.json`; each 1-line
  `generated_at` timestamp change `2026-12-13T17:23:20.000Z` → `2026-12-13T17:45:16.000Z`);
  knowledge diff remained 0.

## Check 2 — Programmatic audit over `git diff --name-only HEAD -- knowledge/` — PASS (vacuous)

- Window: `2026-12-13T17:46:37Z` → `2026-12-13T17:47:13Z`, HEAD `006d6aa`.
- Scope: **0** modified knowledge files vs HEAD. Re-checked at final pre-write
  snapshot `2026-12-13T17:47:34Z`: still **0**. No leader knowledge edits landed
  during this audit, so every sub-rule below is over an empty set (vacuous pass),
  not over records. This is stated explicitly so the PASS is not read as record coverage.
- Canonical id set: all frontmatter `id`s across on-disk `knowledge/**/*.md` = **3226 ids**
  (matches Check 1 record count). Built for the relationships existence rule.
- Tier enum used: `tier1_official_primary`, `tier2_registry_advisory`,
  `tier3_independent_audit`, `tier4_community_unverified`.
- Rule results (counts over the 0-file set; all counters 0):
  - Evidence entries checked: 0. Violations 0 each: `source_tier` outside enum;
    `id` not matching `^ev-\d+$`; duplicate `id` within a file; `claim` >260 chars;
    `source_url` not starting `https://`; missing id/claim/source_url/source_tier.
  - `pricing.tiers` entries checked: 0. Violations 0: entry keys not exactly
    `{name, price_usd_month, summary}`; tier `summary` >240 chars.
  - `links.documentation`: present in 0, absent in 0 (no files) — non-https 0.
  - Relationships entries checked: 0. Violations 0: `target_id` absent from the
    3226-id set; duplicated `(target_id, relation)` pair within a file.
  - Size caps: files >600 lines 0; files >49152 bytes 0;
    FLAG (>580, ≤600 lines) 0. Parse errors 0.
  - Maxima over empty set: `max_lines=(0, '')`, `max_bytes=(0, '')`,
    `max_claim=(0, '')`, `max_pricing_summary=(0, '')`.
- Auditor helper kept outside the repo: `/tmp/opencode/audit7.py`, `/tmp/opencode/audit7.json`,
  `/tmp/opencode/audit7-check2.log` (adapted from audit #6 helper, `sed s/audit6/audit7/`).

## Check 3 — `npm run report:perfect --silent` tiers line — PASS (value recorded)

- Window: `2026-12-13T17:47:16Z` → `2026-12-13T17:47:19Z`, exit **0**, HEAD `006d6aa`.
- Tiers line (verbatim):

  ```
  tiers thin 1373 core+ 1853 strict+ 1178 elite 132
  ```

- Header line same run: `records 3226 as of 2026-12-13`.
- Context: audit #6 recorded `tiers thin 1374 core+ 1852 strict+ 1177 elite 131`;
  current values differ by 1 (wave 7 applied at `882f040`, HEAD `006d6aa`).
  No expected value was supplied in the audit #7 brief, so this check records the verbatim value only.

## Check 4 — Token patterns in added lines — PASS

- Window: `2026-12-13T17:47:22Z`, HEAD `006d6aa`.
- Scope: `git diff -U0 HEAD`, added lines only (lines starting `+`, excluding `+++`).
  Diff size at capture: 905 bytes; added lines: **3**.
  Modified files in diff at capture: `generated/indexes/catalog-index.json`,
  `generated/indexes/categories.json`, `generated/indexes/lifecycle.json`
  (the validate-regenerated timestamp lines from Check 1).
- Results: `gho_[A-Za-z0-9]{20,}` **0**; `sk-proj-` **0**; `AKIA[0-9A-Z]{16}` **0**.
  Total **0** — matches expectation.
- Caveat (scope): untracked files are not in `git diff`. The 1 untracked file present
  at the final snapshot (`staging/github-repo-search3/2026-12-13.json`, appeared between
  `17:47:22Z` and `17:47:30Z`) was therefore not covered by this grep; it is counted in
  Check 5 (and is not a `*.js`/`*.d.ts`/`*.map` artifact).

## Check 5 — Tests + untracked JS beside TS — PASS

- Window (tests): `2026-12-13T17:47:25Z` → `2026-12-13T17:47:26Z`, HEAD `006d6aa`.
- Named files — all **6 present**, none skipped/absent:
  `scripts/apply-staging-drafts.test.ts`, `scripts/draft-github-tracked.test.ts`,
  `scripts/draft-github-repo-search.test.ts`, `scripts/draft-pypi-dependency-edges.test.ts`,
  `scripts/draft-dependency-edges-ext.test.ts`, `scripts/draft-other-tracked.test.ts`.
- Command: `npx vitest run` on those 6 files.
- Result (verbatim tail): `Test Files  6 passed (6)` / `Tests  92 passed (92)`,
  exit **0**, duration 639ms.
- Untracked beside-TS count (`2026-12-13T17:47:30Z` → `2026-12-13T17:47:31Z`):
  `git ls-files --others --exclude-standard` = **1** untracked total
  (`staging/github-repo-search3/2026-12-13.json`); untracked `*.js` / `*.d.ts` / `*.map` = **0**;
  of those, beside a sibling `.ts`/`.tsx` = **0**. Report-only item; nothing deleted.
- Tree-motion note: the untracked JSON above appeared between the Check 4 capture
  (`17:47:22Z`, no untracked files in status) and the Check 5 untracked count
  (`17:47:30Z`). HEAD `006d6aa` and knowledge-diff count `0` were unchanged at every
  snapshot, including the final pre-write snapshot `2026-12-13T17:47:34Z`
  (3 modified + 1 untracked, before this report was written).

---

Auditor note: no files edited except this report. No apply, no commit.
