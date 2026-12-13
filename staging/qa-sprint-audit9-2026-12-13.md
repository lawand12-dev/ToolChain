# QA sprint audit #9 — 2026-12-13

Repo: `/home/lawand/ToolChain` · HEAD `c3386056`
(`c33860564cc54d4c8d734cdd49575f265522150a`,
`docs: waves 7-9 final metrics and lane outcomes`) throughout all checks.
Method: READ-ONLY. Only file written by auditor: this report. No apply, no commit.
Tree moving: every check timestamped (UTC). Unlike audit #8, the tree was
**clean at first probe** `2026-12-13T18:14:03Z` (0 status lines, 0 modified
knowledge files vs HEAD). Status, HEAD, and knowledge-diff count were
unchanged at every snapshot in the audit window (`18:14:03Z`, `18:14:10Z`,
`18:14:16Z`, `18:14:43Z`, `18:15:32Z`, `18:15:38Z`, `18:15:41Z`, `18:15:50Z`).
Final pre-write snapshot `2026-12-13T18:15:53Z`: 0 status lines, 0 modified
knowledge files, empty `git diff --stat`. This report itself adds 1 untracked
file after that snapshot.

Load-bearing caveat: Checks 2 and 4 are **vacuous PASS** because the scope
was empty (0 modified knowledge files, 0 diff bytes at capture). They provide
no record-level assurance over any modified records — there were none to
audit. Do not read them as evidence against a future dirty tree.

## Verdict summary

| # | Check | Verdict | Evidence (one line) |
|---|-------|---------|---------------------|
| 1 | `npm run validate` | **PASS** | exit `0`; 3226 records; reference/taxonomy/duplicate/redirect/collection/security checks OK |
| 2 | Programmatic audit, modified knowledge files vs HEAD | **PASS (vacuous — 0 files in scope)** | 0 modified knowledge files; 0 evidence / 0 pricing tiers / 0 documentation links / 0 relationships checked; all violations `0` over an empty scope; canonical id set 3226 ids |
| 3 | `npm run report:perfect --silent` tiers line | **PASS** (value recorded) | verbatim: `tiers thin 1365 core+ 1861 strict+ 1183 elite 136` |
| 4 | Token patterns in added lines (`git diff -U0`) | **PASS (vacuous — 0 added lines)** | `gho_…{20,}` 0, `sk-proj-` 0, `AKIA[0-9A-Z]{16}` 0; total 0 over 0 added lines (diff 0 bytes) |
| 5 | Vitest (9 named files) + untracked JS beside TS | **PASS** | 9 files present, 120 tests passed; untracked total 0, untracked `*.js`/`*.d.ts`/`*.map` 0, beside TS 0 |

Hard errors: **none**. Checks 2 and 4 passed vacuously on a clean tree
(see caveat above); no record-level violations were found because no
knowledge records were modified vs HEAD at any capture in this window.

---

## Check 1 — `npm run validate` — PASS

- Window: `2026-12-13T18:14:18Z` → `2026-12-13T18:14:26Z`, HEAD `c3386056`.
  Tree clean before the run (0 status lines, 0 knowledge-diff files).
- Exit code: **0**.
- Output (decisive lines, verbatim):

  ```
  Built 3226 canonical resources + 31 problem playbooks -> generated/catalog.json, generated/indexes/ (8 indexes), CATALOG.md, and 9 category READMEs
  Reference, taxonomy, duplicate, redirect, collection, and security checks OK for 3226 records
  ```

- Non-failing note: 53 duplicate-repository warnings printed (script labels
  them non-failing; same count class as audit #8).
- Side effect and restore: the run regenerated outputs by design; the only
  working-tree changes were 3 generated index files
  (`generated/indexes/catalog-index.json`, `generated/indexes/categories.json`,
  `generated/indexes/lifecycle.json`), 1 line each
  (`generated_at` timestamp only, 3 insertions / 3 deletions). Knowledge
  diff stayed 0. At `2026-12-13T18:14:37Z` → `2026-12-13T18:14:38Z` the
  auditor restored those 3 files (`git checkout --`), returning the tree to
  the clean pre-run state (0 status lines) so later checks measure HEAD,
  not auditor churn. No other files were touched by the auditor.

## Check 2 — Programmatic audit over `git diff --name-only HEAD -- knowledge/` — PASS (vacuous)

- Window: `2026-12-13T18:14:43Z` → `2026-12-13T18:15:29Z`, HEAD `c3386056`.
- Scope: **0** modified knowledge files vs HEAD at capture (status lines 0
  before and after). The only file list scanned was empty, so every count
  below is over an empty scope.
- Canonical id set: all frontmatter `id`s across on-disk `knowledge/**/*.md`
  = **3226 ids** (matches Check 1 record count). Built for the relationships
  existence rule; no relationship entries were checked because the scope
  was empty.
- Tier enum used: `tier1_official_primary`, `tier2_registry_advisory`,
  `tier3_independent_audit`, `tier4_community_unverified`.
- Rule results (over 0 files):
  - Evidence entries checked: **0**. Violations 0 each: `source_tier` outside
    enum; `id` not matching `^ev-\d+$`; duplicate `id` within a file;
    `claim` >260 chars; `source_url` not starting `https://`;
    missing id/claim/source_url/source_tier. Tier distribution: none.
    Max claim: none (no entries).
  - `pricing.tiers` entries checked: **0**. Violations 0: entry keys not
    exactly `{name, price_usd_month, summary}`; tier `summary` >240 chars.
    Max tier summary: none (no entries).
  - `links.documentation`: present in **0** records, absent in **0** —
    non-https **0**.
  - Relationships entries checked: **0**. Violations 0: `target_id` absent
    from the 3226-id set; duplicated `(target_id, relation)` pair within
    a file.
  - Size caps (lines ≤600, flag >580; bytes ≤49152): files >600 lines **0**;
    files >49152 bytes **0**; FLAG (>580, ≤600 lines) **0**. Parse errors **0**.
    Records maxima: none (no files in scope).
- Auditor helper kept outside the repo: `/tmp/opencode/audit9.py`,
  `/tmp/opencode/audit9.json`, `/tmp/opencode/audit9-check2.log`
  (adapted from audit #8 helper; output paths renamed to audit9).

## Check 3 — `npm run report:perfect --silent` tiers line — PASS (value recorded)

- Window: `2026-12-13T18:15:32Z` → `2026-12-13T18:15:35Z`, exit **0**,
  HEAD `c3386056`. Status lines 0 before and after; ran against
  `generated/catalog.json` as committed at HEAD (Check 1 regenerated it
  identically — it is not among the modified files).
- Tiers line (verbatim):

  ```
  tiers thin 1365 core+ 1861 strict+ 1183 elite 136
  ```

- Header line same run: `records 3226 as of 2026-12-13`.
- Context: audit #8 recorded `tiers thin 1369 core+ 1857 strict+ 1180 elite 135`
  against a dirty tree at HEAD `006d6aa`; audit #9 values differ
  (thin −4, core+ +4, strict+ +3, elite +1) against clean HEAD `c3386056`.
  No expected value was supplied in the audit #9 brief, so this check
  records the verbatim value only.

## Check 4 — Token patterns in added lines — PASS (vacuous)

- Window: `2026-12-13T18:15:38Z`, HEAD `c3386056`.
- Scope: `git diff -U0 HEAD`, added lines only (lines starting `+`,
  excluding `+++`). Diff size at capture: **0 bytes / 0 lines**; added
  lines: **0**. Modified files in diff at capture: **0**.
- Results: `gho_[A-Za-z0-9]{20,}` **0**; `sk-proj-` **0**;
  `AKIA[0-9A-Z]{16}` **0**. Total **0** — matches expectation, over an
  empty added-line set.
- Caveat (scope): untracked files are not in `git diff`. There were **0**
  untracked files present at Check 5, so no untracked content was excluded
  in this window.

## Check 5 — Tests + untracked JS beside TS — PASS

- Window (presence probe): `2026-12-13T18:15:41Z`, HEAD `c3386056`.
- Named files — all **9 present**, none skipped/absent:
  `scripts/apply-staging-drafts.test.ts`, `scripts/draft-github-tracked.test.ts`,
  `scripts/draft-github-repo-search.test.ts`, `scripts/draft-github-homepage-docs.test.ts`,
  `scripts/draft-pypi-dependency-edges.test.ts`, `scripts/draft-dependency-edges-ext.test.ts`,
  `scripts/draft-other-tracked.test.ts`, `scripts/draft-crates-versions.test.ts`,
  `scripts/draft-github-latest.test.ts`.
- Window (tests): `2026-12-13T18:15:44Z` → `2026-12-13T18:15:46Z`, HEAD `c3386056`.
- Command: `npx vitest run` on those 9 files.
- Result (verbatim tail): `Test Files  9 passed (9)` /
  `Tests  120 passed (120)`, exit **0**, duration 906ms.
- Untracked beside-TS count (`2026-12-13T18:15:50Z`):
  `git ls-files --others --exclude-standard` = **0** untracked total;
  untracked `*.js` / `*.d.ts` / `*.map` = **0**; of those, beside a sibling
  `.ts`/`.tsx` = **0**. Report-only item; nothing deleted.
- Tree-motion note: status total **0**, knowledge-diff count **0**, and
  HEAD `c3386056` were unchanged at every snapshot, including the final
  pre-write snapshot `2026-12-13T18:15:53Z` (before this report was written).

---

Auditor note: no files edited except this report (plus the documented
restore of Check 1's 3 generated-index timestamp lines, net zero vs HEAD).
No apply, no commit.
