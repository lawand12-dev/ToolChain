# QA sprint audit #6 — 2026-12-13

Repo: `/home/lawand/ToolChain` · HEAD `5401a9d` (`fix(*): parse hostnames exactly in other-tracked test fake`) throughout all checks.
Method: READ-ONLY. Only file written by auditor: this report. No apply, no commit.
Tree moving: every check timestamped (UTC). Tree started clean at `2026-12-13T17:34:58Z`
(0 modified, 0 untracked, 0 knowledge diff vs HEAD). Leader edits appeared mid-audit in
`scripts/` only (see Check 5 note); HEAD never moved. Final pre-write snapshot
`2026-12-13T17:36:34Z`: 5 modified files, 2 untracked, **0 modified knowledge files**.
This report file itself adds 1 untracked file after that snapshot.

## Verdict summary

| # | Check | Verdict | Evidence (one line) |
|---|-------|---------|---------------------|
| 1 | `npm run validate` | **PASS** | exit `0`; 3226 records; reference/taxonomy/duplicate/redirect/collection/security checks OK |
| 2 | Programmatic audit, modified knowledge files vs HEAD | **PASS (vacuous)** | 0 modified knowledge files at audit window and final snapshot; all rule counters 0; canonical id set 3226 |
| 3 | `npm run report:perfect --silent` tiers line | **PASS** (value recorded) | verbatim: `tiers thin 1374 core+ 1852 strict+ 1177 elite 131` |
| 4 | Token patterns in added lines (`git diff -U0`) | **PASS** | `gho_…{20,}` 0, `sk-proj-` 0, `AKIA[0-9A-Z]{16}` 0; total 0 over 91 added lines |
| 5 | Vitest (5 named files) + untracked JS beside TS | **PASS** | 5 files present, 76 tests passed; untracked total 2, untracked `*.js`/`*.d.ts`/`*.map` 0, beside TS 0 |

Hard errors: **none**.

---

## Check 1 — `npm run validate` — PASS

- Window: `2026-12-13T17:35:05Z` → `2026-12-13T17:35:12Z`, HEAD `5401a9d`.
- Exit code: **0**.
- Output (decisive lines, verbatim):

  ```
  Built 3226 canonical resources + 31 problem playbooks -> generated/catalog.json, generated/indexes/ (8 indexes), CATALOG.md, and 9 category READMEs
  Reference, taxonomy, duplicate, redirect, collection, and security checks OK for 3226 records
  ```

- Non-failing note: duplicate-repository warnings printed (script labels them non-failing).
- Side effect: `build-catalog` regenerated `generated/` indexes. After the run,
  `git diff --name-only HEAD` = 4 files (3 `generated/indexes/*.json` with
  timestamp-only `generated_at` line changes, plus leader's
  `scripts/draft-github-repo-search.ts` edit appearing concurrently);
  knowledge diff remained 0.

## Check 2 — Programmatic audit over `git diff --name-only HEAD -- knowledge/` — PASS (vacuous)

- Window: `2026-12-13T17:35:23Z` → `2026-12-13T17:35:59Z`, HEAD `5401a9d`.
- Scope: **0** modified knowledge files vs HEAD. Re-checked at final pre-write
  snapshot `2026-12-13T17:36:34Z`: still **0**. No leader knowledge edits landed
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
    `{name, price_usd_month, summary}`; `summary` >240 chars.
  - `links.documentation`: present in 0, absent in 0 (no files) — non-https 0.
  - Relationships entries checked: 0. Violations 0: `target_id` absent from the
    3226-id set; duplicated `(target_id, relation)` pair within a file.
  - Size caps: files >600 lines 0; files >49152 bytes 0;
    FLAG (>580, ≤600 lines) 0. Parse errors 0.
- Auditor helper kept outside the repo: `/tmp/opencode/audit6.py`, `/tmp/opencode/audit6.json`,
  `/tmp/opencode/audit6-check2.log` (adapted from audit #5 helper).

## Check 3 — `npm run report:perfect --silent` tiers line — PASS (value recorded)

- Window: `2026-12-13T17:36:01Z` → `2026-12-13T17:36:03Z`, exit **0**, HEAD `5401a9d`.
- Tiers line (verbatim):

  ```
  tiers thin 1374 core+ 1852 strict+ 1177 elite 131
  ```

- Header line same run: `records 3226 as of 2026-12-13`.
- Context: audit #5 recorded elite `126`; current elite is `131`. No expected value
  was supplied in the audit #6 brief, so this check records the verbatim value only.

## Check 4 — Token patterns in added lines — PASS

- Window: `2026-12-13T17:36:06Z`, HEAD `5401a9d`.
- Scope: `git diff -U0 HEAD`, added lines only (lines starting `+`, excluding `+++`).
  Diff size at capture: 6,192 bytes; added lines: **91**.
  Modified files in diff at capture: `generated/indexes/catalog-index.json`,
  `generated/indexes/categories.json`, `generated/indexes/lifecycle.json`,
  `scripts/draft-github-repo-search.ts`, `scripts/draft-github-repo-search.test.ts`.
- Results: `gho_[A-Za-z0-9]{20,}` **0**; `sk-proj-` **0**; `AKIA[0-9A-Z]{16}` **0**.
  Total **0** — matches expectation.
- Caveat (scope): untracked files are not in `git diff`; they are covered only by
  the count in Check 5 (which found no `*.js`/`*.d.ts`/`*.map` untracked).

## Check 5 — Tests + untracked JS beside TS — PASS

- Window (tests): `2026-12-13T17:36:10Z` → `2026-12-13T17:36:11Z`, HEAD `5401a9d`.
- Named files — all **5 present**, none skipped:
  `scripts/apply-staging-drafts.test.ts`, `scripts/draft-github-tracked.test.ts`,
  `scripts/draft-github-repo-search.test.ts`, `scripts/draft-github-homepage-docs.test.ts`,
  `scripts/draft-pypi-dependency-edges.test.ts`.
- Command: `npx vitest run` on those 5 files.
- Result (verbatim tail): `Test Files  5 passed (5)` / `Tests  76 passed (76)`,
  exit **0**, duration 566ms.
- Untracked beside-TS count (`2026-12-13T17:36:15Z`): `git ls-files --others --exclude-standard`
  = **2** untracked total (`scripts/draft-github-tracked.ts`,
  `scripts/draft-github-tracked.test.ts`); untracked `*.js` / `*.d.ts` / `*.map` = **0**;
  of those, beside a sibling `.ts`/`.tsx` = **0**. Report-only item; nothing deleted.
- Tree-motion note: `scripts/draft-github-tracked.ts` appeared between state at
  `17:35:14Z` and `17:35:59Z`; its `.test.ts` appeared before the `17:36:10Z` test run
  and was therefore included in the 5-file run above. Leader also modified
  `scripts/draft-github-repo-search.ts` + `.test.ts` during the audit (tracked modifications).
  HEAD `5401a9d` and knowledge-diff count `0` were unchanged at every snapshot,
  including the final pre-write snapshot `2026-12-13T17:36:34Z`
  (5 modified + 2 untracked, before this report was written).

---

Auditor note: no files edited except this report. No apply, no commit.
