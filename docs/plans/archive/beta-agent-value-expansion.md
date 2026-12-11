# Plan: Beta — agent-first value expansion

Date: 2026-12-11
Status: active
Owner: @lawand12-dev

## Goal

Make ToolChain the pre-flight layer every AI agent runs before coding: pick the
stack, pin exact versions, vet MCP servers and skills, block bad dependencies,
and produce one verifiable decision receipt — free, deterministic, offline-capable.

The owner currently curates MCPs and skills by hand. Beta productizes that
curatorship: an agent states a task and constraints, ToolChain returns a
complete, evidence-linked stack for the project **and for the agent itself**
(libraries + MCP servers + skills), with pins, permissions, license/security/
lock-in facts, rejected alternatives, and explicit unknowns. No LLM in the
query path, no installer, no universal winner score.

## Why now: research evidence

All items below surfaced via Context.dev research on 2026-12-11. Numbers are
study-scoped, not population rates; direction is consistent across studies.

### Round 1 — stack/dependency/tool selection failures

- Library choice drives outcome: 170 libraries × 61 scenarios × 6 LLMs, up to
  **84% code-quality difference** between functionally similar libraries;
  failures include incorrect/deprecated/nonexistent APIs.
  <https://arxiv.org/abs/2509.11132>
- Library hallucinations: 1-char misspellings trigger hallucinations in up to
  **26%** of tasks; fabricated library names accepted in up to **99%**;
  time-based prompts up to **85%**.
  <https://arxiv.org/abs/2509.22202>
- Vulnerable pins: 117,062 agent/human PR dependency changes — agents select
  known-vulnerable versions **2.46% vs 1.64%** (humans); **36.8%** of agent
  vulnerable picks need a major-version fix vs **12.9%** human; net **+98**
  vulnerabilities (agents) vs **-1,316** (humans).
  <https://arxiv.org/abs/2601.00205>
- Phantom versions: Sonatype found **27.76%** hallucination across ~37,000
  dependency-upgrade recommendations, >10,000 versions nonexistent.
  <https://blog.codacy.com/ai-coding-assistant-dependency-version-selection-risks-stale-bleeding-edge-or-non-existent>
- Tool bloat collapses selection: retrieval before selection cut prompt tokens
  **>50%** and raised tool-selection accuracy **13.62% → 43.13%**.
  <https://arxiv.org/abs/2505.03275>
- Agents ignore process instructions: only **38.4–52.5%** adherence even when
  requirements are in the prompt.
  <https://arxiv.org/abs/2612.12229>
- MCP discovery is manual: MCP standardizes connection, not selection;
  recommendation research flags manual search and exposure bias to famous
  servers. <https://arxiv.org/abs/2604.17234>
  <https://arxiv.org/abs/2503.23278>
- Deprecated APIs persist from training: e.g. **37.4%** of GPT-3.5-generated
  API calls deprecated in one cited study; evolving-API studies report high
  deprecated-usage rates across models.
  <https://arxiv.org/abs/2609.25786> <https://arxiv.org/abs/2604.09515>
- Logic hallucinations dominate code failures, up to **76.4%** in one study.
  <https://arxiv.org/abs/2612.12651>
- Trust deficit: Stack Overflow 2025 — **66%** frustrated by almost-right AI
  answers, **45.2%** say debugging AI code takes longer, **46%** distrust
  accuracy vs **33%** trust. <https://survey.stackoverflow.co/2025/>

### Round 2 — adjacent failures ToolChain can also address

- **False completion / overconfidence.** Silent semantic failures dominate
  failing runs (**80%** Llama 4, **68%** GPT-5 in one study);
  agents succeeding 22% of the time predict 77% success.
  <https://arxiv.org/abs/2603.25764>
  <https://arxiv.org/abs/2602.06948>
- **Insecure generated code.** 3,500 artifacts / 7 LLMs: **55.8%** contain at
  least one identified vulnerability. With experienced guidance, secure-code
  rates rise from ~65% to **94–100%** — knowledge injection works.
  <https://arxiv.org/abs/2604.05292>
  <https://link.springer.com/chapter/10.1007/978-3-031-92886-4_8>
- **Setup failures.** SetupBench: **38–69% wasted steps**, hallucinated task
  constraints, missing implicit tooling, non-persistent environment config.
  <https://arxiv.org/abs/2507.09063>
  Deployment agents also fabricate dependencies.
  <https://arxiv.org/abs/2611.23305>
- **Wasted spend on failures.** Failed trajectories: 17% of tasks, **32%** of
  spend; repeated failure signatures dominate cost.
  <https://arxiv.org/abs/2610.22732>
- **MCP supply-chain risk.** 414 audited exposed MCP servers: **91.8%** lack
  OAuth, 68 reportable vulnerabilities, 687 shell-capable tool instances.
  OX Security: prompt injection / tool poisoning in **22%** of flagged MCP
  servers; **83%** have code that cannot be independently verified.
  <https://arxiv.org/abs/2608.00150>
  <https://prnewswire.com/news-releases/ai-agents-are-taking-orders-from-strangers-ox-security-research-finds-302948335.html>
- **Skill supply-chain risk.** **26.1%** of sampled skills contain ≥1
  vulnerability (prompt injection, data exfiltration 13.3%); skills bundling
  scripts 2.12× more likely vulnerable. Snyk ToxicSkills: prompt injection in
  36% of sampled skills.
  <https://arxiv.org/abs/2602.12430>
  <https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/>
- **License constraint failures.** Coding agents struggle to recognize and
  preserve license constraints, including copyleft, in controlled experiments.
  <https://arxiv.org/abs/2611.23299>
- **Abandonment risk.** 81% of studied projects rely on outdated dependencies;
  16% unmaintained >1 year; advisories on abandoned packages unfixed upstream
  **15–25%** vs single digits for active packages.
  <https://arxiv.org/abs/2206.10358>
  <https://safeguard.sh/resources/blog/safeguard-research-abandoned-dependency-risk-study>
- **Inefficiency by default.** LLM Python taxonomy: logic inefficiencies
  60–74% in weakest models; sub-optimal memory 18.7%, time complexity 18.5%.
  <https://arxiv.org/abs/2503.06327>
- **Long-horizon forgetting.** Agents lose constraints across turns/sessions
  and repeat fixes; lessons in context are forgotten between sessions.
  <https://arxiv.org/abs/2610.31846> <https://arxiv.org/abs/2604.11978>

## Problem map: failure → today → beta addition

| Failure class              | ToolChain today                                                                | Beta addition (free, deterministic)                                       |
| -------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Fabricated package/version | Closed 288-record catalog, `resolve_entity`                                    | B1 dependency firewall verdict for agent-proposed deps                    |
| Stale/vulnerable pin       | Versions, EOL, CVSS advisories, manifest audit                                 | B1+B4 structured blockers + exact pin to copy                             |
| Wrong/famous tool pick     | `select_stack`, compare, facets                                                | B2 spec-scored MCP/skill self-stacking                                    |
| Tool-schema bloat          | Core profile (5 tools, ~2,215 tok), budgets                                    | B8 core-first contract everywhere; measured in eval                       |
| Ignored instructions       | Skill/prompt prose, starter-kit text                                           | B4 machine verdict receipt (blocking/warnings arrays)                     |
| Insecure code patterns     | Playbooks, permission notes in stacks                                          | B3 per-kind security guidance cards from records/playbooks                |
| Setup hallucination/waste  | Starter kit, install suggestions (approval-gated)                              | B5 prerequisites/env/config sections from spec only; gaps = unknown       |
| Poisoned MCP/skill pick    | `security.*` fields, prompt-injection validation, spec filters                 | B6 vetting verdict: permissions, read-only, blast radius, auth, freshness |
| License violations         | `license_spdx` filters, copyleft audit flags                                   | B8 license policy parameter enforced in select/audit verdicts             |
| Abandoned dependency       | Lifecycle, `last_verified_at`, OpenSSF, revisit triggers                       | B7 maintenance-risk dimension in compare/select from existing facts       |
| Deprecated API use         | 11 version snapshots + 12 staging drafts, since-cutoff notes, Context7 handoff | B9 promote drafts; snapshots for top agent-used records first             |
| Cross-session forgetting   | `changes_since`, ADR output, signed catalog                                    | B10 pin manifest `toolchain.lock.json` + drift check in audit             |
| Unproven value claims      | Retrieval eval (recall@5 0.958)                                                | B11 agent-with vs agent-without task eval, published metrics              |

## Scope

In scope (beta):

- B1. Dependency firewall: check agent-proposed name+version against catalog;
  verdict `pass | block | unknown` with reason codes (not in catalog, version
  not pinned/tracked, EOL, known advisory ≥ threshold, copyleft vs policy).
  Unknown outside catalog is stated, never treated as safe.
- B2. Self-stacking v2: MCP servers and skills scored on verified spec fields
  (`transports`, `read_only`, `auth_methods`, `blast_radius`, permissions,
  execution model) against task constraints, not token overlap alone.
  Record depth: `agent_skill` 8 → ≥20, `mcp_server` 14 → ≥30, `ai_model`
  8 → ≥16, each with complete spec or explicit unknowns. Blueprint/starter kit
  emits agent tooling bundle (MCP config + skill suggestions, approval-gated).
- B3. Security guidance cards: per-kind pitfalls from existing records and
  playbooks (auth, file ops, DB queries), attached to stack/compare output.
  Deterministic excerpts only; no generated security advice.
- B4. Pre-flight receipt: one structured verdict combining audit + selection +
  versions + license + unknowns + `catalog_version`; `blocking[]` /
  `warnings[]` arrays an agent must surface verbatim.
- B5. Setup pack honesty: prerequisites, env vars, config keys surfaced only
  when declared in record spec; everything else listed under unknowns.
- B6. Tool vetting: MCP/skill verdict from existing security/spec fields,
  including explicit "cannot be verified from catalog" where applicable.
- B7. Maintenance-risk dimension derived from lifecycle, verification age,
  OpenSSF score, tracked-major status. No invented scores.
- B8. License policy (`permissive-only | no-copyleft | any`) enforced as
  blockers in B1/B4; core-first tool routing documented identically on all
  surfaces (fix stale "15 tools" counts).
- B9. Version-delta coverage: human-review/promote staged drafts; prioritize
  snapshots for records agents use most (frameworks/runtimes first).
- B10. Pin manifest output + drift detection on re-audit; starter kit records
  catalog version + decision receipt for cross-session reuse via
  `changes_since`.
- B11. Beta eval: frozen tasks in `evals/tasks.jsonl` run with vs without
  ToolChain; metrics = fabricated deps blocked, vulnerable/EOL picks avoided,
  license blockers hit, wrong-tool picks, tokens/steps, task success.
  Publish results under `docs/metrics/`.
- B12. Model–task fit for the `ai_model` layer: expand model records with
  task-class fit (routine vs deep-reasoning vs long-context vs multimodal),
  context limits, cost tier (verbatim known prices only), license/open-weight
  status. Deterministic fit + escalation guidance in compare/select —
  start at the cheaper adequate class, escalate on verification failure.
  Never a universal best-model claim (Round 3 evidence).

Out of scope (explicit):

- Code execution, package installation, shell commands on behalf of the user.
- LLM ranking/recommendation in the query path; live web/registry checks at
  query time (staging + human promotion only, as today).
- Universal quality scores or declared winners; accounts/telemetry; paid tiers
  for core catalog queries (beta distribution stays free).
- General repository context retrieval (code tools own that), general SAST
  (scanners own that), general-purpose memory products. ToolChain supplies
  pre-code inputs, verdicts, and evidence only.

## Milestones

| Milestone                          | Status | Notes                                         |
| ---------------------------------- | ------ | --------------------------------------------- |
| B1+B4 firewall + receipt           | done   | Highest proof value; reuses audit internals   |
| B2 self-stacking v2 + depth        | done   | Needs record authoring/promotion passes       |
| B3+B6 guidance + vetting           | done   | Playbook/record excerpts; no new data feeds   |
| B5+B7+B8 setup/license/maintenance | done   | Mostly surfacing existing fields as verdicts  |
| B9+B10 snapshots + pin manifest    | done   | Draft review tasks already staged             |
| B11 eval + published metrics       | done   | Gate for beta claims                          |
| B12 model–task fit                 | done   | `ai_model` depth 8 → ≥16 with task-class spec |

Sequence: B11 harness skeleton first (measure baseline), then B1/B4, then B2.

## Tasks

- [x] Fix stale tool counts ("15" → 17) in README and catalog-research skill.
- [x] B11: task set + with/without runner + metrics snapshot format.
- [x] B1: firewall verdict in core + MCP/CLI surface + reason-code tests.
- [x] B4: pre-flight receipt composing existing audit/select/version outputs.
- [x] B2: spec-based MCP/skill scoring in blueprint/select; depth passes for
      `agent_skill`, `mcp_server`, `ai_model` with spec-completeness checks.
- [x] B3/B6: guidance cards + vetting verdict from records/playbooks.
- [x] B5/B7/B8: setup unknowns, maintenance dimension, license policy blockers.
- [x] B9: reviewed all drafts — lock-in promoted 10/11 (R2 skipped:
      record contradicts high), TiDB 7 snapshot promoted, 11 version
      drafts skipped as incomplete/ambiguous (left in staging).
- [x] B10: `toolchain.lock.json` emit in starter kit + CLI; drift checked
      via `catalog check name@installed` against pins.
- [x] B12: model task-class spec fields + fit/escalation rules + depth pass.
- [x] Docs: update ROADMAP milestones with beta outcomes and metrics link.

## Risks / dependencies

- Closed world: 324 records. Anything outside catalog must verdict `unknown`,
  never pass. Growth by promotion only; weekly bot output stays in staging.
- Agents may ignore outputs (38–52% process adherence). Mitigation: structured
  blockers, not prose; prove effect with B11 before claiming impact.
- Record freshness: deterministic retrieval over stale facts is still wrong.
  `last_verified_at` tiers and revisit triggers must stay visible in verdicts.
- Scope creep into "registry of everything" destroys the small/simple moat
  and the maintenance budget. Depth only where agents err: MCPs, skills,
  models, top frameworks.
- License/security fields are evidence, not legal advice or a security audit.
  Wording in verdicts must say so.

## Verification

- [x] `npm test` green incl. new verdict/reason-code tests
- [x] `npm run validate`, typecheck, lint green
- [x] HTTP/stdio parity green for any new/changed tool surface
- [x] `npm run report:tokens` re-measured; core profile stays default on stdio
- [x] B11 baseline published under `docs/metrics/` before beta claims in README
- [x] Clean-room tarball smoke still passes

### Round 3 — model routing and directory decay (added 2026-12-11)

- **No universal best model; task type drives the gap.** Across 21 routing
  methods on five benchmarks, routers stay far below the per-task oracle and
  learned routers often fail to beat always calling the strongest model —
  task-type-aware deterministic rules are a safer beta bet than learned
  routing. <https://arxiv.org/abs/2608.23023>
  <https://arxiv.org/abs/2603.04445> <https://arxiv.org/abs/2606.22902>
- **MCP directories rot fast.** Measurement study: 8,890 of 16,950 entries
  (**52.4%**) discarded as placeholder/inactive/no-code; MCP Market only
  **26.4%** passed validation. <https://arxiv.org/abs/2509.25292>
- **Dead on arrival is common.** Serverdex (2026-12-09): 518 dead MCP
  servers, most quit within 90 days; **116 (22.4%)** had their last commit
  before registry listing. <https://serverdex.io/articles/abandoned-mcp-servers>
- **Registry descriptions drift.** 89-day measurement: MCP registry
  descriptors go stale unevenly, so listing copy cannot be trusted as
  current fact. <https://arxiv.org/abs/2608.00997>

These map to beta items B2 (fit requires verified spec, not listing copy),
B7 (maintenance risk), B11 (publish measured eval, not directory badges),
and new B12 (model–task fit).

## Prior-art autopsy: neurynae/toolcairn-mcp (added 2026-12-11)

Direct competitor attempt: "MCP server that helps AI agents find, compare,
and verify the right tools for any build task — across 35+ open-source
registries." <https://github.com/neurynae/toolcairn-mcp>

### Observations (verified via GitHub/npm/site, 2026-12-11)

- Created 2026-04-07; last code commit **2026-05-11** (v1.1.2 launch +
  security-email tweak). ~7 months of silence since.
- **1 contributor, 73 contributions.** Stars 3, forks 0.
- **0 issues ever** (`type:issue` total 0). 20 PRs: 19 Dependabot, 10 still
  open/stale since 2026-07-02. One release: v1.1.2.
- npm `@neurynae/toolcairn-mcp`: 506 downloads in last 30 days — residual
  use, not zero, but no growth signal.
- Website still live but drifted: homepage says **v0.8.5 / 12,000+ tools**
  while README claims **30,000+ tools / 35+ registries / v1.1.2**.
- Public repo is the MCP client only. Graph engine, search pipeline, and
  indexer are **closed-source** (separate private `toolcairn-engine` repo,
  per commit history: Memgraph + Qdrant). Search/compare/stack proxy a
  ToolCairn Cloud API behind account/JWT auth and daily quota; usage
  telemetry on by default (opt-out).
- Own commit history documents identity-quality debt: `next` resolving to
  `alibaba-fusion/next`, `turbo` to a BPMN engine, no UNIQUE constraint on
  tool names, a size gate silently skipping 27+ canonical tools
  (facebook/react, microsoft/vscode, tensorflow…), scan resolver rewritten
  in v1.0.1 after mis-classifying scoped/cased/colliding names.
- Init is invasive: writes `.toolcairn/`, `CLAUDE.md`, `.mcp.json`,
  `.gitignore` into user repos synchronously before MCP `initialize`
  (v1.0.2 fix, racing Claude Code's ~10s startup window).
- v1.1.2 was mostly discoverability/AEO polish: 28 npm keywords, aligned
  Smithery/Glama/PulseMCP/MCP.Directory listings. No published eval.

### Inferences: mistakes that likely killed it

1. **Breadth treadmill.** Live-indexing 30k tools across 35+ registries is a
   permanent crawl + entity-resolution cost. A solo maintainer ran a launch
   sprint (Apr 7–May 11) and stopped; the graph then rots silently.
2. **Closed core = unforkable.** MIT client is useless without the private
   cloud. When the maintainer stops, the product dies with the repo open —
   and nobody can verify rankings, so trust never forms.
3. **Friction stack.** Signup + browser OAuth + 90-day credential expiry +
   daily quota + default-on telemetry, against ToolChain's zero-install,
   no-account, offline posture.
4. **Distribution before proof.** Directory badges and keyword stuffing
   before any measured eval or adoption evidence. Stars stayed at 3.
5. **Identity debt.** Auto-built graph with name collisions and no unique
   constraint produced wrong-tool answers — the exact failure
   `resolve_entity`'s refuse-to-merge rule prevents.
6. **Complexity spent on plumbing.** 16 tools, clarification sub-loops,
   repo-writing init, quota carve-outs — surface area grew faster than
   verdict quality.

### Guardrails for ToolChain (already in plan scope, now evidence-backed)

- Closed-world, small, verified catalog; growth by staging + human
  promotion, never live crawl in the query path (B1/B2, out-of-scope list).
- Offline SQLite bundle + signed catalog survive maintainer silence:
  records remain usable and verifiable with no server.
- No account, no quota, no telemetry — core queries free (B11 measures
  value; distribution follows proof, not badges).
- Canonical IDs and refuse-to-merge resolution over auto-graph names.
- Depth only where agents err (MCP/skills/models), with spec-completeness
  gates — do not become another stale directory (Round 3 evidence).

## Outcome

Implemented 2026-12-11 on `feat/100x-speed-tokens-features`:

- B1+B4: `evaluateDependencyProposals` + preflight receipt in core;
  `check_dependencies` MCP tool (full profile, 18th tool); receipt on
  `select_stack`; CLI `catalog check` (exit 1 on block).
- B2: spec-fact scoring for MCP/skill/model candidates; depth shipped —
  mcp_server 14→30, agent_skill 8→20, open-weight ai_model 8→16
  (324 records total, validate green).
- B3: per-pick guidance (avoid-when; security note in full detail).
- B5: starter-kit Setup Prerequisites section (catalog facts only).
- B6: vetting block in firewall verdicts for MCP/skill/model records.
- B7: maintenance_risk per check from lifecycle/verification facts.
- B8: license policy gate (`permissive-only|no-copyleft|any`, default
  no-copyleft in firewall tool/CLI); stale 15/17 counts fixed to 18.
- B9: lock-in promoted 10/11; TiDB 7 snapshot promoted; Hono 5, npm 12,
  Vercel 69 majors promoted after registry verification
  (Hono/npm snapshots added); remaining drafts left in
  staging with recorded skip reasons.
- B10: `toolchain.lock.json` pin manifest in starter kit + CLI emit.
- B11: `scripts/eval-agent-tasks.ts` deterministic proxy eval;
  baseline in `docs/metrics/beta-eval-baseline-2026-12-11.md`
  (324 records: task_pick 12/12, fabricated 4/4, EOL 5/5,
  vulnerable 1/1, license 5/5).
- B12: `fitModelsForTask` + CLI `catalog models` + blueprint scoring.

Gates: 369+ tests green, typecheck/lint/validate/build green,
parity green, retrieval recall@5 0.950 (was 0.958 at 288 records),
benchmark all-pass, stdio/HTTP/clean-room smokes pass. Full-profile
tools/list 18,639 B (~4,660 tok); core unchanged 8,859 B (~2,215 tok).
Publish still gated on owner approval. Research basis recorded
2026-12-11 via Context.dev; primary sources linked per claim.
