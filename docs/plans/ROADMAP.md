# ToolChain Roadmap & Serving Strategy (v2.1.0)

This is the active product roadmap for ToolChain (`toolchain.run`). Historical v1 planning blueprints are preserved under [`archive/`](archive/).

## Current state (shipped)

- **3226 verified canonical records** spanning all 9 top-level categories (`foundations`, `application-engineering`, `data-systems`, `ai-ml`, `agent-ecosystem`, `infrastructure-ops`, `quality-security`, `developer-tools`, `engineering-resources`), **258** verified `context.dev` brand logos, and **14** tracked version delta snapshots (`knowledge/versions/` covering React 18, Prisma 6, TypeScript 5, React Router 6/7, Next.js 14/15, Tailwind 3, PostgreSQL 18, Redis 7).
- **32 curated reference stacks and workflow kits** in `knowledge/collections/*.yaml` hydrated automatically from canonical records, plus **31 engineering problem playbooks** in `knowledge/problems/`.
- **Deterministic Project Preparation, Starter Kit & Manifest Auditor** (`@toolchain-run/catalog-core`) shipped across Web (`/prepare`), MCP (`prepare_project_blueprint`, `audit_project_manifest`), and CLI (`catalog prepare --emit-starter`, `catalog audit`), emitting `AGENTS.md`, `.mcp.json`, ADR-001, SemVer stack conflict checks, and CycloneDX 1.6 SBOMs.
- **Monochrome Linear + Vercel Web UI (`apps/catalog-web`)** with dark-first `#08090a` and crisp `#fafafa` light themes, `lucide-react` UI icons, `context.dev` company logos with provenance tooltips, interactive multi-hop compatibility graph & shortest-path explorer, Repo Manifest Auditor tab, onboarding starter kit export, and live MCP tester.
- **Dual 24-tool MCP serving (full profile; stdio and remote HTTP default to the 7-tool core profile, `TOOLCHAIN_PROFILE=full` opts in) (`2025-11-25` + `2026-07-28` stateless-compatible)**: Streamable HTTP MCP (`/api/mcp` with SHA-256 tool catalog fingerprint and cache hints) plus 100% offline local stdio MCP (`apps/mcp-server`) over normalized SQLite 004 + FTS5 with full payload parity, 3 prompts, argument completions, Skills-over-MCP (`toolchain://skill/catalog-research`), and an agent contract (`toolchain://contract`).
- **Machine-first static distribution**: `/llms.txt`, `/llms-full.txt`, `/opensearch.xml`, `/badges/<id>.svg`, `/server.json`, hybrid SEP-1649 Server Cards at `/.well-known/mcp/server-card.json` and `/.well-known/mcp.json`, `/catalog.json`, 8 `/indexes/*.json` files, `/schemas/v2.0.0/*`, `/brand/*`, and `/downloads/latest/catalog.sqlite`.
- **Launch hardening**: catch-all SPA rewrite, CI route smoke tests, daily production route monitoring, Dependabot, CodeQL, `npm audit`, and deterministic generated timestamps.

## Competitor gap analysis (verified 2026-12-01)

Live research across developer directories and MCP registries (Context7, Smithery, Glama, DevDocs, StackShare, skills.sh) shows consistent gaps that ToolChain directly solves:

| Platform   | What they do well                               | Structural gaps ToolChain solves                                               |
| ---------- | ----------------------------------------------- | ------------------------------------------------------------------------------ |
| Context7   | Versioned library docs via HTTP MCP             | No offline SQLite bundle, no factual comparison tables, no license/price audit |
| Smithery   | Central MCP directory & install CLI             | Opaque scoring, no side-by-side tradeoffs, no offline snapshot                 |
| Glama      | Large AI tool catalog & MCP connectors          | No primary-source evidence ledger per claim, no version-delta snapshots        |
| DevDocs    | Fast keyboard-driven offline docs browser       | No MCP interface, no compatibility graph, no tool evaluation or unknowns       |
| StackShare | Broad community stack discovery                 | No primary-source verification, no offline bundle, no agent-ready MCP tools    |
| skills.sh  | Thin GitHub-backed CLI install for agent skills | No verified evidence model, no multi-domain engineering catalog or comparisons |

## Launch readiness

| Gate                                            | Status | Notes                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `main` matches production                       | ✅     | Production is built from `main`; PRs merge through CI                                                                                                                                                                                                                                                             |
| SPA deep links (`/compare`, `/choices`)         | ✅     | Catch-all rewrite plus `npm run check:config` and route smoke tests                                                                                                                                                                                                                                               |
| Tests, coverage, typecheck, validation          | ✅     | 605 tests, 3226 records validated                                                                                                                                                                                                                                                                                 |
| Security automation                             | ✅     | Secret scan, `npm audit`, Dependabot, CodeQL                                                                                                                                                                                                                                                                      |
| Docs match shipped counts and routes            | ✅     | README, docs hub, getting started, roadmap, security policy                                                                                                                                                                                                                                                       |
| Git tag + GitHub release                        | ⏳     | No tag yet — no `v2.1.0` tag exists (verified 2026-12-13); tag + release still pending                                                                                                                                                                                                                            |
| npm packages (`@toolchain-run/mcp-server`, CLI) | ✅     | Live `2.1.0` since 2026-12-12; verified via `npm view` on 2026-12-13                                                                                                                                                                                                                                              |
| Official MCP Registry listing                   | ⏳     | Blocked on namespace verification for `run.toolchain/catalog`: add a DNS apex TXT record or serve `/.well-known/mcp-registry-auth` (both absent on 2026-12-13), or rename the `server.json` name to `io.github.lawand12-dev/catalog`; see [distribution research](../research/distribution-harness-2026-12-13.md) |

## Next milestones

### Milestone 1: Public Vercel launch on `toolchain.run`

- ✅ Deploy `main` to Vercel with `vercel.json` (`npm run build`, `apps/catalog-web/dist`, `api/mcp.mjs` serverless bundle with `includeFiles`).
- ✅ Verify `https://toolchain.run/api/mcp`, `/server.json`, `/.well-known/mcp/server-card.json`, `/llms.txt`, and `/downloads/latest/catalog.sqlite`.
- ⏳ Tag `v2.1.0` (no tag yet as of 2026-12-13), create the GitHub release, and register `run.toolchain/catalog` (`server.json`) in the official MCP Registry once namespace verification passes (DNS apex TXT or `/.well-known/mcp-registry-auth`; alternative: rename to `io.github.lawand12-dev/catalog`).

### Milestone 2: Coverage depth & automated freshness

- Expand depth in popular subcategories toward 6+ comparable entries; every subcategory already has at least 4.
- ✅ Scheduled weekly freshness checks (GitHub Releases, npm, PyPI, crates.io, OSV advisories) open draft review PRs into `staging/`.
- Add more version-delta snapshots in `knowledge/versions/` for major breaking migrations (React 18→19, Tailwind 3→4, Prisma 6→7, TypeScript 5→7).

### Milestone 3: Developer & agent ecosystem integrations

- ✅ Published `@toolchain-run/catalog-cli` and `@toolchain-run/mcp-server` `2.1.0` to npm for one-line `npx` execution (live since 2026-12-12; verified via `npm view` on 2026-12-13).
- Expand the frozen evaluation suite in `evals/` to measure agent accuracy with ToolChain MCP vs unassisted coding agents across real stack-selection tasks.
- Add embeddable verification badges for open-source maintainers (SVG badges already ship at `/badges/<id>.svg`).

### Milestone 4: Perfect-record factory & enforcement wedges (in progress)

Raise schema-valid bulk records to evidence-complete records via a staging-only draft factory (factory behind, product front; runtime stays deterministic and offline), carrying a version-delta engine and MCP vetting via artifact inspection (note: the separate firewall surface was pruned in Dec 2026 in favor of [RFC 0004](../rfcs/0004-elite-source-of-truth-architecture.md) 8-layer Elite parity and `toolchain.policy.yaml`). Drafts land in staging only, every filled field carries evidence, and unknown stays unknown. Historical v2.0 factory plan: [Perfect-record factory (archived)](archive/perfect-record-factory.md).

- Wave A (audit): done — `scripts/report-perfect.ts` landed with predicates locked in the script; baseline report in staging (2026-12-13).
- Wave B (registry drafts): landed and applied — registry batches plus tracked-majors enum, PyPI and GitHub-API maintainer lanes, dependency edges batches 1–3, and repo-links from registries, all via `scripts/apply-staging-drafts.ts` (see final counts below; npm-spec maintainer/license pool exhausted).
- Wave C (Context.dev pricing/docs research): batches 2–3 landed and applied selectively — docs links and named-tier pricing only; synthesized tiers (Together AI, RunPod, OpenAI API) left unapplied in staging. The batch runner remains dry-run only and fails closed on execute until the Context.dev REST endpoint shape is verified. Rate cap stays 30 requests per minute.
- Wave D (REA pilots): pilots landed, scale-up not accepted — 50 version-delta drafts and 10 static MCP-vetting drafts in staging (7 review, 3 low-static-risk); `vet_mcp` gained per-dimension description checks and `LockToolPin` output; no execution of target code, drafts only.
- Wave E (historical CI gate & trap-eval): composite GitHub Action and adoption guide landed on disk, weekly perfect-factory workflow uploads staging artifacts only; 6 trap tasks with extended version scoring on disk (note: standalone firewall surface was later removed; public evals are deferred until core product build completes). Real-agent run 2026-12-13 (n = 7, one sample per cell; `docs/research/trap-eval-real-2026-12-13.md`): pass 5/7 with ToolChain vs 3/7 without, fabricated 0 vs 1, expected package 5/7 vs 4/7.

Drafts are staging-only until applied: unapplied drafts move no counts; tiers move only after drafts are applied, the catalog is rebuilt, and the audit is re-run. Final 2026-12-13 apply waves (re-measured with `npm run check:data`, errors 0, and `npm run report:perfect --silent`): thin 1359, core-or-above 1867, strict-or-above 1185, elite 145; gaps evidence_not_all_tier1 2343, relationships_lt_3 2245, missing_tracked_majors 920, missing_docs_link 1078, missing_license_spdx 523, missing_repo_link 519, no_relationships 498, pricing_missing_tiers 383, evidence_lt_3 369, missing_spec 194, version_unpinned 175, pricing_unknown 71, missing_maintainer 18; records unchanged at 3226. Elite is below the 149 baseline because tier-2 evidence appended by edges/homepage lanes demotes formerly all-tier-1 records; 30 records were restored to elite via tier-1 replacements from pinned official files, and applies now skip elite sources. Landed lanes: tracked-majors enum + npm/PyPI/crates/other-ecosystem tracked batches, registry `--gaps` follow-ups (npm-spec pool exhausted), GitHub-API maintainer/homepage-docs/latest-release lanes, dependency edges (npm 602 + external-id 809 + PyPI 3380 + verified co-membership 187), repo-links from registries, Context.dev+Craft batches 3–8 (docs/pricing verified on rendered official pages). Closed without apply: spec backfill, license expressions (pools exhausted); held in staging: unverifiable/incomplete pricing and docs drafts.

Perfect-tier baseline measured 2026-12-13 (see the plan for definitions and gap counts; exclusive partition thin 1886, core-only 338, strict-only 853, elite 149):

| Tier           | Count |
| -------------- | ----: |
| Schema-valid   |  3226 |
| Core           |  1340 |
| Strict         |  1002 |
| Strict+tracked |   285 |
| Elite          |   149 |

## Explicitly out of scope

- User accounts, login walls, or cloud-synced user telemetry.
- Running an LLM in the query path or returning unexplained aggregate quality scores.
- Executing or installing third-party cataloged code inside ToolChain servers.
