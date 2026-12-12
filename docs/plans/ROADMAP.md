# ToolChain Roadmap & Serving Strategy (v2.1.0)

This is the active product roadmap for ToolChain (`toolchain.run`). Historical v1 planning blueprints are preserved under [`archive/`](archive/).

## Current state (shipped)

- **3180 verified canonical records** spanning all 9 top-level categories (`foundations`, `application-engineering`, `data-systems`, `ai-ml`, `agent-ecosystem`, `infrastructure-ops`, `quality-security`, `developer-tools`, `engineering-resources`), **236** verified `context.dev` brand logos, and **14** tracked version delta snapshots (`knowledge/versions/` covering React 18, Prisma 6, TypeScript 5, React Router 6/7, Next.js 14/15, Tailwind 3, PostgreSQL 18, Redis 7).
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

| Gate                                            | Status | Notes                                                                 |
| ----------------------------------------------- | ------ | --------------------------------------------------------------------- |
| `main` matches production                       | ✅     | Production is built from `main`; PRs merge through CI                 |
| SPA deep links (`/compare`, `/choices`)         | ✅     | Catch-all rewrite plus `npm run check:config` and route smoke tests   |
| Tests, coverage, typecheck, validation          | ✅     | 602 tests, 3180 records validated                                     |
| Security automation                             | ✅     | Secret scan, `npm audit`, Dependabot, CodeQL                          |
| Docs match shipped counts and routes            | ✅     | README, docs hub, getting started, roadmap, security policy           |
| Git tag + GitHub release                        | ⏳     | Tag `v2.1.0` after the launch PR merges                               |
| npm packages (`@toolchain-run/mcp-server`, CLI) | ⏳     | Workflow ready; blocked on `NPM_TOKEN` and ownership of the npm scope |
| Official MCP Registry listing                   | ⏳     | Workflow ready; set `ENABLE_MCP_REGISTRY_PUBLISH=true` and tag        |

## Next milestones

### Milestone 1: Public Vercel launch on `toolchain.run`

- ✅ Deploy `main` to Vercel with `vercel.json` (`npm run build`, `apps/catalog-web/dist`, `api/mcp.mjs` serverless bundle with `includeFiles`).
- ✅ Verify `https://toolchain.run/api/mcp`, `/server.json`, `/.well-known/mcp/server-card.json`, `/llms.txt`, and `/downloads/latest/catalog.sqlite`.
- ⏳ Tag `v2.1.0`, create the GitHub release, and register `run.toolchain/catalog` (`server.json`) in the official MCP Registry.

### Milestone 2: Coverage depth & automated freshness

- Expand depth in popular subcategories toward 6+ comparable entries; every subcategory already has at least 4.
- ✅ Scheduled weekly freshness checks (GitHub Releases, npm, PyPI, crates.io, OSV advisories) open draft review PRs into `staging/`.
- Add more version-delta snapshots in `knowledge/versions/` for major breaking migrations (React 18→19, Tailwind 3→4, Prisma 6→7, TypeScript 5→7).

### Milestone 3: Developer & agent ecosystem integrations

- Publish `@toolchain-run/catalog-cli` and `@toolchain-run/mcp-server` packages to npm for one-line `npx` execution (workflow prepared; requires an npm token and scope ownership).
- Expand the frozen evaluation suite in `evals/` to measure agent accuracy with ToolChain MCP vs unassisted coding agents across real stack-selection tasks.
- Add embeddable verification badges for open-source maintainers (SVG badges already ship at `/badges/<id>.svg`).

## Explicitly out of scope

- User accounts, login walls, or cloud-synced user telemetry.
- Running an LLM in the query path or returning unexplained aggregate quality scores.
- Executing or installing third-party cataloged code inside ToolChain servers.
