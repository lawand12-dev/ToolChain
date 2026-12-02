# ToolChain Documentation

Product architecture, contributor guides, deployment runbooks, active plans, and architecture decision records.

## Start here

- [`getting-started.md`](getting-started.md): local setup, build, Web UI, Remote and stdio MCP, CLI, and quality gates.
- [`../README.md`](../README.md): repository overview and quickstart.
- [`../CATALOG.md`](../CATALOG.md): generated master catalog index across all 9 categories and 112 verified records.
- [`../DESIGN.md`](../DESIGN.md): editorial visual system, semantic tokens, and accessibility rules.

## Guides

- [`guides/README.md`](guides/README.md): guide index.
- [`guides/vercel-deployment.md`](guides/vercel-deployment.md): deploying `toolchain.run` (static web UI, `/api/mcp`, static exports) on Vercel.
- [`guides/mcp-and-agent-serving.md`](guides/mcp-and-agent-serving.md): connecting Claude Code, Cursor, Codex, OpenCode, VS Code, CLI, and offline SQLite caches.
- [`guides/publishing.md`](guides/publishing.md): package/release publishing workflow.
- [`guides/open-source-best-practices.md`](guides/open-source-best-practices.md): cataloging, evidence verification, and open-source maintenance standards.

## Design

- [`../DESIGN.md`](../DESIGN.md): canonical ToolChain visual system contract (tokens, brand, core rules).
- [`design/README.md`](design/README.md): design docs hub - project-specific rules (foundations, components, accessibility, content, motion, checklist) plus external reference research.

## Architecture and system specification

- [`system/README.md`](system/README.md): current system/runtime specification index.
- [`architecture/README.md`](architecture/README.md): architecture-level specifications index.
- [`engineering-intelligence/README.md`](engineering-intelligence/README.md): Engineering Intelligence workstream (19 specifications, live Context.dev provenance audit, technical demonstrations A-H, and ToolChain integration blueprint).
- [`architecture/knowledge-repository-architecture.md`](architecture/knowledge-repository-architecture.md): canonical v2.0.0 knowledge repository specification (9 categories, 60 subcategories, 12 kinds). The shipped v2.1.0 server adds `prepare_project_blueprint` and `get_playbook` for 10 tools plus 6 URI templates.
- [`system/overview.md`](system/overview.md): product boundary and runtime request flow.
- [`system/architecture.md`](system/architecture.md): system architecture index.
- [`system/technology-stack.md`](system/technology-stack.md): verified stack decisions and dependency versions.
- [`system/repository-structure.md`](system/repository-structure.md): monorepo layout rationale.
- [`system/catalog/`](system/catalog/): data model, entry format, authoring, search, and resource serving.
- [`system/ingestion/`](system/ingestion/): discovery and freshness workflows.
- [`system/interfaces/`](system/interfaces/): MCP and agent integration contracts.
- [`system/operations/`](system/operations/): trust, governance, validation, and scope.

## Plans and roadmap

- [`plans/README.md`](plans/README.md): plan conventions, active plan index, and template.
- [`plans/ROADMAP.md`](plans/ROADMAP.md): active v2.1.0 roadmap, competitor gap analysis, and serving strategy.
- [`plans/TEMPLATE.md`](plans/TEMPLATE.md): template for new execution plans.
- [`plans/archive/`](plans/archive/): historical/superseded plans.

## Releases, proposals, and decisions

- [`releases/`](releases/): per-version release records (save every version) alongside root [`../CHANGELOG.md`](../CHANGELOG.md).
- [`rfcs/`](rfcs/): proposals/design RFCs before decisions are accepted.
- [`adr/`](adr/): architecture decision records (ADRs) for accepted system boundary changes.

## Operations, metrics, and evaluations

- [`runbooks/`](runbooks/): maintainer runbooks for release, deploy, freshness review, and rollback.
- [`postmortems/`](postmortems/): incident/regression postmortems and preventive actions.
- [`metrics/`](metrics/): benchmark and catalog-growth snapshots over time.
- [`evals/README.md`](evals/README.md): frozen evaluation query set and judgment methodology.

## Research

- [`research/README.md`](research/README.md): research index and area map.
- [`research/`](research/): market, competitor, schema, freshness, and governance research notes (including [`research/engineering-intelligence-research.md`](research/engineering-intelligence-research.md)).
