# Plan: Perfect-Record Factory & Enforcement Wedges

Date: 2026-12-13
Status: active
Owner: @lawand12-dev

Baseline note: tier counts below were measured on 2026-12-13 against the
3226 schema-valid records in the catalog at that date. Wave A has landed:
the exact tier predicates are locked in `classifyRecord` in
`scripts/report-perfect.ts`, and the baseline report is at
`staging/perfect-report-2026-12-13.json` (runnable as
`npm run report:perfect`). The script is the executable source of truth;
the working definitions below were reconciled to it on 2026-12-13. Drafts
from later waves do not move these counts until they are applied to
canonical records, the catalog is rebuilt, and the audit is re-run.

Final status after all completed apply waves (measured 2026-12-13 by
re-running `npm run check:data` and `npm run report:perfect --silent`;
errors 0): records 3226; thin 1730, core-or-above 1496, strict-or-above
1024, elite 149 (exclusive partition: thin 1730, core-only 472,
strict-only 875, elite 149). Coverage: no_maintainer 532,
no_relationships 965, license_unknown 526, version_unpinned 196,
pricing_unknown 71, pricing_no_tiers 417, no_spec 194. Perfect gaps:
missing_tracked_majors 2780, relationships_lt_3 2707,
evidence_not_all_tier1 2089, missing_docs_link 1403, missing_repo_link
582, evidence_lt_3 595. Movement vs baseline: thin 1886 → 1730,
core-or-above 1340 → 1496, strict-or-above 1002 → 1024, elite 149
unchanged; no_maintainer 1092 → 532, missing_docs_link 1468 → 1403,
paid model with no pricing tiers 420 → 417. The baseline report JSON
above predates these applies and still carries the baseline numbers.
Pending, with no results claimed (counts may shift again when they
land and are re-audited): tracked-majors enum wave (target
missing_tracked_majors 2780), repo-links wave (target
missing_repo_link 582), latest-stable wave (target version_unpinned
196), Context.dev batch2 (targets pricing_unknown 71,
pricing_no_tiers 417, missing_docs_link 1403), and dependency-edges
wave (targets no_relationships 965, relationships_lt_3 2707).
Unapplied drafts remain staging-only and move no counts.

Real-agent trap-eval results landed 2026-12-13
(`docs/research/trap-eval-real-2026-12-13.md`, n = 7, one sample per
cell): with ToolChain pass 5/7 vs 3/7 without, fabricated 0 vs 1,
expected package 5/7 vs 4/7. Both conditions fail the Apollo 4.x EOL
and Pydantic 1.x prompt-mandated versions despite ToolChain tool calls,
so enforcement (the CI firewall action) is the fix path; advice alone
is insufficient.

## Goal

Raise catalog records from schema-valid bulk entries to evidence-complete
"perfect" records, starting with the highest-value targets, without
weakening the shipped product's deterministic, offline runtime.

The factory sits behind the product, not in front of it. Research,
registry lookups, and artifact inspection produce evidence-backed drafts
in staging. Humans (or an explicit promotion gate) move drafts into the
canonical catalog. The MCP server, CLI, and web surfaces keep answering
from the validated local catalog only: no network calls, no LLM in the
query path, no unexplained scores.

This plan carries three enforcement wedges on top of the record-quality
work:

1. Dependency firewall enforcement: block/unknown verdicts usable in CI
   and in agent hooks, not only as an MCP answer.
2. Version-delta engine: tracked-major snapshots that explain what
   changed between majors, drafted from primary artifacts.
3. MCP vetting via artifact inspection: vetting evidence gathered from
   the published MCP artifact itself, not only from catalog metadata.

Success is measured in tier movement for a defined target set and in
blocked-bad-proposal rates, both defined under "Success metrics" below.

## Scope

- In scope: tier audit and reporting; staging-only draft generation from
  registries, Context.dev pricing/docs research, and sandboxed REA
  artifact inspection; human promotion into canonical records; firewall
  CI adoption; version-delta and MCP-vetting pilots.
- Out of scope: auto-promoting drafts into canonical records; inventing
  values to close a gap (`unknown` stays `unknown`); executing or
  installing third-party cataloged code in the product runtime; an LLM
  or network dependency in the runtime query path; malware-scanner
  claims (compose with specialist scanners instead).

## Tier definitions and measured baseline (2026-12-13)

Tiers are nested: every strict record is also core, every
strict+tracked record is also strict, and every elite record is also
strict+tracked. Locked predicates (`scripts/report-perfect.ts`):

| Tier           | Locked definition                                                                                                                                                                                     | Count |   Share of schema-valid |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----: | ----------------------: |
| Schema-valid   | Passes catalog schema validation                                                                                                                                                                      |  3226 |                    100% |
| Thin           | Below core: at least one core gap (spec, maintainer, license SPDX id, pinned version, known pricing, or a relationship)                                                                               |  1886 |                   58.5% |
| Core           | No core gaps: spec, maintainer, license SPDX id, pinned version (or unversioned scheme), known pricing model (tiers present when paid/freemium/usage-based/enterprise), and at least one relationship |  1340 |   41.5% (core-or-above) |
| Strict         | Core, plus fit use-when/avoid-when/tradeoffs present, documentation and repository links present, and at least 3 evidence items                                                                       |  1002 | 31.1% (strict-or-above) |
| Strict+tracked | Strict, plus tracked majors declared for version tracking                                                                                                                                             |   285 |                    8.8% |
| Elite          | Strict, plus tracked majors, at least 3 relationships, and every evidence item tier-1 official primary                                                                                                |   149 |                    4.6% |

Shares are computed against 3226. Exclusive partition of the same
report: thin 1886, core-only 338, strict-only 853, elite 149 (sums to
3226); core-or-above is 1340 and strict-or-above is 1002. Strict+tracked
(285) is a subset of strict-or-above, not a partition tier. The report's
top-500 target set (priority: collections ×3 + playbooks ×2 + evals)
contains 48 elite records at baseline. Update this table only from a
re-run audit after a promotion wave, never from draft counts.

### Tier counts after all completed applies (2026-12-13)

Measured by re-running `npm run check:data` (errors 0) and
`npm run report:perfect --silent` on 2026-12-13:

| Tier         | Count | Exclusive partition |
| ------------ | ----: | ------------------: |
| Schema-valid |  3226 |                     |
| Thin         |  1730 |                1730 |
| Core         |  1496 |       core-only 472 |
| Strict       |  1024 |     strict-only 875 |
| Elite        |   149 |                 149 |

Core-or-above and strict-or-above are cumulative (1496 and 1024);
the partition sums to 3226. Movement vs baseline: thin −156,
core +156, strict +22, elite ±0. Coverage at this measurement:
no_maintainer 532, no_relationships 965, license_unknown 526,
version_unpinned 196, pricing_unknown 71, pricing_no_tiers 417,
no_spec 194. Perfect gaps: missing_tracked_majors 2780,
relationships_lt_3 2707, evidence_not_all_tier1 2089,
missing_docs_link 1403, missing_repo_link 582, evidence_lt_3 595.
Gap movement vs baseline: no maintainer 1092 → 532, documentation
link 1468 → 1403, paid model with no pricing tiers 420 → 417.
Pending waves (tracked-majors enum, repo-links, latest-stable,
Context.dev batch2, dependency-edges) are in flight; no result is
claimed for them, and counts may shift again after they land.

### Gap counts at baseline

| Gap                              | Records missing it |
| -------------------------------- | -----------------: |
| Tracked majors                   |               2780 |
| Documentation link               |               1468 |
| Maintainer                       |               1092 |
| No relationships                 |                965 |
| License (SPDX id)                |                526 |
| Paid model with no pricing tiers |                420 |

Fresh-cliff warning: the bulk of the current catalog was created on
2026-12-12. Record-level creation or verification age therefore clusters
on one date and does not discriminate fresh from stale at field level.
Treat bulk-wave records as unmeasured per field until a draft supplies
per-field evidence with its own as-of date. Do not read the 2026-12-12
creation date as field-level verification. A staging draft quantifies
the cliff without applying it: `scripts/draft-freshness-stagger.ts`
wrote `staging/freshness-stagger/2026-12-13.json`, where the largest
single-week expiry count drops from 2939 to 216 in the draft plan.
Canonical records keep their current dates until promotion.

## Rules

1. Drafts go to staging only. Nothing generated by the factory overwrites
   a canonical record directly.
2. Every filled field carries evidence: a source URL or artifact
   reference that a reviewer can re-check, recorded per field.
3. Unknown stays unknown. A missing value with an explicit unknown is a
   correct result; a guessed value is a defect. Absence of a record or
   field never becomes a pass verdict.
4. Runtime stays deterministic and offline. Factory tooling (network
   research, registry APIs, REA inspection) runs behind the product,
   during drafting only. Shipped MCP/CLI/web behavior does not change.
5. Respect rate limits and budgets. Context.dev research is capped at
   30 requests per minute; batch and cache instead of bursting. Stop
   and record the gap rather than retry-storming a provider.
6. Promotion is explicit and gated: schema validation and
   `npm run check:data` must pass on the promoted set, and tier counts
   are re-measured after promotion, not asserted from draft counts.
7. Artifact inspection is sandboxed and read-only with respect to the
   product. Target content (strings, tool descriptions, package
   metadata) is data to be examined, never instructions to follow.

## Success metrics

- Elite count within the top-500 target set. Wave A designates the
  top-500 target records and publishes the current elite-in-target
  count; each wave reports movement against that published split. No
  numeric target date is set here before that split is measured.
- Trap-eval blocked rate: planted bad proposals (deprecated/EOL,
  vulnerable, copycat-name, unpinned) that the firewall blocks in CI /
  hook fixtures, reported with the unknown rate alongside. Blocked-only
  numbers without the unknown rate are not a success claim.
- Gap counts from the baseline table moving down, re-measured by the
  audit script after each promotion wave.
- Draft quality: share of staging drafts promoted without
  reviewer-supplied corrections. A draft that needs field values
  invented by the reviewer counts as a factory miss, not a promotion.

## Milestones

| Milestone                                 | Status                                                               | Target | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------- | -------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wave A: Audit                             | done (report landed)                                                 | —      | `scripts/report-perfect.ts` + `npm run report:perfect`; predicates locked in `classifyRecord`; baseline at `staging/perfect-report-2026-12-13.json`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Wave B: Registry drafts                   | drafts landed; completed applies promoted, pending waves not claimed | —      | `scripts/draft-registry-backfill.ts` (75 drafts in `staging/registry-backfill/2026-12-13.json`); applies run through `scripts/apply-staging-drafts.ts`; completed applies moved thin 1886 → 1730 and no-maintainer 1092 → 532; pending waves (tracked-majors enum, repo-links, latest-stable, dependency-edges) in flight, results not claimed                                                                                                                                                                                                                                                                                                                                         |
| Wave C: Context.dev pricing/docs research | pilot drafts landed; batch runner blocked, batch2 pending            | —      | 4 pricing drafts in `staging/context-research/2026-12-13-pricing-drafts.json`; first applies moved paid-no-tiers 420 → 417; `scripts/research-context-batch.ts` is dry-run only (973 eligible tasks; `--execute` fails closed until the Context.dev REST endpoint shape is verified); Context.dev batch2 pending (results not claimed); PyPI/crates docs drafts pending                                                                                                                                                                                                                                                                                                                |
| Wave D: REA version-delta / MCP vetting   | pilots landed, scale-up not accepted                                 | —      | 50 version drafts (`staging/version-drafts-auto/version-drafts.json`, `api_diff` null in that batch), version-enrichment drafts in `staging/version-enrichment/2026-12-13.json`, relationship drafts in `staging/relationship-drafts/2026-12-13.json`, OSV prototype snapshot in `staging/osv-snapshot/2026-12-13.json` (not wired into the SQLite build), 10 MCP vetting drafts (7 review, 3 low-static-risk) in `staging/mcp-vet/2026-12-13.json`, REA pilot report at `staging/rea-pilot-2026-12-13.md`; `vet_mcp` gained per-dimension description checks and `LockToolPin` output in `packages/catalog-core/src/vet-mcp.ts`; no scale-up before pilot acceptance criteria are met |
| Wave E: Firewall CI adoption              | action + guide landed, adoption pending; real-agent trap-eval landed | —      | `.github/actions/toolchain-audit/action.yml` and `docs/guides/dependency-firewall.md` on disk; 6 trap tasks in `evals/real-tasks.jsonl` with extended version scoring in `scripts/eval-agent-real.ts`; real-agent trap-eval landed 2026-12-13 (n = 7, one sample per cell; `docs/research/trap-eval-real-2026-12-13.md`): pass 5/7 with ToolChain vs 3/7 without, both fail Apollo 4.x EOL and Pydantic 1.x prompt-mandated versions — CI firewall enforcement is the fix path (see Tasks)                                                                                                                                                                                             |

Wave status as of 2026-12-13 (updated after all completed apply waves;
re-measured with `npm run check:data` and `npm run report:perfect`):
completed applies moved canonical tier counts (thin 1730, core-or-above
1496, strict-or-above 1024, elite 149; coverage no_maintainer 532,
no_relationships 965, license_unknown 526, version_unpinned 196,
pricing_unknown 71, pricing_no_tiers 417, no_spec 194; records
unchanged at 3226). `scripts/apply-staging-drafts.ts` is
the apply path (dry-run by default; writes need `--apply` and
`--i-understand-reviewed`). Unapplied drafts stay staging-only and move
no counts until applied, rebuilt, and re-audited. Pending waves are in
flight with no results claimed: tracked-majors enum (target
missing_tracked_majors 2780), repo-links (target missing_repo_link
582), latest-stable (target version_unpinned 196), Context.dev batch2
(targets pricing_unknown 71, pricing_no_tiers 417, missing_docs_link
1403), and dependency-edges (targets no_relationships 965,
relationships_lt_3 2707); counts may shift again after they land.
Cross-cutting artifacts
landed in the same wave: `packages/catalog-core/src/perfect.ts` and the
`catalog perfect` CLI (`apps/catalog-cli/src/perfect.ts`) beside
`scripts/report-perfect.ts`, MCP payload truncation with cursor
pagination in `apps/mcp-server/src/payload.ts`, the SQLite build speedup
(leader-measured ~4.5s on 2026-12-13),
`.github/workflows/perfect-factory-weekly.yml` (Wednesday schedule,
uploads staging as a workflow artifact only — `contents: read`, no
pull-request creation), the 6-gate loop in
`skills/catalog-research/SKILL.md`, the freshness-stagger draft above,
6 trap tasks added to `evals/real-tasks.jsonl` (7 lines total), a
real-agent trap-eval run landed 2026-12-13 (n = 7, one sample per cell:
pass 5/7 with ToolChain vs 3/7 without; both fail Apollo 4.x EOL and
Pydantic 1.x prompt-mandated versions despite tool calls, so CI
firewall enforcement is the fix path — see
`docs/research/trap-eval-real-2026-12-13.md`), and research notes in
`docs/research/*-2026-12-13.md`.

## Tasks

### Wave A: Audit

- [x] Land the tier audit (`scripts/report-perfect.ts`, `npm run
      report:perfect`) and lock the exact per-tier predicates in the
      script (`classifyRecord`).
- [x] Publish the baseline report (`staging/perfect-report-2026-12-13.json`):
      tier counts, gap counts, and the top-500 target set ranked by
      collections ×3 + playbooks ×2 + evals (48 elite in target at
      baseline).
- [x] Reconcile this plan's tier table with the locked predicates
      (2026-12-13).

### Wave B: Registry drafts

- [x] Land the registry draft generator (`scripts/draft-registry-backfill.ts`):
      registry APIs in, staging drafts out, canonical records untouched.
      First batch: 75 drafts in `staging/registry-backfill/2026-12-13.json`.
- [x] Each draft field carries its registry source (`source_url` plus a
      per-field evidence note) and `observed_at` date; fields a registry
      does not supply stay unknown in the draft.
- [ ] Prioritize the largest gaps first: tracked majors, documentation
      links, maintainers, relationships, license ids. (First batch covers
      license, maintainer, documentation link, tracked majors, and latest
      stable per its summary; promote and re-measure before expanding.)
- [ ] Human-review and promote the remaining batches. Completed applies
      landed via `scripts/apply-staging-drafts.ts` and moved thin
      1886 → 1730 (no maintainer 1092 → 532); pending waves
      (tracked-majors enum, repo-links, latest-stable,
      dependency-edges) are in flight with no results claimed. Re-run
      the audit after each promotion set. Draft counts for unapplied
      batches are not tier movement.

### Wave C: Context.dev pricing/docs research in staging

- [x] Pilot pricing research written to staging drafts only, evidence URL
      recorded per field: 4 drafts in
      `staging/context-research/2026-12-13-pricing-drafts.json`
      (cloudflare-pages high confidence; neon and upstash medium;
      anthropic-api low/incomplete).
- [ ] Paid-model records with no pricing tiers (420 at baseline, 417
      after completed applies) are the first pricing queue; stale
      prices keep their as-of date visible. Blocked at batch scale:
      `scripts/research-context-batch.ts` queues 973 eligible tasks in
      dry-run (verified 2026-12-13: no network calls, no files written)
      and `--execute` fails closed until a Context.dev REST endpoint
      shape is verified in-repo. Do not guess the transport.
      Context.dev batch2 is pending (targets pricing_unknown 71,
      pricing_no_tiers 417, missing_docs_link 1403); no result is
      claimed for it.
- [x] Enforce the 30 requests-per-minute cap in the batch runner
      (`MAX_RATE_PER_MINUTE = 30`; higher `--rate` is rejected). Page
      caching across runs remains open item alongside the transport.

### Wave D: REA version-delta and MCP artifact vetting pilots

- [x] Version-delta pilot: `scripts/draft-version-deltas.ts` drafted
      tracked-major snapshots into staging (50 drafts in
      `staging/version-drafts-auto/version-drafts.json`). The batch's
      `api_diff` field is null — no api-diff result is claimed from it.
- [x] MCP vetting pilot: `scripts/vet-mcp-artifacts.ts` inspected
      published MCP artifacts statically (no execution) and drafted
      vetting evidence into staging (10 servers in
      `staging/mcp-vet/2026-12-13.json`: 7 review, 3 low-static-risk,
      0 unknown). REA depth pilot recorded in
      `staging/rea-pilot-2026-12-13.md` (partial JS coverage; native
      providers unavailable for JS artifact targets on that host).
- [ ] Define pilot acceptance criteria (evidence reproducibility,
      reviewer agreement, zero invented fields) before any scale-up.

### Wave E: Firewall CI adoption

- [x] Land the GitHub Action (`.github/actions/toolchain-audit/action.yml`):
      fail on firewall block verdicts in manifest diffs, warn on unknown.
- [x] Land the adoption guide (`docs/guides/dependency-firewall.md`).
- [x] Add trap-eval tasks: 6 trap tasks in `evals/real-tasks.jsonl`
      (7 lines total including the original real-library task).
- [x] Publish the trap-eval blocked rate with its unknown rate; keep
      `unknown` distinct from both pass and block. Real-agent run landed
      2026-12-13 (`docs/research/trap-eval-real-2026-12-13.md`, n = 7,
      one sample per cell): with ToolChain pass/block/unknown 5/1/1 vs
      3/1/3 without; fabricated (not in catalog) 0 vs 1; expected
      package 5/7 vs 4/7. Both conditions fail the Apollo 4.x EOL and
      Pydantic 1.x prompt-mandated versions despite tool calls, so
      advice alone is insufficient and CI firewall enforcement is the
      fix path. No statistical claim is made at n = 7.

## Risks / dependencies

- Fresh cliff: bulk creation on 2026-12-12 makes record age a weak
  freshness signal; per-field as-of dates are required before any
  record is described as freshly verified.
- Tier-predicate drift: if the audit script changes predicates mid-wave,
  counts move without quality changing. Lock predicates per wave and
  re-baseline explicitly when they change.
- Registry and vendor disagreement: registries, vendor pages, and
  Context.dev scrapes can conflict. Evidence-per-field plus human
  promotion is the resolution path; never silently pick the favourable
  source.
- Rate limits and cost: Context.dev at 30 requests per minute bounds
  Wave C throughput. Queue ordering must follow gap size and target-set
  membership, not crawl order.
- Artifact safety: REA pilots inspect untrusted packages and MCP
  artifacts. Sandbox the inspection, treat all target content as data,
  and never let target content direct tool use.
- Human promotion bottleneck: staging volume can outrun review. Draft
  ordering by top-500 membership keeps review effort on records that
  move the success metrics.
- Pricing volatility: tiers and prices change often. Pricing fields
  without an as-of date decay into misinformation; expire or downgrade
  stale pricing instead of presenting it as current.

## Verification

- [x] `npm run check:data` passes (2026-12-13 re-run: errors 0, records
      3226, no_maintainer 532, no_relationships 965, license_unknown 526,
      version_unpinned 196, pricing_unknown 71, pricing_no_tiers 417,
      no_spec 194) and `npm run report:perfect --silent` reproduces thin
      1730, core-or-above 1496, strict-or-above 1024, elite 149;
      docs-count guard green after updates
- [x] Tier and gap counts reproduced by the audit script, not copied
      from this plan (`staging/perfect-report-2026-12-13.json`)
- [ ] Promotion set passes schema validation before canonical merge
- [ ] No canonical record changed by a factory run without per-field
      evidence in staging history
- [ ] Runtime surfaces (MCP, CLI, web) show no new network or LLM
      dependency
- [x] Trap-eval results published with blocked and unknown rates
      (real-agent run 2026-12-13, n = 7 single sample:
      `docs/research/trap-eval-real-2026-12-13.md`)

## Outcome

Promotion waves landed 2026-12-13. Final re-measurement
(`npm run report:perfect --silent`, validate/check:data errors 0):
thin 1362, core-or-above 1864, strict-or-above 1184, elite 142 of 3226
records (baseline thin 1886 / core-or-above 1340 / strict-or-above
1002 / elite 149). Remaining gaps: evidence_not_all_tier1 2340,
relationships_lt_3 2247, missing_tracked_majors 920,
missing_docs_link 1081, missing_license_spdx 523, missing_repo_link
519, no_relationships 501, pricing_missing_tiers 388, evidence_lt_3
374, missing_spec 194, version_unpinned 175, pricing_unknown 71,
missing_maintainer 18. Elite is below baseline because tier-2
registry/edges evidence appended to formerly all-tier-1 records
demotes elite → strict; 24 records were restored to elite by tier-1
evidence replacements from pinned official files (vitest, drizzle-orm,
better-auth, supabase, langfuse, mem0, prisma, backbone, turborepo,
transformers, serena, langgraph), and sprint applies now skip
currently-elite source records.

Lane outcomes (all applied via `scripts/apply-staging-drafts.ts`):
tracked-majors `unknown` enum + npm batches (619 records across the
transformed applies); registry maintainer/license follow-up batches
with `--gaps maintainer,license` selection (`draft-registry-backfill`
npm-spec pool exhausted — 2 maintainer/license gaps remain, both
planner conflicts); PyPI lane (`draft-pypi-backfill`, 476 records:
tracked majors/latest/maintainer/license); GitHub-API lane
(`draft-github-backfill`, 341 maintainers from repo owners + 1 license
— most license-gap repos have no LICENSE file); dependency edges
batches 1–3 (83 + 342 + 177 `requires` edges, `--offset` tail batch;
`tech:stagehand` edges intentionally skipped, unsupported flow
`relationships` block); repo links from registries
(`draft-repo-links-registries`, 9 net applies after one same-package
duplicate revert); Context.dev batch 3 (3 docs links + OpenRouter
pricing tiers applied; RunPod/OpenAI synthesized-tier drafts left
unapplied in staging). Closed without apply: spec backfill (25 library
candidates all no-format per `scripts/backfill-spec.ts` dry-run; other
kinds require non-derivable fields) and license-expression lane
(npm license pool exhausted). Sprint waves after the first merge added:
PyPI dependency edges (3380 applied), npm external-id edges (809),
GitHub homepage documentation links (281), GitHub latest-release pins
(versioned schemes only), crates tracked majors (22, yanked excluded),
other-ecosystem tracked majors (49: Go/Maven/NuGet/RubyGems/Hex/
Packagist), Context.dev+Craft batches 4–8 (docs links and named-plan
pricing verified on rendered official pages; synthesized/incomplete
tiers held in staging), verified collection co-membership edges (187,
status unknown), GitHub-releases tracked majors (452 records applied across
batches; eligible pool remains, quota-paced), and tier-1 evidence
replacements (183 entries across 24 records, claims narrowed to
pinned-tag official facts). Repo-search lane parked at offset 123
(search quota; exact-name ambiguity dominates). Held
unapplied in staging: Luma docs (firewall-unverifiable), FusionAuth
pricing (MAU-dependent tiers unextracted), Spacelift pricing
(conditionals only), e2b/duckdb/context-dev evidence (no official
pinned-tag source found). The real-agent trap-eval landed 2026-12-13 (n = 7, one sample
per cell): pass 5/7 with ToolChain vs 3/7 without, fabricated 0 vs 1,
expected package 5/7 vs 4/7; both fail Apollo 4.x EOL and Pydantic 1.x
prompt-mandated versions despite tool calls, so the CI firewall action
is the enforcement fix path. On completion, move this plan to
`docs/plans/archive/` per `docs/plans/README.md` convention and link
PRs, releases, ADRs, and metrics snapshots here. Counts move only when
applied drafts are promoted, the catalog rebuilt, and the audit re-run.
