# Plan: Competitor Analysis & Agent Pre-Code Gate Build

Date: 2026-12-12
Status: active
Owner: @lawand12-dev

Evidence note: competitor claims researched via Context.dev web-search/scrape on
2026-12-12 (request IDs in Sources). Vendor/secondary claims marked where the
official page was not scraped. Re-verify before using any claim in marketing.

## Goal

Launch ToolChain as the open, offline, deterministic **pre-code decision layer**
for coding agents — choose, pin, firewall, and lock stack/tool decisions with
primary-source evidence — without duplicating enterprise SCA, malware intel,
or docs-retrieval engines that competitors already operate better.

Success = an agent cannot silently install a deprecated/EOL/vulnerable/copycat
component, drift from recorded decisions, or invent a version, when ToolChain
is in its loop; and we can prove the effect with a published downstream
benchmark.

## Verdict in one line

Someone beats us on almost every single piece. Nobody found ships the full
combination: cross-kind catalog (libraries, frameworks, models, MCP servers,
skills) + compatibility graph + evidence/unknowns per claim + offline local
audit/firewall + decision lock + published agent-behavior benchmark.

Corrections to earlier assumptions (2026-12-12 research):

- Install-time firewall hooks **do exist**: Socket Firewall, Endor Package
  Firewall + Agent Governance, Sonatype Nexus Repository Pro+.
- Live MCP tool scanning **does exist**: Invariant `mcp-scan` (tool poisoning,
  shadowing, rug-pull pinning, runtime proxy guardrails).
- Docs stack-locking **does exist**: Docfork Cabinets hard-locks agent docs
  context to a verified stack.
- Secure-version selection via MCP **does exist**: Sonatype Guide / Agent P
  delivers real-time secure versions and autonomous updates to coding agents.
- Skills.sh already runs three scanners (Gen Agent Trust Hub, Socket, Snyk),
  and a malicious skill still passed all three (Trail of Bits bypass demos).

## Competitor matrix

| Competitor                                                                | Better than ToolChain at                                                                                                                                                                                               | ToolChain edge vs them                                                                                                    | Build implication                                                                                                                                                |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Socket Firewall (`sfw`)                                                   | Actual install interception: proxy wraps npm/yarn/pnpm/pip/uv/Cargo, blocks malware at any depth, free no-key tier, Replit agent installs                                                                              | No stack choice, compat graph, licence/version rationale, or MCP/model catalog. Malware policy only                       | Do not build malware intel. Package our firewall as agent hook + suggest wrapping installs with `sfw`. Docs: compose, don't compete                              |
| Endor Labs (Package Firewall, Agent Governance, AURI Fix)                 | Native hooks in Claude Code/Codex/Cursor/Devin, install interception, governance policies, autonomous remediation incl. code-level mitigations                                                                         | Enterprise SCA bundle. No open cross-kind decision catalog, no offline evidence ledger                                    | Closest threat. Our wedge: free/open/offline pre-code decisions + lock + benchmark. Hook MVP must reach Claude Code first; enterprise governance is out of scope |
| Sonatype Guide / Agent P / Nexus Repository Pro+                          | Real-time threat intel, secure-version selection via MCP to Copilot/Claude/Codex, autonomous updates/validation, repo-level blocking of packages/models/MCP servers at request time                                    | Paid enterprise, Maven-heritage. No public offline catalog, models/skills/framework trade-off graph, or explicit unknowns | Closest feature twin for `pin_for`. Differentiate on openness, breadth, evidence, compat. Never claim we out-intel Sonatype                                      |
| Snyk (Evo, Agent Fix, MCP)                                                | Vuln detection→fix loop: reachability/exploitability/breakability, 35k expert fixes, autonomous remediation agents                                                                                                     | Post-write remediation, not pre-choice selection. Closed intel                                                            | Handoff/integration only. ToolChain prevents bad choice; Snyk fixes code already written                                                                         |
| Invariant `mcp-scan`                                                      | Live MCP security: scans installed server configs (Claude/Cursor/Windsurf), tool-poisoning/prompt-injection detection, tool shadowing, rug-pull detection via tool-description hashing, proxy guardrails (PII/secrets) | Security scanner, not a catalog. No stack/licence/compat decisions. Some modes share tool descriptions with Invariant API | Adopt the pinning concept for MCP configs in StackLock (hash `tools/list`). Recommend `mcp-scan` in setup packs. Do not build a guardrail proxy                  |
| Docker MCP Catalog + Gateway                                              | Curated distribution: 300+ verified signed container images, SBOM signatures, provenance, runtime signature verification, profiles, container isolation                                                                | Distribution/packaging strength, not decision evidence across libraries/models. Catalog-listed servers only               | Our MCP records stay metadata+verdicts. List in Docker catalog later via registry steps; don't build signed image pipeline                                       |
| Glama                                                                     | Breadth (136k servers by its count), TDQS tool-definition grades, security metadata (dependency vulns, declared permissions)                                                                                           | Directory scores, no per-claim primary evidence, compat graph, or unknowns                                                | Import-grade signals only as externally-sourced evidence with tier labels, if licence allows. Compete on decision quality for top servers, not count             |
| Smithery (now Arcade)                                                     | Install/hosting UX, quality score (metadata, config UX, capability quality per tool)                                                                                                                                   | Source reports connection services ended 2026-10-31; verify current state in spike. No evidence ledger                    | Directory listing target, not a feature model to copy                                                                                                            |
| Official MCP Registry / GitHub MCP Registry                               | Canonical ownership/publisher verification, publish pipeline we already target (`server.json`)                                                                                                                         | Ownership only, no vetting of behaviour/permissions content                                                               | Publish path (existing). Ownership ≠ safety must be stated in our vetting output                                                                                 |
| Docfork Cabinets                                                          | Docs context hard-lock to a verified stack (10k+ libraries), team cabinets, ~200ms retrieval (secondary-source claims; verify by trial in spike)                                                                       | Docs-only lock. No dependency firewall, licence/audit, MCP vetting, or decision drift vs manifests                        | StackLock must be stronger: decisions + pins + MCP fingerprints checked against actual repo files, not just docs filtering                                       |
| Context7 + alternatives (DeepWiki, GitMCP, Ref, Grounded Docs, XERJ, Nia) | Versioned/private/repo docs retrieval at depth; local-first variants exist                                                                                                                                             | Docs retrieval only; no selection/firewall/audit layer                                                                    | Keep handoff strategy. `context_pack` references docs IDs; never duplicate docs corpora                                                                          |
| Google deps.dev (Open Source Insights) + OSV + OpenSSF Scorecard          | Raw dependency data at scale: versions, licences, advisories, dependents across npm/PyPI/Maven/Go/Cargo/NuGet/RubyGems; free API, historical data                                                                      | Raw data, no curated compat/pitfall/unknowns layer, no agent-native verdicts                                              | Use as enrichment source for flagship records alongside existing registry/OSV checker. Attribute CC BY 4.0                                                       |
| skills.sh scanners + Anthropic enterprise skill scanning                  | Marketplace-scale scanning (Gen Agent Trust Hub, Socket, Snyk); Claude enterprise blocks failed scans                                                                                                                  | Scanners were bypassed in published research; pass ≠ safe. No catalog provenance model                                    | Our skill verdict: publisher/source match + bundled-file inventory + executable flags + explicit "cannot verify". Never market as malware scanner                |
| ADR/architecture-drift tools (Pandorian, Arch-Drift skill, DecisionDrift) | Extract rules from docs, enforce module boundaries in CI on every PR                                                                                                                                                   | Generic architecture rules, not catalog-backed stack decisions                                                            | StackLock drift scope = manifests, lockfiles, MCP configs vs recorded catalog decisions only. No generic ADR engine                                              |
| Renovate / Dependabot (commodity)                                         | Automated upgrade PRs, pin maintenance at scale                                                                                                                                                                        | Upgrade delivery, not pre-choice trade-off/evidence                                                                       | Emit pin diffs Renovate-friendly; upgrade delivery stays theirs                                                                                                  |

## Feature-by-feature: who wins, our gap

| Proposed feature               | Best competitor today                                                                         | ToolChain today                                                                                                                                                                                                       | Gap to close                                                                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| PreCode Firewall hook          | Endor (native agent hooks + install interception), Socket (`sfw` proxy)                       | Verdict logic shipped: `check_dependencies` pass/block/unknown, reason codes, pins, vetting block (`packages/catalog-core/src/firewall.ts`); agent must call MCP tool voluntarily                                     | Packaging: PreToolUse-style hook per client + GitHub Action on manifest diffs. Logic done; distribution missing                                  |
| Install-time malware blocking  | Socket Firewall, Sonatype Repository Firewall                                                 | None (by design: no execution, closed catalog)                                                                                                                                                                        | Out of scope. Compose: setup packs recommend `sfw`/Sonatype. Unknown ≠ safe stays                                                                |
| `pin_for` secure exact version | Sonatype Agent P (real-time secure versions, validated updates)                               | Firewall returns `pinned_version` when catalog has it; `select_stack`/blueprint emit pins. But 1723/2002 records have `latest_stable: null`                                                                           | Data: registry/deps.dev enrichment for top ~200. Tool: `pin_for` outputting manifest diff snippet + reasons                                      |
| StackLock + drift              | Docfork Cabinets (docs lock); Invariant tool pinning (MCP hash pinning); drift tools (ADR CI) | Partial: `toolchain.lock.json` emitted by starter kit; pins only (id/name/kind/version/license), no constraints/evidence/catalog hash/MCP fingerprints; drift via `check_dependencies` comparison                     | Schema v2 + `audit --lock` drift in CI/GitHub Action                                                                                             |
| `vet_mcp` live check           | Invariant `mcp-scan`; Docker signed catalog                                                   | Static vetting block in firewall verdicts for `mcp_server` records (permissions, read_only, blast_radius, transports, auth); 53 records, no live `tools/list` fetch, no publisher match, no tool-name collision check | Publisher↔repo match, collision detection, `tools/list` hash pinned in StackLock (opt-in local fetch)                                            |
| Skill vetting                  | skills.sh scanners (Gen Agent Trust Hub, Socket, Snyk); Anthropic enterprise scan             | `agent_skill` vetting block from record spec only; no scan of an actual supplied SKILL.md/bundled files                                                                                                               | Static checklist on supplied skill dir: publisher match, bundled-file inventory, executable flags, hidden-character scan, explicit cannot-verify |
| Negative knowledge             | No per-stack productized equivalent found (blocklists are malware/vuln policy)                | Seeds exist: lifecycle/EOL/advisory filters and firewall reason codes                                                                                                                                                 | `never_use_for(stack)` from catalog facts with evidence ids                                                                                      |
| Field-level expiry             | deps.dev `scrapedAt` raw data only                                                            | Record-level only: verification age → maintenance risk (default 90d, `firewall.ts`)                                                                                                                                   | Per-field as-of dates (version/licence/pricing) from enrichment; stale fields downgrade in payloads                                              |
| `context_pack`                 | Docfork Cabinets; Ref minimized context                                                       | `prepare_project_blueprint` + `max_tokens` budgets per tool; no lock-aware task pack                                                                                                                                  | `context_pack(task, lock, budget≈1500)`: never-use → pins → edges → pitfalls → evidence → unknowns                                               |
| Downstream benchmark           | Academic DepDec-Bench; no product publishes with/without effect                               | Deterministic proxy only, explicitly not LLM runs (`scripts/eval-agent-tasks.ts` header)                                                                                                                              | Real agent runs with/without core MCP, 24 tasks, 2 models, published metrics                                                                     |

## Build plan

### P0 — Truth and data (finish first, everything else inherits trust)

- [ ] Fix count drift: `docs/plans/ROADMAP.md` still says 288 records / 10 stacks / 9 playbooks (actual
      2002 / 32 / 31); tool counts disagree across surfaces (15 vs 17 vs 18); taxonomy resource text
      says 60 subcategories (actual 81). Single-source counts + CI guard in `check:data`.
- [ ] Remote HTTP MCP default profile full → core (tools/list ~4,660 → ~2,215 tokens); `full` opt-in
      via query/header. Stdio already defaults core (`apps/mcp-server/src/register.ts`).
- [ ] npm publish decision: `server.json` advertises `@toolchain/mcp-server@2.1.0`. Publish only after
      clean-container `npx -y @toolchain/mcp-server` smoke passes; otherwise register remote-only first.
- [ ] Enrichment pipeline upgrade: extend `scripts/check-upstream-releases.ts` (already queries
      npm/PyPI/crates/Go/GitHub/OSV weekly) with deps.dev API; fill `latest_stable` + per-field as-of
      for top ~200 flagship records; human promotion from staging stays. Target: flagship slice with
      zero invented versions; rest honestly `unknown`.
- [ ] Add missing Rust-stack records found by ToolChain MCP probe 2026-12-12: `search_resources`
      "rusqlite" returned 0 records. Add rusqlite, clap, rmcp records with official evidence.

Acceptance: docs guard fails on stale count; remote default core measured via token report;
top-200 list published in `docs/metrics/` with null-rate before/after.

### P1 — Moment-of-action delivery

- [ ] **Rust hook binary** (`toolchain-hook`, new crate): Claude Code `PreToolUse` first — stdin JSON
      in, `hookSpecificOutput.permissionDecision=deny` + reason out (official contract,
      code.claude.com/hooks-guide). Reads slim generated firewall projection DB, not the 55MB catalog.
- [ ] Slim projection generator in build pipeline (`scripts/build-sqlite.mjs`): id/name/aliases,
      license SPDX, max CVSS + advisory ids, lifecycle/EOL majors, pinned/recommended version,
      install-script flag (P1.5, see additional features).
- [ ] Golden fixtures: proposal→verdict cases from `firewall.test.ts` run against TS core and Rust
      binary in CI. Drift between implementations = failing build.
- [ ] StackLock v2 (`packages/catalog-core/src/onboarding.ts`): constraints, evidence ids, catalog
      version/hash, MCP `tools/list` fingerprints, per-field as-of. Drift check in
      `packages/catalog-core/src/audit.ts` (`--lock`): manifest/lockfile/.mcp.json vs lock.
- [ ] GitHub Action: PR comment + fail on firewall `block` verdicts in manifest diffs; warn on `unknown`.

Acceptance: hook blocks planted EOL/vulnerable proposals and allows clean ones in a test repo;
hook p95 latency measured and published; lock drift exits non-zero in CI fixture.

### P2 — Decision tools

- [ ] `pin_for(constraints)`: one exact version + manifest diff snippet + reasons + Context7 handoff.
      Emits text only, never executes installs.
- [ ] `context_pack(task, lock, budget_tokens)`: section-prioritized, default 1,500 tokens, measured.
- [ ] `never_use_for(stack)`: deprecated/EOL/vulnerable/renamed/copycat-name warnings with evidence.
- [ ] `vet_mcp`: publisher↔repo/domain match, tool-name collisions vs catalog + other configured
      servers, permission scope summary; live fingerprint compare against lock (local stdio opt-in).
- [ ] Skill checklist scanner: static analysis of a supplied skill directory (no execution).
- [ ] Repo Policy Pack + why-dependency + swap recipes (see Additional features).

Acceptance: each tool has golden tests incl. unknown≠clean cases; token budgets enforced in CI
(`scripts/token-report.ts` thresholds); no tool declares a universal winner.

### P3 — Proof and distribution

- [ ] Real downstream benchmark: extend/freeze alongside `scripts/eval-agent-tasks.ts` proxy (keep
      proxy as regression). Conditions: agent with core MCP vs without; 24 tasks (add dep, upgrade
      major, audit planted vuln/EOL/duplicate, choose MCP among copycats); metrics: fabricated-dep
      rate, vulnerable/outdated pin rate, task pass, tokens/task, wall time. Publish in `docs/metrics/`.
- [ ] Registry listings: official MCP Registry (remote or npm per P0 decision), Smithery, Glama,
      mcp.so, Docker MCP Catalog submission. Listing copy must not claim scanner/intel parity.
- [ ] Compose docs: setup packs recommend Socket `sfw` (install interception), `mcp-scan` (live MCP
      scan), Context7 (exact-version docs). Partner posture, not rivalry.
- [ ] Badges: maintainer embeddable verified/audit badges (SVG already ships); no dynamic freshness
      claims without dated evidence.

Acceptance: benchmark report exists with raw run files in `evals/runs/`; launch copy reviewed
against competitor matrix claims.

## Execution tooling doctrine (dogfooded 2026-12-12)

Use three systems by job. No system is skipped when its job applies.

| Job                                                | Tool                                                                                 | How, verified in this pass                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Decide what/which version, evidence, unknowns      | **ToolChain MCP** (local stdio `apps/mcp-server/dist/index.js`, core profile)        | `search_resources`/`get_resource`/`select_stack`/`audit_project_manifest` over `generated/catalog.sqlite`. Probe results: `tech:rust` verified, `latest_stable` 1.100.1, Context7 id `/rust-lang/rust`, fit text supports small static binaries; "rusqlite" = 0 records (gap → P0 record task). Caution: `select_stack` on a hook-binary task picked irrelevant Drizzle/Goose layers — do not reuse it for tooling/infra tasks; use search/get/compare with explicit constraints |
| Library APIs at exact versions                     | **Context7** (`resolve-library-id` → `query-docs`, ≤3 calls/question, pass language) | Verified IDs: rusqlite `/rusqlite/rusqlite` (bundled feature ≥0.43.0, prepared statements), clap `/websites/rs_clap_clap`, rmcp `/websites/rs_rmcp_rmcp` (official Rust MCP SDK, `tool_router` macros). Use at implementation time per library, not from memory                                                                                                                                                                                                                  |
| Live world: competitors, pricing, protocol changes | **Context.dev** (`web-search`/`web-scrape`, compact)                                 | This plan's matrix/pricing; Claude Code hook contract from official docs (request `836f9949`). Re-run before any marketing claim                                                                                                                                                                                                                                                                                                                                                 |

Rule: ToolChain decides. Context7 documents the chosen API. Context.dev reports the current world.
ToolChain query path stays deterministic, zero-LLM, offline — unchanged.

## Rust edge decision (measured 2026-12-12)

Local cold-start timings: bare Node 51ms; CLI search ~976ms; MCP stdio smoke ~826ms.
A per-tool-call hook cannot pay Node+bundle+SQLite startup each invocation.

- **Rust:** hook binary only. Deps: rusqlite (`bundled`), serde/serde_json (stdin protocol), clap
  (check/audit subcommands). Target p95 <100ms per invocation including DB open.
- **TypeScript stays canonical:** catalog-core logic, MCP server, CLI, build/enrichment scripts.
  SQLite FTS5 is the same C engine in both.
- rmcp (Rust MCP SDK) reserved: only if a future Rust-native MCP server is justified by measured
  session-start pain. Not now — TS MCP parity tests and SDK maturity win today.
- Distribution: GitHub Actions cross-compile (linux/macOS/Windows), static musl where practical;
  slim projection DB versioned with catalog fingerprint; hook refuses stale DB beyond policy TTL.

## Additional features found in this pass

1. **Repo Policy Pack** (`.toolchain/policy.yaml`, committed by the team): license policy, max CVSS,
   allowed registries/scopes, forbidden categories, install-script flagging. Read by hook, audit, and
   `check_dependencies` defaults. Rationale: team dependency policies (allow/block lists) are the
   governance unit for agent-installed packages; per-call MCP params are not durable.
2. **Why-dependency explainer**: from lockfile graph (npm/pnpm/Cargo/Poetry trees), answer
   "why is X here, what pulls Y, what breaks if Z removed/vulnerable" in audit output. Transitive
   deps are the documented blind spot in agent sprawl research.
3. **Swap recipes**: when a proposal blocks, emit the replacement record + concrete manifest/import
   change from relationships and version deltas — an actionable alternative, not only a refusal.

## Build / Upgrade / Change matrix

**Build new:** Rust hook binary + slim firewall DB + golden-fixture parity; GitHub Action;
StackLock v2 + `--lock` drift; `pin_for`; `context_pack`; `never_use_for`; `vet_mcp` live
fingerprint/collision checks; skill checklist scanner; Repo Policy Pack; why-dependency explainer;
swap recipes; real with/without agent benchmark runner; rusqlite/clap/rmcp catalog records.

**Upgrade existing:** enrichment → deps.dev + per-field as-of for top ~200 (weekly checker already
exists); lock v1 → v2 in `onboarding.ts`/`audit.ts`; build-sqlite emits firewall projection;
eval proxy → real runs (proxy kept as regression); docs counts single-sourced with CI guard;
remote MCP default profile full → core.

**Change behavior:** `check_dependencies` defaults come from Repo Policy Pack when present;
verdict payloads downgrade stale fields explicitly (unknown ≠ clean, stale ≠ verified);
positioning copy corrected — competitors do ship hooks/intel/scanning; ToolChain is the free,
offline, evidence-first decision layer that composes with them; npm listing gated on clean-room
`npx` proof (remote-only registration until then). Website/catalog-web remains paused per
repository instructions; flagship work lands in MCP, CLI, core, and hooks.

## Risks / dependencies

- Hook event reliability varies per client/surface (documented for Cursor/Claude variants);
  Claude Code first, others only with per-client test fixtures.
- TS/Rust verdict drift: mitigated by shared golden fixtures in CI; no fixture, no merge.
- Enrichment review is the bottleneck (human promotion from staging); automation drafts, humans promote.
- deps.dev data is CC BY 4.0 — attribution required in generated artifacts/docs.
- Rust toolchain burden: cross-compile matrix, binary signing expectations per OS, slim DB versioning.
- Closed catalog (2,002 records): absence verdicts stay `unknown`, never `pass`; block only on
  known-bad facts or typosquat near-miss of canonical names.

## Verification

- [ ] `npm run validate`, `npm run check:data`, `npm run lint`, `npm run typecheck`, `npm test` pass
- [ ] Golden fixtures green in TS and Rust; hook latency/health fixture in test repo
- [ ] Token report budgets enforced (tools/list, search card, context_pack)
- [ ] Benchmark raw runs archived; metrics doc published with conditions and limits
- [ ] Docs counts guard green; roadmap updated from this plan on completion

## Sources (Context.dev, 2026-12-12 unless noted)

- Sonatype Guide/Agent P/Nexus Pro+: https://www.sonatype.com/products/sonatype-guide/agentic-dependency-management (request `251cbb63`)
- Socket Firewall: https://socket.dev/features/firewall (request `255a7a80`, search `d4d30a6a`)
- Invariant mcp-scan: https://invariantlabs-ai.github.io/docs/mcp-scan/ (request `0dff9880`, search `b7acdc1f`)
- Endor governance/hooks + Package Firewall: search request `0344f96e`; AURI Fix: `104c0e74`
- Registries (Smithery/Glama/official/Docker): searches `9f8819b7`, `08b2e74e`
- Docfork Cabinets (secondary/vendor claims — trial-verify in P3 spike): search `01085622`
- deps.dev/OSV/Scorecard: https://docs.deps.dev/ (search `0a9053e9`)
- Skills security incidents/scanners: search `f3139f9c`
- Pricing: Socket `04495c46`, Sonatype `97775a36` (official annual-billing FAQ), Endor `a6039db8`, Snyk `cc3d5bf5` (secondary trackers for figures)
- Claude Code hooks contract (official): https://code.claude.com/docs/en/hooks-guide (request `836f9949`)
- Policy/transitive governance research: search `44cd4e5d`
- Context7 library IDs/docs: rusqlite `/rusqlite/rusqlite`, clap `/websites/rs_clap_clap`, rmcp `/websites/rs_rmcp_rmcp` (queried 2026-12-12)
- Local verification: Craft Anything + REA runs 2026-12-12 (report local-only under `local-evidence/`, gitignored; not a public source)

## Outcome

Pending. On completion, move this plan to `docs/plans/archive/` per `docs/plans/README.md`
convention and link PRs, metrics, and release here.
