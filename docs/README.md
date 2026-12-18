# ToolChain Documentation

Product architecture, contributor guides, deployment runbooks, active plans, and architecture decision records.

## Start here

- [`getting-started.md`](getting-started.md): local setup, build, Web UI, Remote and stdio MCP, CLI, and quality gates.
- [`../README.md`](../README.md): repository overview and quickstart.
- [`../CATALOG.md`](../CATALOG.md): generated master catalog index across all 9 categories and 3226 verified records.
- [`../DESIGN.md`](../DESIGN.md): editorial visual system, semantic tokens, and accessibility rules.

## Guides

- [`guides/vercel-deployment.md`](guides/vercel-deployment.md): deploying `toolchain.run` (static web UI, `/api/mcp`, static exports) on Vercel.
- [`guides/mcp-and-agent-serving.md`](guides/mcp-and-agent-serving.md): connecting Claude Code, Cursor, Codex, OpenCode, VS Code, CLI, and offline SQLite caches.
- [`guides/open-source-best-practices.md`](guides/open-source-best-practices.md): cataloging, evidence verification, and open-source maintenance standards.

## Architecture and system specification

- [`engineering-intelligence/README.md`](engineering-intelligence/README.md): Engineering Intelligence workstream (19 specifications, live Context.dev provenance audit, technical demonstrations A-H, and ToolChain integration blueprint).
- [`architecture/knowledge-repository-architecture.md`](architecture/knowledge-repository-architecture.md): canonical v2.1.0 knowledge repository specification (12 categories, 112 subcategories, 12 kinds). The shipped v2.1.0 server adds `prepare_project_blueprint`, `get_playbook`, `changes_since`, and `get_ecosystem`, for 25 tools plus 7 URI templates.
- [`system/overview.md`](system/overview.md): product boundary and runtime request flow.
- [`system/architecture.md`](system/architecture.md): system architecture index.
- [`system/technology-stack.md`](system/technology-stack.md): verified stack decisions and dependency versions.
- [`system/repository-structure.md`](system/repository-structure.md): monorepo layout rationale.
- [`system/catalog/`](system/catalog/): data model, entry format, authoring, search, and resource serving.
- [`system/ingestion/`](system/ingestion/): discovery and freshness workflows.
- [`system/interfaces/`](system/interfaces/): MCP and agent integration contracts.
- [`system/operations/`](system/operations/): trust, governance, validation, and scope (including [`source-trust-and-data-rules.md`](system/operations/source-trust-and-data-rules.md)).

## Plans and roadmap

- [`plans/README.md`](plans/README.md): active vs archived plan index, conventions, and template.
- [`plans/ROADMAP.md`](plans/ROADMAP.md): active product roadmap and serving strategy.
- [`plans/100x-to-1000x-strategy.md`](plans/100x-to-1000x-strategy.md): 100X depth, Context.dev live layer, OS daemon, and 4 product-first moat multipliers.
- [`plans/distribution-launch-kit.md`](plans/distribution-launch-kit.md): prepared release & registry launch kit (gated on publish approval).
- [`plans/archive/`](plans/archive/): completed and superseded plans (`perfect-record-factory.md`, `agent-readiness-and-relationship-graph.md`, `competitor-analysis-agent-gate.md`, `principal-decision-intelligence.md`, v1 blueprints).

## Releases, proposals, and decisions

- [`releases/`](releases/): per-version release records (save every version) alongside root [`../CHANGELOG.md`](../CHANGELOG.md).
- [`rfcs/`](rfcs/): proposals/design RFCs before decisions are accepted — active draft: [`rfcs/0004-elite-source-of-truth-architecture.md`](rfcs/0004-elite-source-of-truth-architecture.md).
- [`adr/`](adr/): architecture decision records (ADRs) for accepted system boundary changes.

## Operations, metrics, and evaluations

- [`runbooks/`](runbooks/): maintainer runbooks for release, deploy, freshness review, and rollback.
- [`postmortems/`](postmortems/): incident/regression postmortems and preventive actions.
- [`metrics/`](metrics/): benchmark and catalog-growth snapshots over time.
- [`evals/README.md`](evals/README.md): frozen evaluation query set and judgment methodology.

## Research

- [`research/`](research/): market, competitor, schema, freshness, and governance research notes:
  - [`research/elite-8-layer-model-2026-12-18.md`](research/elite-8-layer-model-2026-12-18.md): 8-layer, 32-dimension Elite source-of-truth blueprint with OSS and closed-source/SaaS parity signals.
  - [`research/elite-architecture-validation-2026-12-18.md`](research/elite-architecture-validation-2026-12-18.md): stress-test of the 8-layer/32-dimension model against Backstage, Cortex, OpsLevel, `deps.dev`, `endoflife.date`, and MCP progressive disclosure (4 anti-patterns, 6 guardrails, volatility refresh matrix).
  - [`research/taxonomy-and-relationship-graph-2026-12-18.md`](research/taxonomy-and-relationship-graph-2026-12-18.md): category/subcategory sizing, single-tree + capability-facet organization, and SQLite relationship graph architecture (preventing N^2 `alternative_to` explosion).
  - [`research/competitor-landscape-2026-12-18.md`](research/competitor-landscape-2026-12-18.md): 2025–2026 competitive landscape across 5 adjacent silos (directories, AI docs MCPs, IDPs, SaaS procurement/trust, AI search) and ToolChain whitespace analysis.
  - [`research/data-layer-frameworks-2026-12-17.md`](research/data-layer-frameworks-2026-12-17.md): 30+ dimension framework survey (ISO 25010/25012, OpenSSF, NIST SSDF, OWASP ASVS, SLSA, CycloneDX, SPDX, CHAOSS).
  - [`research/competitor-context-dev-2026-12-17.md`](research/competitor-context-dev-2026-12-17.md): Context.dev capabilities and ecosystem comparison.
  - [`research/engineering-intelligence-research.md`](research/engineering-intelligence-research.md): engineering intelligence research baseline.
