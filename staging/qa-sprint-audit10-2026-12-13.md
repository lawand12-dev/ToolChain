# QA sprint audit #10 — 2026-12-13

Repo: `/home/lawand/ToolChain` · HEAD `ae4ed024`
(`ae4ed02405ea988c4f8b970ccf1bd13d112d432e`,
`docs: waves 8-10 final metrics`) at every HEAD capture in the audit window.
Method: READ-ONLY. Only file written by the auditor in the repo: this report.
No apply, no commit. Tree moving: every check is timestamped below
(`+03:00` local time from `date -Iseconds`).

At first probe `2026-12-13T21:56:44+03:00` the tree was clean (0 status
lines). HEAD, status (after the documented Check 1 restore), and
knowledge-diff count were unchanged at every snapshot: `21:56:44+03:00`,
`21:57:12+03:00`, `21:57:16+03:00`, `21:57:19+03:00`, `21:58:07+03:00`,
`21:58:10+03:00`, `21:58:13+03:00`, `21:58:16+03:00`, `21:58:18+03:00`,
`21:58:20+03:00`, `21:58:22+03:00`, `21:58:26+03:00`. Final pre-write snapshot
`2026-12-13T21:58:32+03:00`: 0 status lines, 0 modified knowledge files vs
HEAD, empty `git diff --stat`. This report adds 1 untracked file after that
snapshot.

Load-bearing caveat: Checks 2 and 4 are **vacuous PASS** because their scope
was empty (0 modified knowledge files, 0 diff bytes at capture). They provide
no record-level assurance over modified records — there were none to audit.
Do not read them as evidence against a future dirty tree.

## Verdict summary

| # | Check | Verdict | Evidence (one line) |
|---|-------|---------|---------------------|
| 1 | `npm run validate` | **PASS** | exit `0`; 3226 records; reference/taxonomy/duplicate/redirect/collection/security checks OK |
| 2 | Programmatic audit, modified knowledge files vs HEAD | **PASS (vacuous — 0 files in scope)** | 0 modified knowledge files; 0 evidence / 0 pricing tiers / 0 documentation links / 0 relationships checked; all violations `0`; canonical id set 3226 ids |
| 3 | `npm run report:perfect --silent` tiers line | **PASS** (value recorded) | verbatim: `tiers thin 1362 core+ 1864 strict+ 1184 elite 142` |
| 4 | Token patterns in added lines (`git diff -U0`) | **PASS (vacuous — 0 added lines)** | `gho_[A-Za-z0-9]{20,}` 0, `sk-proj-` 0, `AKIA[0-9A-Z]{16}` 0; total 0 over 0 added lines (diff 0 bytes) |
| 5 | Vitest (9 named files) + untracked JS beside TS | **PASS** | 9 files present, 120 tests passed; untracked total 0, untracked `*.js`/`*.d.ts`/`*.map` 0, beside TS 0 |

Hard errors: **none**. Checks 2 and 4 passed vacuously on a clean tree (see
caveat above); no record-level violations were found because no knowledge
records were modified vs HEAD at any capture in this window.

---

## Check 1 — `npm run validate` — PASS

- Window: `2026-12-13T21:56:49+03:00` → `2026-12-13T21:57:00+03:00`.
  Tree clean before the run (0 status lines at `21:56:44+03:00`).
- Exit code: **0**.
- Output (decisive lines, verbatim):

  ```
  Built 3226 canonical resources + 31 problem playbooks -> generated/catalog.json, generated/indexes/ (8 indexes), CATALOG.md, and 9 category READMEs
  Reference, taxonomy, duplicate, redirect, collection, and security checks OK for 3226 records
  ```

- Non-failing note: 53 duplicate-repository warnings printed (script labels
  them non-failing).
- Side effect and restore: the run regenerated outputs by design; the only
  working-tree changes were 3 generated index files
  (`generated/indexes/catalog-index.json`, `generated/indexes/categories.json`,
  `generated/indexes/lifecycle.json`), 1 line each
  (`generated_at` timestamp only, 3 insertions / 3 deletions per
  `git diff --stat` at `2026-12-13T21:57:16+03:00`). Knowledge diff stayed 0.
  At `2026-12-13T21:57:16+03:00` the auditor restored those 3 files
  (`git checkout --`), returning the tree to the clean pre-run state
  (0 status lines, HEAD `ae4ed024`) so later checks measure HEAD, not
  auditor churn. No other repo files were touched by the auditor.

## Check 2 — Programmatic audit over `git diff --name-only HEAD -- knowledge/` — PASS (vacuous)

- Window: `2026-12-13T21:57:21+03:00` → `2026-12-13T21:58:07+03:00`,
  HEAD `ae4ed024` before and after. Pre-run snapshot
  `2026-12-13T21:57:19+03:00`: 0 status lines, 0 modified knowledge files.
- Scope: **0** modified knowledge files vs HEAD at capture. The file list
  scanned was empty, so every count below is over an empty scope.
- Canonical id set: all frontmatter `id`s across on-disk
  `knowledge/**/*.md` = **3226 ids** (matches Check 1 record count). Built
  for the relationships existence rule; no relationship entries were checked
  because the scope was empty.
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
- Auditor helper kept outside the repo: `/tmp/opencode/audit10.py`,
  `/tmp/opencode/audit10.json`, `/tmp/opencode/audit10-check2.log`
  (adapted from the audit #9 helper; output paths renamed to audit10).
  Helper exit code 0.

## Check 3 — `npm run report:perfect --silent` tiers line — PASS (value recorded)

- Window: `2026-12-13T21:58:10+03:00` → `2026-12-13T21:58:13+03:00`, exit **0**,
  HEAD `ae4ed024`. Status lines 0 before and after; ran against
  `generated/catalog.json` as committed at HEAD (Check 1 regenerated it
  identically — it was not among the modified files).
- Tiers line (verbatim):

  ```
  tiers thin 1362 core+ 1864 strict+ 1184 elite 142
  ```

- Header line same run: `records 3226 as of 2026-12-13`.
- Context: audit #9 recorded `tiers thin 1365 core+ 1861 strict+ 1183 elite 136`
  at HEAD `c3386056`. Audit #10 values differ (thin −3, core+ +3, strict+ +1,
  elite +6) at HEAD `ae4ed024`. No expected value was supplied in the
  audit #10 brief, so this check records the verbatim value only.

## Check 4 — Token patterns in added lines — PASS (vacuous)

- Window: `2026-12-13T21:58:16+03:00`, HEAD `ae4ed024`, status lines 0.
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

- Window (presence probe): `2026-12-13T21:58:18+03:00`, HEAD `ae4ed024`.
- Named files — all **9 present**, none skipped/absent:
  `scripts/apply-staging-drafts.test.ts`,
  `scripts/draft-github-tracked.test.ts`,
  `scripts/draft-github-repo-search.test.ts`,
  `scripts/draft-github-homepage-docs.test.ts`,
  `scripts/draft-pypi-dependency-edges.test.ts`,
  `scripts/draft-dependency-edges-ext.test.ts`,
  `scripts/draft-other-tracked.test.ts`,
  `scripts/draft-crates-versions.test.ts`,
  `scripts/draft-github-latest.test.ts`.
- Window (tests): `2026-12-13T21:58:20+03:00` → `2026-12-13T21:58:22+03:00`,
  HEAD `ae4ed024` before and after.
- Command: `npx vitest run` on those 9 files.
- Result (verbatim tail): `Test Files  9 passed (9)` /
  `Tests  120 passed (120)`, exit **0**, duration 1.33s.
- Untracked beside-TS count (`2026-12-13T21:58:26+03:00`):
  `git ls-files --others --exclude-standard` = **0** untracked total;
  untracked `*.js` / `*.d.ts` / `*.map` = **0**; of those, beside a sibling
  `.ts`/`.tsx` = **0**. Report-only item; nothing deleted.
- Tree-motion note: status total **0**, knowledge-diff count **0**, and
  HEAD `ae4ed024` were unchanged at every snapshot, including the final
  pre-write snapshot `2026-12-13T21:58:32+03:00` (before this report was
  written).

---

Auditor note: no repo files edited except this report (plus the documented
restore of Check 1's 3 generated-index timestamp lines, net zero vs HEAD).
No apply, no commit.
