# QA audit — uncommitted sprint changes — 2026-12-13

Auditor: read-only subagent. No files edited, nothing applied, nothing committed.
Only file created by this audit: this report. (`npm run validate` itself rewrites
`generated/` indexes, `CATALOG.md`, and category READMEs by design — see Check 1.)

HEAD at audit start: `9a080eb`

## Tree movement during audit (important)

The leader applied lanes into `knowledge/resources` while this audit ran:

| Time (+03:00) | `git diff --name-only -- knowledge/resources` |
|---|---|
| 2026-12-13T19:42:04 | 8 files |
| 2026-12-13T19:42:59 | 49 files (jump observed between 19:42:24 and 19:42:59) |
| 2026-12-13T19:43:20–19:43:21 | 49 files (stable across final rechecks) |

Checks below are reported against the final 49-file state where re-run, with the
initial 8-file spot-check timestamps kept where relevant. Re-audit if the leader
applies more lanes after 19:43:21.

Overall `git status --short` count grew 944 → 990 during the audit, almost
entirely untracked `tsc` build artifacts (`*.js`, `*.d.ts`, `*.js.map`,
`*.d.ts.map` next to sources under `apps/`, `packages/`, `scripts/` — 908 such
entries at 19:42:54 check). See Check 5.

## Verdict summary

- Knowledge-layer hard errors (invalid schema / duplicate evidence id / secret):
  **none found**.
- Targeted tests: **FAIL (1 of 35)** — the one new test added by the sprint's own
  `scripts/apply-staging-drafts.ts` change fails. Details in Check 4. This is a
  code/test defect in the sprint scripts, not a data/schema defect.

## Check 1 — `npm run validate` — PASS (on two snapshots)

- 2026-12-13T19:42:12+03:00 start → 19:42:19 exit **0** (8-file knowledge state).
  Output tail: `Built 3226 canonical resources + 31 problem playbooks`;
  `Reference, taxonomy, duplicate, redirect, collection, and security checks OK
  for 3226 records`. 52 non-failing duplicate-repository warnings (monorepo
  sharing), pre-existing pattern.
- Re-run after tree jump, 2026-12-13T19:43:04+03:00 start → 19:43:10 exit **0**
  (49-file knowledge state), same OK line, 3226 records.
- No errors on either run. Note: validate regenerates `generated/indexes/*`,
  `CATALOG.md`, and 9 category READMEs (e.g. the iPXE row in
  `knowledge/resources/infrastructure-ops/README.md` now shows `latest_stable`
  `2.0.0` instead of `unknown`).

## Check 2 — Spot-check of modified knowledge files — PASS

Task asked for 12 spread files; at first snapshot only 8 files existed, so all 8
were audited in detail, then the full final set was audited programmatically
(49 files, 194 new evidence entries — exceeds the 12-file sample).

### 2a. Initial 8 files (audited line-by-line at 19:42:21–19:42:36)

7 new evidence entries (README has none), all PASS:

| File | New id | source_tier | claim len | source_url |
|---|---|---|---|---|
| `knowledge/resources/ai-ml/ai-evaluation-observability/braintrust.md:78` | ev-004 | tier2_registry_advisory | 126 | https://www.braintrust.dev/pricing |
| `knowledge/resources/ai-ml/ai-evaluation-observability/helicone.md:79` | ev-003 | tier2_registry_advisory | 121 | https://www.helicone.ai/pricing |
| `knowledge/resources/ai-ml/inference-engines/cactus-compute.md:110` | ev-005 | tier2_registry_advisory | 140 | https://docs.cactuscompute.com/latest/ |
| `knowledge/resources/developer-tools/git-code-review/greptile.md:102` | ev-005 | tier2_registry_advisory | 118 | https://greptile.com/pricing |
| `knowledge/resources/developer-tools/ides-editors/onlook.md:102` | ev-005 | tier2_registry_advisory | 131 | https://docs.onlook.com/start/welcome |
| `knowledge/resources/infrastructure-ops/bare-metal-provisioning/ipxe.md:99` | ev-003 | tier2_registry_advisory | 143 | https://github.com/ipxe/ipxe/releases/tag/v2.0.0 |
| `knowledge/resources/quality-security/browser-e2e-testing/momentic.md:93` | ev-004 | tier2_registry_advisory | 120 | https://momentic.ai/docs |

All: `source_tier` in enum (`tier1_official_primary`, `tier2_registry_advisory`,
`tier3_independent_audit`, `tier4_community_unverified` per
`packages/catalog-schema/src/types.ts:22-26`), claim ≤260 chars, `source_url`
https, id matches `^ev-\d+$` (stricter than schema pattern
`^ev-[a-z0-9][a-z0-9.-]*$` in `packages/catalog-schema/resource.schema.json:332`),
no duplicate id within any file (full evidence lists parsed with PyYAML).

New frontmatter in those files:

- `pricing.tiers` (braintrust.md:32, helicone.md:32, greptile.md:32): every entry
  has exactly `name`, `price_usd_month`, `summary` — no extra keys. Prices:
  braintrust 0/249/null, helicone 0/79/799/null, greptile 0/null/null.
  Shape matches `Pricing.tiers` in `packages/catalog-schema/src/types.ts:98`.
  Caveat (pre-existing drift, not sprint-introduced): `pricing.tiers` is absent
  from `$defs.pricing` in `resource.schema.json` (which has
  `additionalProperties: false`), yet 148 files at HEAD already use `tiers:`
  (`git grep -l "tiers:" HEAD -- knowledge/resources` = 148) and validate passes.
- `links.documentation` (cactus-compute.md:21, onlook.md:20, momentic.md:18):
  all https. Note the JSON-schema URL pattern is actually `^https?://`
  (`resource.schema.json` `$defs.url`), not `^https://` as stated in the task —
  but no `http://` was introduced anyway (Check 3).
- `versions.latest_stable: 2.0.0` (ipxe.md:45), backed by ev-003 above.

### 2b. Final 49 files (programmatic audit at 19:43:16+03:00)

Python/PyYAML parse of every modified non-README file + diff-extracted added
evidence blocks:

- Files audited: **49** (48 resource files + `infrastructure-ops/README.md`).
- New evidence entries audited: **194** — every one: `source_tier` in enum,
  claim ≤260 chars, `source_url` starts `https://`, id `^ev-\d+$`. **0 failures.**
- Duplicate evidence ids within any audited file: **none**.
- Pre-existing evidence claims >260 chars in audited files: **none**.
- `pricing.tiers` entries with keys beyond `name/price_usd_month/summary`
  (or missing `name/summary`): **none**.
- `links.documentation` non-https in audited files: **none**.

Sample of 12 spread entries from the 194 (alphabet-spread stride):

`agent-browsers/agentweb.md ev-004`, `agent-frameworks/current.md ev-004`,
`agent-memory-context/flashdrive.md ev-004`, `agent-sandboxes-evals/hue.md ev-004`,
`ai-evaluation-observability/acyclic-labs.md ev-009`,
`ai-ml/inference-engines/expanse.md ev-006`, `model-providers/routerplus.md ev-006`,
`debugging-profiling/hyperprobe.md ev-006`, `ides-editors/vespin.md ev-005`,
`terminal-shells/rsync.md ev-006`, `secrets-config/onecli.md ev-007`,
`appsec-scanning/tolmo.md ev-007` — all individually also covered by the
194-entry programmatic checks above.

## Check 3 — Diff-wide greps — PASS

At 19:43:16+03:00 (49-file state):

- Added `http://` URLs in `git diff -- knowledge/resources`: **none**.
- Token-looking strings (`gho_…`, `sk-…`, `AKIA…`) in full tracked diff
  (`git diff`): **none**. Also none in the 8 real new untracked `.ts` scripts
  (`scripts/draft-crates-versions{,.test}.ts`, `scripts/draft-github-homepage-docs{,.test}.ts`,
  `scripts/draft-github-latest{,.test}.ts`, `scripts/draft-other-tracked{,.test}.ts`).
  The only `http://` hits in those new test files are negative-test fixtures
  (e.g. `scripts/draft-github-latest.test.ts:110` `http://not-https.example/x`,
  expected to be rejected) — not emitted data.
- Duplicated evidence ids introduced: **none** (Check 2b).
- Added claims >260 chars: **none** (Check 2b; 260 is also enforced by
  `apply-staging-drafts` itself, cf. pre-existing test "long evidence claims are
  capped at the 260-char schema limit").

## Check 4 — Targeted tests — FAIL (1 of 35)

Command: `npx vitest run scripts/apply-staging-drafts.test.ts
scripts/draft-github-latest.test.ts scripts/draft-crates-versions.test.ts`
(all three files present). Run at 19:42:43, re-run per-file at 19:42:48–19:42:51,
final combined re-run 19:43:20+03:00 — identical result every time:

- `scripts/draft-github-latest.test.ts`: **10 passed (10)** — PASS
- `scripts/draft-crates-versions.test.ts`: **8 passed (8)** — PASS
- `scripts/apply-staging-drafts.test.ts`: **16 passed, 1 failed (17)** — FAIL
- Combined: Test Files 1 failed | 2 passed (3); Tests **1 failed | 34 passed (35)**;
  exit code 1.

Failure evidence:

```
FAIL scripts/apply-staging-drafts.test.ts > apply-staging-drafts >
  applies versions.latest_stable inside a quoted-key flow versions line
AssertionError: expected +0 to be 1 // Object.is equality
  ❯ scripts/apply-staging-drafts.test.ts:907:43
    905|       dryRun: false,
    906|     });
    907|     expect(report.summary.applied_fields).toBe(1);
```

`applied_fields` is 0, expected 1: the new test (added in the uncommitted diff at
`scripts/apply-staging-drafts.test.ts:857`+) exercises a quoted-key flow-style
`versions: {"scheme": "semver", "latest_stable": null, …}` line, and the sprint's
implementation change in `flowScalarReplacement` / `setSequenceField` in
`scripts/apply-staging-drafts.ts` (diff at lines ~405–530, adding optional-quote
matching `["']?${key}["']?`) does not actually apply the field through whichever
path `versions.latest_stable` takes. The refactor is therefore incomplete as
committed-to-tree: either the fix or the test needs leader attention before this
lane is committed. (Auditor did not debug further — read-only scope.)

## Check 5 — Tree hygiene observation (not a sprint-data failure)

- `git status --short` = 990 entries at 19:43:20. Tracked modifications are the
  sprint (49 knowledge files, `generated/indexes/*`, `scripts/apply-staging-drafts{,.test}.ts`).
  The remainder is ~908 untracked `tsc` artifacts (`*.js`/`*.d.ts`/`*.map`) beside
  sources in `apps/`, `packages/`, `scripts/` — consistent with a `tsc` run
  without `noEmit`/gitignored `outDir`. These must not be committed; recommend
  leader cleans (`git clean -n` review first) or confirms ignore rules before
  any `git add .`.
- 8 genuinely new source files (untracked `.ts`, excluding `.d.ts`):
  `scripts/draft-crates-versions.ts` (+test), `scripts/draft-github-homepage-docs.ts`
  (+test), `scripts/draft-github-latest.ts` (+test), `scripts/draft-other-tracked.ts`
  (+test) — token-scanned clean (Check 3); their tests pass where run (Check 4).

## Counts audited

- Validate runs: 2 (both exit 0; 3226 records each).
- Knowledge files diff-audited: 49 (48 resources detailed + 1 generated README).
- New evidence entries verified: 194 (all fields) + 7 re-verified line-by-line
  in the initial 8-file snapshot.
- Tests run: 35 across 3 files (34 passed, 1 failed).
- Diff greps: full tracked diff + 8 new `.ts` files.
