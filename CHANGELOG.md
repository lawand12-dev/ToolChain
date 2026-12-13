# Changelog

All notable changes to the ToolChain catalog are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this
project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Bulk catalog growth (3094 → 3226 records): 4 new subcategories (feature-flags, incident-management, ai-coding-agents, business-intelligence; taxonomy 2.4.0, 85 total), `y-combinator` tag with 95 verified YC startup records and 5 YC collections, and filled thin subcategories (agent memory, fuzzing, accessibility, cloud security)
- Spec backfill for 898 library records from npm/PyPI registry metadata (`scripts/backfill-spec.ts`): package, install command, and module formats with tier2 evidence; `no_spec` coverage 1092 → 194 records
- Catalog quality gate now prints coverage metrics (spec/maintainer/relationships/license/pricing gaps) and the sole-record subcategory warning uses final counts
- Agent contract resource (`toolchain://contract`): one-read routing table, token budgets, recovery codes, and safety rules
- Batch `get_resources` tool for up to 10 IDs, plus `select_stack` (deterministic stack choice with rejections and unknowns) and `upgrade_plan` (ordered steps, tracked breaking changes, edges to re-check)
- Per-call `max_tokens` budget (500-20000) with `truncated` and `dropped` counts; arrays keep at least one item
- `catalog.version` snapshot hash on every successful payload and JSON resource, so agents can skip re-fetches
- `compare_resources` returns an `identity` + `dimensions` + `matrix` payload (21.2 KB to 1.9 KB) instead of full records
- Progressive depth for `get_playbook` (summary, steps, full) and `select_stack` (brief, full)
- `list_taxonomy` returns slugs and counts by default, with labels behind `detail: "full"`
- Subcategory coverage in summaries and comparisons, so a single-record subcategory is not mistaken for a choice
- Cursor pagination (`meta.next_cursor`), `fields` projection, and per-payload `tokens_est` on MCP results
- `detail: "sections"` section index with one-line hints, so agents pick a section before fetching it
- Deduped evidence maps and opaque `state` echo for stateless continuity
- Structured recovery: `error_code`, `did_you_mean`, and exact `next_actions` on unknown resources and sections
- CLI `init --agent` presets (Claude, Cursor, Codex, OpenCode, generic), global `--compact`, `impact --brief`, and summary cards for `playbooks` / `collections`
- `npm run report:tokens` and `npm run report:coverage` measurement scripts
- `npm run eval:retrieval` over 60 golden queries, gating Recall@5 (0.992) and reporting tokens per query
- `changes_since` for incremental sync: unchanged on a matching version, changed/added/removed IDs when known revisions are supplied
- Compatibility graph integrity checks (`npm run report:graph`) with conflicts surfaced by `get_compatibility`
- Evidence freshness in record summaries plus `npm run report:freshness`
- Task-level eval (`npm run eval:tasks`) scoring the decision facts a summary actually carries, with token cost
- Catalog data-quality gate (`npm run check:data`) for alias collisions, broken evidence and relationship references, taxonomy drift, and stale eval IDs
- Three new engineering playbooks (MCP context budgets, TypeScript monorepo builds, frontend bundle budgets) and PostgreSQL 18 / Redis 7 version deltas
- RFC 0002 documenting the serving contract, data-depth rules, and the 20 single-record subcategories
- Perfect-record factory wave (staging-only drafts, canonical records unchanged): tier audit (`scripts/report-perfect.ts`, `npm run report:perfect`) with locked predicates and a 2026-12-13 baseline report (thin 1886, core-or-above 1340, strict-or-above 1002, elite 149 of 3226)
- Staging draft generators for registry backfill (75 drafts), version deltas (50 drafts), static MCP artifact vetting (10 servers: 7 review, 3 low-static-risk), Context.dev pricing pilots (4 drafts; batch runner dry-run only, 973 eligible tasks queued), and a freshness-stagger draft (largest single-week expiry 2939 → 216 in draft form); tiers move only after apply, rebuild, and audit re-run
- Dependency firewall CI adoption pieces: composite GitHub Action (`.github/actions/toolchain-audit/`), adoption guide (`docs/guides/dependency-firewall.md`), weekly perfect-factory workflow (`.github/workflows/perfect-factory-weekly.yml`, artifacts only), 6-gate loop in `skills/catalog-research/SKILL.md`, and 6 trap tasks in `evals/real-tasks.jsonl`
- Perfect auditing as a product surface: `packages/catalog-core/src/perfect.ts`, `catalog perfect` CLI (`apps/catalog-cli/src/perfect.ts`), and `scripts/report-perfect.ts` share the locked tier predicates
- Perfect-record apply waves (2026-12-13): final tiers thin 1534, core-or-above 1692, strict-or-above 1060, elite 147 of 3226; `missing_maintainer` 532 → 18, `missing_tracked_majors` 2780 → 1688, `no_relationships` 965 → 808 (602 npm `requires` edges across three batches)
- New staging drafters: `scripts/draft-pypi-backfill.ts` (tracked majors, latest stable, license, maintainer from PyPI), `scripts/draft-github-backfill.ts` (maintainer from GitHub repo owner, license `spdx_id`; token via `GITHUB_TOKEN`, stops on rate limit), and `scripts/draft-repo-links-registries.ts` (repository URL from npm/PyPI/crates registry fields)
- Follow-up batch selection: `--gaps maintainer,license` on `draft-registry-backfill` and `--offset` on `draft-dependency-edges`, so popularity-top batches do not re-select already-filled records
- MCP payload honesty: budget truncation now reconciles nested counts (`summary.*_count`, `pitfall_count`, `checklist_count`) to surviving array lengths with `<field>_total` preserved, and every tool result carries an advisory `toolchain/cache` hint under `_meta` (the SDK has no per-tool cache-hint API)
- Staging apply hardening: evidence claims capped at the 260-char schema limit, per-edge evidence + post-edit verification for relationship drafts
- Sprint wave 2 drafters: `scripts/draft-crates-versions.ts`, `scripts/draft-github-homepage-docs.ts` (documentation link from repo `homepage`, additionally `homepage_url` fallback), `scripts/draft-github-latest.ts` (latest-release tag pinning, versioned schemes only at apply), `scripts/draft-other-tracked.ts` (Go/Maven/NuGet/RubyGems/Hex/Packagist tracked majors), `scripts/draft-pypi-dependency-edges.ts` (`requires_dist` edges, PEP 503 index), and `scripts/draft-dependency-edges-ext.ts` (npm edges for external-id-only records)
- Apply planner flow-map support: quoted flow keys (`"latest_stable": null`) and inserting missing flow keys (e.g. `pricing.tiers` into a flow pricing map)
- Craft Anything rendered-page captures as pricing/docs verification alongside Context.dev (exact tier name-to-price mapping from rendered rows; evidence ids recorded per draft), plus tier-1 evidence replacements from pinned-tag official files restoring 12 records to elite
- Applied sprint data: PyPI/npm-external dependency edges, homepage documentation links, crates/other-ecosystem tracked majors, verified co-membership edges — final tiers thin 1373, core-or-above 1853, strict-or-above 1178, elite 132 (elite below baseline from tier-2 demotions; applies now skip elite sources)
- Staging draft apply path (`scripts/apply-staging-drafts.ts`, dry-run by default) and further draft generators: `draft-relationships.ts`, `draft-version-enrichment.ts`, `draft-freshness-stagger.ts`; first applies moved thin 1886 → 1864, core-or-above 1340 → 1362, strict-or-above 1002 → 1004 (elite 149, records 3226 unchanged), no-maintainer 1092 → 1018, paid-no-pricing-tiers 420 → 417 (interim counts, superseded by the completed bulk applies below)
- Bounded OSV advisory-exposure prototype snapshot (`scripts/build-osv-snapshot.ts` → `staging/osv-snapshot/`; staging-only, not wired into the SQLite build, not a per-version verdict)
- `vet_mcp` hardening in `packages/catalog-core/src/vet-mcp.ts`: per-dimension tool-description quality checks (never aggregated into a verdict) and `LockToolPin` fingerprints per tool for lock writers, plus `scripts/vet-mcp-artifacts.ts`
- MCP payload truncation and pagination hardening (`apps/mcp-server/src/payload.ts`): per-array dropped counts with a recovery hint and v2 cursors bound to the filter set and catalog snapshot
- Trap-eval scoring extension (`scripts/eval-agent-real.ts`): task-scoped `expected_versions`/`forbidden_versions` matched per proposal segment, raw manifest spec preservation with exact-pin counting, and `pinned_unparseable` skips for non-semver catalog pins; 6 trap tasks landed; real-agent trap run landed 2026-12-13 (see below)
- Four 2026-12-13 research notes under `docs/research/` covering catalog build/search speed, MCP token performance, feature gaps, and the distribution harness; SQLite catalog build speedup (leader-measured ~4.5s)
- Completed bulk apply waves (re-measured 2026-12-13 with `npm run check:data`, errors 0, and `npm run report:perfect --silent`): thin 1886 → 1730, core-or-above 1340 → 1496, strict-or-above 1002 → 1024, elite 149 unchanged, records 3226 unchanged; coverage no_maintainer 532, no_relationships 965, license_unknown 526, version_unpinned 196, pricing_unknown 71, pricing_no_tiers 417, no_spec 194; perfect gaps missing_tracked_majors 2780, relationships_lt_3 2707, evidence_not_all_tier1 2089, missing_docs_link 1403, missing_repo_link 582, evidence_lt_3 595. Pending waves in flight, results not claimed: tracked-majors enum (target missing_tracked_majors 2780), repo-links (target missing_repo_link 582), latest-stable (target version_unpinned 196), Context.dev batch2 (targets pricing_unknown 71, pricing_no_tiers 417, missing_docs_link 1403), and dependency-edges (targets no_relationships 965, relationships_lt_3 2707); counts may shift again after they land
- Real-agent trap-eval results (`docs/research/trap-eval-real-2026-12-13.md`, n = 7, one sample per cell): with ToolChain pass/block/unknown 5/1/1 vs 3/1/3 without, fabricated (not in catalog) 0 vs 1, expected package 5/7 vs 4/7. Both conditions fail the Apollo 4.x EOL and Pydantic 1.x prompt-mandated versions despite ToolChain tool calls, so advice alone is insufficient and CI firewall enforcement (`.github/actions/toolchain-audit/`) is the fix path

### Changed

- Renamed the npm scope from `@toolchain/*` to `@toolchain-run/*` to match the `toolchain-run` npm organization (created 2026-12-12, owner `lawand11`); packages not yet published
- MCP text payloads are compact JSON and summaries drop null links and repeated evidence arrays
- Tool definitions drop from 11.7 KB to 7.8 KB: one-clause descriptions, no repeated titles or cache hints
- `get_playbook` one playbook drops from 6.8 KB to 1.4 KB by default; `select_stack` from 12.2 KB to 7.5 KB
- `audit_project_manifest` accepts `only: "problems"` to omit the SBOM and resolved dependency list
- CLI list payloads: playbooks 44.3 KB to 3.4 KB, collections 22.3 KB to 3.0 KB, impact 41.8 KB to 2.9 KB with `--brief`

## [2.1.0] - 2026-12-02

### Added

- Manifest-based repository auditing (`auditProjectManifests`, `catalog audit`, `audit_project_manifest`, and `/prepare` Repo Manifest Auditor tab) supporting `package.json`, `pyproject.toml`, `Cargo.toml`, and `go.mod` with EOL detection, SemVer conflict checks, license alerts, matching playbooks, and CycloneDX 1.6 SBOM export
- Deterministic onboarding starter kit generator (`AGENTS.md`, `.mcp.json`, `ADR-001`) across `@toolchain/catalog-core`, CLI (`catalog prepare --emit-starter`), and `/prepare`
- Deterministic tri-state SemVer range evaluator (`@toolchain/catalog-schema/semver`) wired into `detectStackConflicts` and `analyzeChangeImpact`
- SQLite migration `004_ei_graph_and_assets.sql` normalizing compatibility version ranges, evidence IDs, and `brand_assets` provenance
- MCP server upgrades: 10 read-only tools (`resolve_entity`, `audit_project_manifest`, multi-hop/path/impact on `get_compatibility`), 3 prompts, argument completions, Skills-over-MCP (`toolchain://skill/catalog-research`), SHA-256 tool catalog fingerprint, MCP `2026-07-28` cache hints/CORS headers, and hybrid SEP-1649 Server Cards (`/.well-known/mcp/server-card.json` & `/.well-known/mcp.json`)
- Machine discovery feeds: `/llms-full.txt`, `/opensearch.xml`, `<link rel="describedby">` / `rel="alternate"`, and embeddable monochrome SVG badges (`/badges/<id>.svg`)
- Interactive multi-hop compatibility graph & shortest-path explorer on resource detail pages with `lucide-react` UI icons and `context.dev` brand logo provenance tooltips
- 3 major-version delta snapshots (React 18→19, Prisma 6→7, TypeScript 5→7) and 5 verified comparable catalog records (`tech:jest`, `tech:nx`, `tech:typesense`, `tech:pgvector`, `tech:traefik`), bringing the catalog to 112 records, 8 version snapshots, and 106/112 verified `context.dev` brand logos
- Hardened static prompt-injection scanner (`@toolchain/catalog-schema/security`) detecting Unicode Tag (`U+E0000-U+E007F`) and Variation Selector smuggling across `knowledge/`, `skills/`, `AGENTS.md`, and `staging/`
- Upstream freshness extensions for `crates.io`, Go module proxy, OpenSSF Scorecard, live HTTP link health, and `analyzeChangeImpact` blast-radius reports
- `LICENSE-DATA` (CC BY 4.0) alongside the MIT code license
- Architecture decision record for the ToolChain rename and stack upgrade
- Node.js `>=22.12` engine constraint and explicit `types: ["node"]` for per-package builds
- `npm run check:config` guard for the Vercel SPA/MCP routing contract, and `npm run verify:routes` for full route verification
- CI web-route smoke test, daily production route monitoring, Dependabot, CodeQL, and `npm audit` in the security workflow

### Changed

- Renamed the project from AI-agents to ToolChain across docs, links, package names, and the MCP server identity (`toolchain-catalog`)
- Renamed the npm workspace scope from `@ai-agents/*` to `@toolchain/*`
- Upgraded the toolchain: TypeScript 7.0, React 19.3, React Router 8.5, Vite 8.4, Tailwind 4.3, Vitest 5.1, Biome 2.6, Commander 15.1, js-yaml 5.5, commitlint 21, lint-staged 17, jsdom 31, `@types/node` 26
- Migrated the web UI from `react-router-dom` (v7) to `react-router` v8
- Replaced the ad-hoc `catalog` CLI start path with `dist/index.cjs`
- Rewrote the README, contributing guide, security policy, getting-started guide, roadmap, and system docs to match the current implementation and shipped counts
- Unified all workspace package versions at `2.1.0`
- Generated indexes now use a deterministic build timestamp (`SOURCE_DATE_EPOCH`, else last `knowledge/` commit), so rebuilds are byte-identical and do not dirty the working tree
- Expanded the canonical catalog to 112 records across all 9 categories, with 9 curated collections, 6 engineering problem playbooks, and refreshed brand/SEO assets
- `search_resources` now returns `total`, `returned`, and `has_more` pagination metadata plus a hint when no records match
- Shared query tokenizer that preserves technology symbols (`C++`, `C#`, `F#`, `.NET`, `Node.js`, `react-router`)
- Search ranking now ignores common English stopwords, raising the frozen retrieval evaluation to Recall@5 1.00 and MRR 1.00 on the current 10-query set

### Fixed

- Removed 2 high-severity advisories via a `fast-json-patch` override for `ajv-cli`
- Added a Vite CSS side-effect declaration so TypeScript 7 can type-check the web entrypoint
- Excluded generated catalog JSON, `.well-known` server cards, and build output from Biome checks
- Search no longer returns unrelated catalog-order records when a query has no matches; the CLI, MCP server, and local web API now return an empty result set
- One-letter queries no longer match every document as a substring
- The remote Streamable HTTP MCP server (`/api/mcp`) now returns the same discovery-card payload and `total`/`returned`/`has_more` metadata as the offline stdio server; it previously reported `total` equal to `returned` and omitted most card fields
- Both MCP transports now read their advertised version from `package.json`, so the `initialize` handshake no longer reports the stale `2.0.0`
- Vercel SPA deep links (`/compare`, `/choices`) no longer return the platform 404: the unreliable negative-lookahead rewrite was replaced with a plain catch-all
- Publish workflow no longer fails on a missing `NPM_TOKEN`; tag/version mismatches fail fast and GitHub releases are created with the correct permissions

## [0.1.0] - 2026-11-30

### Added

- Initial project scaffolding (apps/, packages/, knowledge/, site-data/, migrations/, generated/, skills/, evals/)
- Commit convention (Conventional Commits) with commitlint and CI enforcement
- Biome formatter and linter configuration
- Agent instructions (`AGENTS.md`) with mandatory post-change commit rule
- Category registry with multi-category support
- Catalog JSON Schema with `primary_category` field
- Entry template and first example entry
- Contributing guide, getting-started guide, MCP interface documentation
- CI workflow (lint, typecheck, tests, schema validation)
- ADR template, evaluation methodology, security policy
- Per-app READMEs for catalog-web, mcp-server, and catalog-cli
- `DESIGN.md` design system contract
- `docs/system/` repository structure, overview, architecture, and technology stack
- `docs/research/` market, competitor, risk, and governance research

### Changed

- Replaced Prettier/ESLint with Biome for unified formatting and linting

### Fixed

- commitlint body line length (72 chars max) on all commit messages

[Unreleased]: https://github.com/lawand12-dev/ToolChain/compare/v2.1.0...HEAD
[2.1.0]: https://github.com/lawand12-dev/ToolChain/releases/tag/v2.1.0
[0.1.0]: https://github.com/lawand12-dev/ToolChain/releases/tag/v0.1.0
