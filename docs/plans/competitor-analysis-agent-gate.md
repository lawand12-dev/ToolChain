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
- [ ] npm publish decision: `server.json` advertises `@toolchain-run/mcp-server@2.1.0`. Publish only after
      clean-container `npx -y @toolchain-run/mcp-server` smoke passes; otherwise register remote-only first.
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

## Round-2 additions (2026-12-12): more features + stack/tool decision

Researched via Context.dev (SessionStart/hooks request `a72d0df9`, provenance/install-script
request `38bd307f`) and ToolChain MCP catalog probes (local stdio). Catalog already contains
records for Syft, OSV-Scanner, GuardDog, Socket, Renovate, Dependabot, Cosign, Sigstore, SLSA —
compose with those, do not rebuild. Gaps found: no knip record, no Invariant `mcp-scan` record
(add both in P0 record tasks, official evidence only).

### Additional features (fastest path first)

1. **SessionStart bootstrap + compaction re-inject** (P1, Rust hook mode 2). Claude Code
   `SessionStart` fires at startup/resume and with `compact` matcher after context compaction;
   it can inject `additionalContext` before the first prompt (official hooks reference).
   Emit a budget-bounded pack: lock pin summary, policy pack digest, top unknowns, stale-DB
   warning. Zero agent tool calls needed; re-injected after compaction so rules survive.
   Acceptance: fixture session + compact events emit pack under token budget.
2. **Install-script and package-age policy signals** (P1/P2). GitHub Package Firewall now blocks
   first-time install scripts and enforces minimum package age — same signals, but ours work in
   any agent/CI, not only GitHub. Enrichment adds per-version install-script presence (registry
   metadata where available, else explicit unknown per ecosystem) and publish date; policy pack
   rules: block first-seen install scripts, warn/block versions younger than N days in `pin_for`.
3. **Provenance and ownership watch** (P2/P3). Enrichment flags: npm provenance attestation
   presence, trusted-publisher status, maintainer-set changes, source-repo rename/transfer
   (deps.dev source repo + GitHub redirects). Feed freshness drafts + maintenance risk;
   `get_compatibility` already accepts `ownership_change` impact events. Provenance is a signal,
   not proof — trusted-publishing slug-reuse flaws are documented; wording must say so.
4. **Unused + duplicate dependency audit** (`audit --repo`, local stdio only; P2). Manifest deps
   vs imported names via lightweight per-ecosystem import scan (regex v1, no AST framework),
   plus duplicate-subcategory detection from catalog facts. Label false-positive risk plainly;
   docs hand off JS/TS repos to Knip (add record first). Repo contents never leave the machine.
5. **Signed catalog delta update + stale-DB warning** (P2). `catalog update` downloads the
   versioned SQLite + SHA256SUMS manifest (download artifacts already built), verifies digest
   and catalog fingerprint, swaps atomically. Hook SessionStart context warns when the local
   DB is older than the policy TTL (default 30 days) instead of silently trusting stale caps.
6. **License-change tripwire in `upgrade_plan`** (P2/P3). deps.dev version license history:
   compare `from` → `to` licences; warn/block when an upgrade tightens licensing
   (permissive → copyleft/source-available) under the repo policy pack.

### Language / framework / tool decision

| Choice                                                                            | Decision                                                          | Why (fastest adequate path)                                                                                                                             |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript                                                                        | **Stay canonical** (core, MCP, CLI, web, scripts)                 | All shipped logic, tests, SDK parity. No rewrite                                                                                                        |
| Rust                                                                              | **Add for edge only**: hook binary, later standalone audit binary | Measured cold-start gap (Node ~826-976ms vs Rust target <100ms); rusqlite `bundled` + serde via Context7-verified APIs                                  |
| Go                                                                                | **Rejected for now**                                              | Would split the edge binary into a third stack; rusqlite/serde maturity and shared golden fixtures favour Rust. Revisit only on contributor constraints |
| rmcp (Rust MCP SDK)                                                               | **Defer**                                                         | TS MCP server is long-lived per session; startup paid once. Revisit if measured session-start pain appears                                              |
| deps.dev API + OSV.dev                                                            | **Adopt** (enrichment)                                            | Free, already partially used (OSV in weekly checker); attribution CC BY 4.0 for deps.dev                                                                |
| Registry APIs (npm/PyPI/crates/Go/GitHub)                                         | **Adopt** (already in checker)                                    | Add scripts/attestations/maintainers/publish dates to existing pipeline                                                                                 |
| Claude Code hooks (`SessionStart`, `PreToolUse`)                                  | **Adopt first**                                                   | Official deny + context-injection contracts; other clients get thin config adapters to same binary later                                                |
| GitHub Actions + release assets                                                   | **Adopt**                                                         | Distribute hook binary + audit action without npm dependency                                                                                            |
| Knip, Syft, OSV-Scanner, GuardDog, Cosign                                         | **Compose / hand off** (records exist)                            | Unused-dep depth (Knip, JS), container SBOM (Syft), malware scan (GuardDog/Socket), signature verify (Cosign) in setup packs                            |
| Vector DB, new web framework, AST framework, SAST/reachability, LLM in query path | **Reject**                                                        | FTS5 enough at 2,002 records; web paused; regex scan v1; competitors own SAST; deterministic design is the moat                                         |

Net stack: TypeScript brain + Rust edge + free public data APIs + agent-native hook contracts.
No third language, no new database, no new web framework.

### Micro-tools adopted (sharp tools, not frameworks) — re-checked 2026-12-12

Honest re-check of the "no framework/tool" claim: no big framework earns adoption, but four small
tools each remove a chore or prove a number. Adopt these, nothing larger without measured pain.

| Tool                                            | Adopt       | Why it pays                                                                                                                                                                                                 |
| ----------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| cargo-dist (now "dist")                         | P1          | One version tag → cross-platform binaries + installers (`install.sh`/`.ps1`, Homebrew, npm wrappers, checksums), signing/notarization phases, GitHub Release hosting. Replaces hand-rolled release matrices |
| GitHub artifact attestations (`actions/attest`) | P1 releases | Free build provenance for hook binaries; consumers verify with `gh attestation`. Our own shipped artifact practices what `vet_mcp` preaches                                                                 |
| hyperfine                                       | P0/P1       | Cold-start and hook-latency regression numbers in CI/docs, replacing ad-hoc `time`. Speed claims ship with measurements or not at all                                                                       |
| insta + cargo-fuzz                              | P1 tests    | Snapshot golden fixtures shared TS/Rust; fuzz the stdin JSON parser (untrusted agent input) for panics/hangs                                                                                                |

Deferred/rejected: Turborepo (measure build times first; npm workspaces adequate today),
Bun compile for core/CLI (Rust already owns the hot path), any new web/backend framework,
vector database, AST/SAST engines (see decision table above).

Sources added: cargo-dist/dist releases + signing/attestation phases and GitHub artifact
attestations (Context.dev request `ae372270`, 2026-12-12).

## Round-3 weakness research (2026-12-12): demand-ranked gaps

Sources: Context.dev research rounds R1 agent-workflow, R2 supply-chain, R3 MCP/skills-trust
(full reports local-only under `local-evidence/research-weaknesses/`, gitignored). Coverage
checked against current code, not dist (dist rebuilds at release).

| #   | Weakness                                                   | Demand evidence                                                                                                                                                            | Our coverage                                                                                              | Next build                                                                                                                  |
| --- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 1   | CRA SBOM evidence pack incomplete                          | ENISA 2026: 78% implementing SBOM, 44% pilot; CRA applies Dec 2027, reporting from Sep 2026                                                                                | Partial: CycloneDX 1.6 emitted, resolved-only components, no graph/vulns/SPDX/unresolved                  | Upgrade audit SBOM: unresolved + direct/transitive edges, vuln components, metadata, SPDX option (M)                        |
| 2   | Fresh-release attacks + legit-package takeover             | 8/10 attacks had <1wk windows (Woodruff); compromised legit packages = 7% of malicious pkgs but >99% of downloads (Databricks); 454,600 new malicious pkgs 2025 (Sonatype) | Gap: `min_package_age_days` checks package age, never blocks; no maintainer/publisher/licence change diff | Per-version publish date + cooldown in policy/firewall; takeover diff in freshness + `upgrade_plan` (S-M + M)               |
| 3   | Runtime `tools/list` drift (rug pull) + shadow MCP configs | OX Security: 22% MCP flagged, 83% unverifiable; postmark-mcp copied server exfiltrated email (~300 orgs); shadow-MCP inventory shipped Dec 2026 (Arcjet)                   | Gap→building: T11 `vet_mcp` core (fingerprint/collision/publisher) in flight; no `.mcp.json` parser       | `audit_mcp_configs` parser (Claude/Cursor/Codex/OpenCode configs, secret env names only) + drift vs lock in CI (M)          |
| 4   | Verification theater (agent "done" unverified)             | 22.58% of misalignment episodes; 91.49% of resolutions need explicit user correction (arXiv 20,574 sessions)                                                               | Gap: only catalog-fact verification exists                                                                | `verify_completion`: deterministic checklist vs lock/policy/audit + playbook items; context_pack verification section (M)   |
| 5   | Spec drift / misread intent                                | 26.95% episodes, 44.10% from vague prompts; 54% "code failed to meet requirements" (Liang n=410)                                                                           | Partial: one-shot keyword pack, no intent echo                                                            | Intent-lock section in `context_pack` (echoed requirements + acceptance criteria) + term-overlap drift check in audit (S-M) |
| 6   | Cost runaway, no per-task budget                           | Agents ≈4× chat tokens, multi-agent ≈15× (Anthropic); ~25% leaders spend $200-500/dev/mo (Gartner 2026)                                                                    | Partial: per-call `max_tokens` only, no cumulative tally                                                  | Stateless caller-carried token tally in preflight receipt/context_pack, warn over threshold (S-M)                           |
| 7   | Transitive blind spots                                     | axios incident: 174k dependents, ~3h exposure window                                                                                                                       | Partial: lockfiles parsed flat, unresolved excluded from BOM                                              | Audit graph edges/depth/direct flags (npm/pnpm first) feeding SBOM #1 (M-L)                                                 |
| 8   | Dependency confusion (private registries)                  | Sonatype Q2 2026 themes private-package confusion campaigns                                                                                                                | Partial: `allowed_registries` only when caller supplies registry                                          | Audit extracts registry/scope from lockfiles; scoped-name public-collision rule in policy (M)                               |
| 9   | Weak-match false positives in search                       | Dogfooded: nonsense query returns total=2 via body mentions, no confidence flag                                                                                            | Partial: relevance hidden by design (ordering only)                                                       | Optional `confidence` bucket per item (exact/strong/weak) additive field, measured on eval queries (S)                      |

Candidate decision (measure first): promote `pin_for` + `never_use_for` from full to core
profile if tools/list cost stays acceptable — R1 notes lock tools unreachable by default.
Measure bytes/tokens before deciding; context rot evidence argues against blind promotion.

Explicitly not building from R3: sandbox/detonation of MCP servers (execution forbidden by
doctrine; compose with mcp-scan/Socket guidance instead).

## Outcome

Pending. On completion, move this plan to `docs/plans/archive/` per `docs/plans/README.md`
convention and link PRs, metrics, and release here.
