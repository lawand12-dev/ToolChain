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
- [`architecture/knowledge-repository-architecture.md`](architecture/knowledge-repository-architecture.md): canonical v2.0.0 knowledge repository specification (9 categories, 85 subcategories, 12 kinds). The shipped v2.1.0 server adds `prepare_project_blueprint` and `get_playbook`, and later work adds `changes_since`, for 24 tools plus 7 URI templates.
- [`system/overview.md`](system/overview.md): product boundary and runtime request flow.
- [`system/architecture.md`](system/architecture.md): system architecture index.
- [`system/technology-stack.md`](system/technology-stack.md): verified stack decisions and dependency versions.
- [`system/repository-structure.md`](system/repository-structure.md): monorepo layout rationale.
- [`system/catalog/`](system/catalog/): data model, entry format, authoring, search, and resource serving.
- [`system/ingestion/`](system/ingestion/): discovery and freshness workflows.
- [`system/interfaces/`](system/interfaces/): MCP and agent integration contracts.
- [`system/operations/`](system/operations/): trust, governance, validation, and scope (including [`source-trust-and-data-rules.md`](system/operations/source-trust-and-data-rules.md)).

## Plans and roadmap

- [`plans/README.md`](plans/README.md): plan conventions, active plan index, and template.
- [`plans/ROADMAP.md`](plans/ROADMAP.md): active v2.1.0 roadmap, competitor gap analysis, and serving strategy.
- [`plans/TEMPLATE.md`](plans/TEMPLATE.md): template for new execution plans.
- [`plans/perfect-record-factory.md`](plans/perfect-record-factory.md): perfect-record factory plan — tier baseline (core 1340, elite 149 of 3226) and staging-draft waves A–E.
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

- [`research/`](research/): market, competitor, schema, freshness, and governance research notes (including [`research/engineering-intelligence-research.md`](research/engineering-intelligence-research.md)).
