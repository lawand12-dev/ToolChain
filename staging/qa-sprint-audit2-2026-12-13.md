# QA audit #2 — sprint applies after first audit — 2026-12-13

Auditor: read-only subagent. No repository file edited except this report.
No apply performed, nothing committed. Audit helper scripts and logs were
kept outside the repository (`/tmp/opencode/qa2_*`). Note that
`npm run validate` regenerates `generated/catalog.json`, indexes,
`CATALOG.md`, and category READMEs by design (see Check 1).

HEAD at audit start and at audit end: `9a080eb`

## Tree movement during audit (important)

The leader applied further lanes into `knowledge/resources` while this audit
ran. All times UTC.

| Time | `git diff --name-only -- knowledge/resources` | `git status --short` |
|---|---|---|
| 2026-12-13T16:49:30Z | 84 files | 125 |
| 2026-12-13T16:49:43Z (pre-validate #1) | 84 | 126 |
| 2026-12-13T16:49:57Z | 254 | 298 |
| 2026-12-13T16:50:00Z–16:50:25Z | 407 (stable over 6 polls) | 452 |
| 2026-12-13T16:50:44Z–16:52:03Z (Check 2) | 407 at start and end | 452 → 453 |
| 2026-12-13T16:52:06Z–16:52:15Z (validate #2) | 407 | 453 |
| 2026-12-13T16:52:19Z (Check 4 diff capture) | 407 | — |
| 2026-12-13T16:52:26Z–16:52:28Z (Check 3) | 407 | 454 |
| 2026-12-13T16:53:13Z–16:53:34Z (Check 5 tests) | 407 | 454 |
| 2026-12-13T16:54:12Z–16:54:19Z (final re-checks) | 407 | 456 |

Two points explain the movement:

1. The audit brief's named scope matches the initial 84-file state
   (relationship-verified 41 records + crates-versions 22 + Context batch4
   docs 3 + batch5 docs 2 + pricing4 3 + pricing5/Arize 1 + Craft pricing 2
   + github-latest 8 + 2 generated READMEs = 84), verified against the
   apply reports in `staging/apply-reports/` (Check 2, lane table).
2. Between 16:49:57Z and 16:50:00Z the leader applied the big backfill
   lanes: `staging/apply-reports/github-backfill.json` records 320 applied
   records and `staging/apply-reports/github-backfill2.json` records 22
   more, taking the modified-knowledge count from 84 to 407. Per the brief
   ("audit over ALL modified knowledge files"), Checks 1–5 were re-run /
   run against the full 407-file state, not only the original 84.

After 16:50:25Z the knowledge diff stayed at 407 files. `git status` grew
452 → 456 only through new untracked drafting artifacts under `staging/`
(e.g. `staging/apply-reports/github-homepage.json`,
`staging/apply-reports/pypi-edges.json`,
`staging/context-research/2026-12-13-pricing-drafts-6.json`,
`staging/other-tracked/`,
`staging/pypi-dependency-edges2/`). Final stability proof: at 16:54:12Z and
again at 16:54:19Z, `git diff -U0 -- knowledge/resources | md5sum` returned
the identical `7d8a5a955fd64190d56facabd82bf3ec`, matching the diff captured
at 16:52:19Z for Check 4. Re-audit is required if that md5 changes.

## Verdict summary

Hard errors first:

1. **Check 3 (elite demotion) — FAIL.** Elite count is **142**, below the
   147 floor. Exactly 5 of the 407 modified records were elite at HEAD and
   are strict now; all 5 demotions are caused solely by newly added
   `tier2_registry_advisory` evidence tripping the
   `evidence_not_all_tier1` elite criterion. No record was promoted to
   elite. Details and file:line evidence in Check 3. This needs a leader
   decision (accept elite→strict for these 5, or change how staging-draft
   tier2 evidence interacts with the elite rule); it is not a schema error.
2. No knowledge-layer hard errors of the schema class were found: no
   invalid `source_tier`, no claim over 260 chars, no non-https
   `source_url`/`links.documentation`, no malformed or duplicated evidence
   id, no malformed pricing tier, no missing relationship target, and no
   duplicated `(target_id, relation)` pair in any audited record (Check 2).
3. No `http://` links and no token-shaped secrets in added lines (Check 4).
4. The one failing test from audit #1 is fixed in the current tree:
   `scripts/apply-staging-drafts.test.ts` now passes 17/17, and all six
   targeted test files pass (78/78, Check 5).

Soft observations, not failures under the specified checks:

- `tech:freestyle` gained `pricing.tiers` with no appended evidence entry
  (`staging/apply-reports/craft-pricing.json`: freestyle `evidences: []`),
  relying on the pre-existing pricing summary/status at
  `knowledge/resources/agent-ecosystem/agent-sandboxes-evals/freestyle.md:30-31`;
  `tech:stoplight` in the same report did append `ev-003`. Likewise the
  crates-versions report appends no evidence for `tech:cargo-fuzz` and
  `tech:rig` (see lane table). All existing evidence in these files still
  passes Check 2.

## Check 1 — `npm run validate` — PASS (exit 0, two snapshots)

- Run 1, 2026-12-13T16:49:43Z start, 84-file state: exit **0** in ~6s.
  Output: `Built 3226 canonical resources + 31 problem playbooks`;
  `Reference, taxonomy, duplicate, redirect, collection, and security
  checks OK for 3226 records`. 52 non-failing duplicate-repository
  warnings (pre-existing monorepo-sharing pattern, same as audit #1).
- Run 2, 2026-12-13T16:52:06Z start, 407-file state: exit **0** in ~9s,
  identical OK line for 3226 records, same 52 warnings.
- Validate regenerates `generated/catalog.json`, the 8 generated indexes,
  `CATALOG.md`, and 9 category READMEs; this is expected behaviour, not
  auditor edits. Knowledge-modified count was unchanged by either run
  (84 before/after run 1, 407 before/after run 2).

## Check 2 — Programmatic audit of ALL modified knowledge files — PASS

Method: parsed the frontmatter of every file in
`git diff --name-only -- knowledge/resources` at the 407-file snapshot
(16:50:44Z–16:52:03Z, count 407 at both ends), plus a catalog-id set built
from `generated/catalog.json` (3226 records) unioned with frontmatter ids
across `knowledge/` (3271 distinct ids). `source_tier` enum:
`tier1_official_primary`, `tier2_registry_advisory`,
`tier3_independent_audit`, `tier4_community_unverified`
(`packages/catalog-schema/src/types.ts:26` begins the `SourceTier` union).

Counts audited (all entries in the modified files, not only added lines):

- Files: **407** = 405 resource records with frontmatter + 2 READMEs with
  no frontmatter (`knowledge/resources/foundations/README.md`,
  `knowledge/resources/infrastructure-ops/README.md`, generated by
  validate; no evidence/pricing/relationship fields to audit).
- Evidence entries: **3626** — failures: **0**.
  - `source_tier` outside enum: 0.
  - `claim` over 260 chars (or non-string): 0.
  - `source_url` not starting `https://`: 0.
  - `id` not matching `^ev-\d+$`: 0.
  - Duplicate evidence id within a file: 0.
  - YAML parse errors: 0.
- Pricing tiers: **117 tier entries** across the modified files —
  every entry has exactly the keys `name`, `price_usd_month`, `summary`
  (no missing, no extra keys; price numeric or null): failures **0**.
  The sprint diff itself adds 6 `tiers:` blocks (pricing4 ×3, Arize,
  freestyle, stoplight; counted in Check 4).
- `links.documentation`: **289** non-null values in modified files —
  non-https: **0**.
- Relationships: **2079** entries — target id absent from the catalog-id
  set: **0**; duplicated `(target_id, relation)` pair within a record:
  **0**.
- Added-line cross-count from the Check 4 diff capture: 1976 added
  evidence-id lines, all 1976 carrying `tier2_registry_advisory`.

Lane cross-check against `staging/apply-reports/` (counts in the brief
reproduced exactly):

| Report | Applied records | Content |
|---|---|---|
| `relationship-verified.json` | 41 records, 187 edges | edges only, per-record evidence appended |
| `crates-versions.json` | 22 | `versions.tracked_majors` (no evidence appended for `tech:cargo-fuzz`, `tech:rig`) |
| `context4.json` | 3 | `links.documentation`: cactus-compute, momentic, onlook |
| `batch5.json` | 3 | `links.documentation`: owasp-asvs, llama-cpp (batch5 docs ×2); `pricing.tiers`: arize (pricing5) |
| `pricing4.json` | 3 | `pricing.tiers`: braintrust, greptile, helicone |
| `craft-pricing.json` | 2 | `pricing.tiers`: freestyle (no evidence appended), stoplight (`ev-003`) |
| `github-latest.json` + `github-latest2.json` | 1 + 7 = 8 | `versions.latest_stable`: ipxe; d, elm, glommio, gradle, hermes, hex, ninja |
| `github-backfill2.json` | 22 | maintainer fields (follow-up applied mid-audit) |
| `github-backfill.json` | 320 | maintainer fields (applied mid-audit; drives the 84 → 407 jump) |

Sample file:line evidence (current tree):

- `knowledge/resources/ai-ml/ai-evaluation-observability/helicone.md:32`
  `tiers:` block (lines 32–44); appended evidence first tier2 line at
  `helicone.md:82` (`ev-003`, `https://www.helicone.ai/pricing`).
- `knowledge/resources/ai-ml/ai-evaluation-observability/braintrust.md:32`
  `tiers:`; first tier2 evidence at `braintrust.md:81`.
- `knowledge/resources/developer-tools/git-code-review/greptile.md:32`
  `tiers:`; first tier2 evidence at `greptile.md:99`.
- `knowledge/resources/ai-ml/ai-evaluation-observability/arize.md:32`
  `tiers:` (AX Free 0 / AX Pro 50 / AX Enterprise null at lines 33–41);
  first tier2 evidence at `arize.md:82`.
- `knowledge/resources/agent-ecosystem/agent-sandboxes-evals/freestyle.md:32`
  `tiers:` (Free 0 / Hobby 50 / Pro 500 / Enterprise null / Freestyle
  Metal null, lines 33–47); no tier2 line in file (see soft observation).
- `knowledge/resources/application-engineering/api-protocols/stoplight.md:23`
  `tiers:`; first tier2 evidence at `stoplight.md:78`.
- `knowledge/resources/application-engineering/backend-frameworks/actix-web.md:38`
  `tracked_majors:` (crates-versions sample); first tier2 evidence at
  `actix-web.md:79`.
- `knowledge/resources/ai-ml/inference-engines/cactus-compute.md:21`
  `documentation: https://docs.cactuscompute.com/latest/` (batch4 docs).
- `knowledge/resources/infrastructure-ops/bare-metal-provisioning/ipxe.md:45`
  `latest_stable: 2.0.0` (github-latest); first tier2 evidence at
  `ipxe.md:102`.

## Check 3 — Elite-demotion check — FAIL (elite 142 < 147)

Command: `npm run report:perfect --silent` at 2026-12-13T16:52:26Z,
407-file state, exit **0**. Output tiers line verbatim:

```
records 3226 as of 2026-12-13
tiers thin 1385 core+ 1841 strict+ 1137 elite 142
```

**Elite = 142, which is below the 147 floor: FAIL / flagged.**

Baseline reconstruction (independent Python replica of
`classifyRecord`, `packages/catalog-core/src/perfect.ts:46-88`, run over
`generated/catalog.json` for current state and `git show HEAD:<path>`
frontmatter for the 405 modified records; the other 2821 records are
unchanged):

- Estimated HEAD elite total: **147** (= 142 elite among unmodified
  records + 5 elite among modified records at HEAD) — exactly the
  brief's baseline, confirming the comparison is against pre-sprint HEAD.
- Demoted elite → strict: **5**. Promoted to elite: **0**.
- Every demotion's only new gap is `evidence_not_all_tier1`
  (`packages/catalog-core/src/perfect.ts:78-83`: elite requires every
  evidence entry to be `tier1_official_primary`), caused by the newly
  appended tier2 staging-draft evidence. Tier stays `strict`
  (`perfect.ts:85-86`), i.e. no core/strict criteria were lost.

Demoted records, with first added tier2 evidence line:

| Record | File | First tier2 line |
|---|---|---|
| `tech:langgraph` | `knowledge/resources/agent-ecosystem/agent-frameworks/langgraph.md:165` | `ev-005`, PyPI requires_dist pydantic |
| `tech:e2b` | `knowledge/resources/agent-ecosystem/agent-sandboxes-evals/e2b.md:189` | `ev-006`, PyPI requires_dist httpx |
| `tech:langfuse` | `knowledge/resources/ai-ml/ai-evaluation-observability/langfuse.md:205` | `ev-006`, PyPI requires_dist httpx |
| `tech:transformers` | `knowledge/resources/ai-ml/ai-sdks-frameworks/transformers.md:227` | `ev-005`, PyPI requires_dist huggingface-hub |
| `tech:duckdb` | `knowledge/resources/data-systems/nosql-databases/duckdb.md:187` | `ev-005`, PyPI requires_dist ipython |

These 5 records were not in the brief's original 84-file scope list;
they entered via the mid-audit lanes (PyPI dependency-edge applies). The
demotion mechanism is generic, though: any elite record that receives a
tier2 staging-draft evidence entry demotes to strict by construction.

## Check 4 — Added-line greps — PASS

Diff capture at 2026-12-13T16:52:19Z: `git diff -U0 -- knowledge/resources`
(22610 lines, 20158 `+` lines including `+++` headers; md5
`7d8a5a955fd64190d56facabd82bf3ec`, still identical at 16:54:19Z).

- Added `http://` URLs: **0**.
- `gho_` tokens: **0**. `AKIA` keys: **0**.
- Raw `sk-` substring hits: 5 added lines, all inside the resource name
  `flask-sqlalchemy` (e.g. `documentation: https://flask-sqlalchemy.readthedocs.io`,
  `https://pypi.org/pypi/Flask-SQLAlchemy/json`) — not credentials.
  Contexts reduce to 3 unique fragments: `sk-SQLAlchemy/json`,
  `sk-SQLAlchemy/json).'`, `sk-sqlalchemy.readthedocs.io`.
- Refined token patterns (`gho_[A-Za-z0-9]{10,}`,
  `(^|[^A-Za-z0-9_-])sk-[A-Za-z0-9_-]{8,}`, `AKIA[0-9A-Z]{16}`):
  **0** hits in the knowledge diff and **0** in the full tracked diff.
- Added claims over 260 chars: **0** (covered exhaustively by Check 2;
  the diff adds 1976 evidence entries, every one tier2, all ≤260).

## Check 5 — Targeted tests and tsc artifacts — PASS

All six requested files present (none skipped). Combined run
2026-12-13T16:53:18Z: `npx vitest run scripts/apply-staging-drafts.test.ts
scripts/draft-github-latest.test.ts scripts/draft-crates-versions.test.ts
scripts/draft-pypi-dependency-edges.test.ts
scripts/draft-github-homepage-docs.test.ts
scripts/draft-other-tracked.test.ts` — exit **0**,
`Test Files 6 passed (6)`, `Tests 78 passed (78)`, duration 1.03s.

Per-file counts (each file also re-run individually, identical totals):

| File | Result |
|---|---|
| `scripts/apply-staging-drafts.test.ts` | 17 passed (17) — **fixed since audit #1** (was 16 passed, 1 failed) |
| `scripts/draft-github-latest.test.ts` | 10 passed (10) |
| `scripts/draft-crates-versions.test.ts` | 8 passed (8) |
| `scripts/draft-pypi-dependency-edges.test.ts` | 17 passed (17) |
| `scripts/draft-github-homepage-docs.test.ts` | 10 passed (10) |
| `scripts/draft-other-tracked.test.ts` | 16 passed (16) |

tsc artifacts beside sources: **0**. At 16:53:41Z,
`git status --porcelain --untracked-files=all` contained no `*.js` or
`*.d.ts` entries (and no `*.map` entries), and a filesystem scan for
`*.js`/`*.d.ts` files with a same-stem `.ts` sibling (excluding
`node_modules/`, `dist/`, `coverage/`, `.git/`) found 0 tracked and 0
untracked. The ~908 artifacts reported in audit #1 have been cleaned.
Nothing was deleted by this audit.

## Counts audited

- Validate runs: 2 (84-file and 407-file snapshots), both exit 0,
  3226 records each.
- Knowledge files programmatically audited: 407 (405 records + 2 READMEs).
- Evidence entries checked: 3626 (all entries in modified files);
  1976 of them are sprint-added tier2 entries in the diff.
- Pricing tier entries checked: 117. Relationships checked: 2079.
  Documentation links checked: 289.
- Elite classifications compared HEAD vs current: 405 modified records
  (5 demoted, 0 promoted); HEAD elite baseline reconstructed as 147.
- Diff greps: 20158 added lines in the knowledge diff (raw + refined
  token patterns, `http://`).
- Tests: 78 across 6 files, all passing, plus 6 identical per-file re-runs.
- Final tree state: HEAD `9a080eb`, knowledge diff 407 files, diff md5
  `7d8a5a955fd64190d56facabd82bf3ec` stable 16:52:19Z–16:54:19Z;
  untracked `staging/` drafting still growing (status 456 at last check).
