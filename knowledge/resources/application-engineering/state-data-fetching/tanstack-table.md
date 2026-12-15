---
schema_version: "2.0.0"
id: "tech:tanstack-table"
record_revision: 2
kind: "library"
name: "TanStack Table"
aliases:
  - "@tanstack/table"
  - "React Table"
summary: "MIT-licensed headless table library providing sorting, filtering, grouping, aggregation, pagination, and row selection logic without rendering markup for React and other frameworks."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "frontend", "typescript", "react", "state-management"]
maintainer: {name: "Tanner Linsley and TanStack Contributors", type: "community", url: "https://tanstack.com"}
external_ids: {github_repo: "TanStack/table", npm_package: "@tanstack/react-table"}
links: {official_site: "https://tanstack.com/table/latest", documentation: "https://tanstack.com/table/latest/docs/introduction", repository: "https://github.com/TanStack/table", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library with a framework-agnostic core and bindings for React, Vue, Solid, Svelte, Angular, and more."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "Headless counterpart to rendered grids: TanStack/table is distinct from TanStack/query; you own markup and styling."}
verification: {status: "partially_verified", last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2022-01-19"},{"major":"8","status":"unknown","released_at":"2022-06-27"},{"major":"9","status":"current","released_at":"2026-08-04"}]}
fit:
  use_when:
    - {statement: "Data tables/grids where you need full control of markup/styles with headless sorting, filtering, grouping, and pagination logic.", evidence_ids: ["ev-002"]}
    - {statement: "Server-driven tables (manual pagination/sorting) paired with fetched data from React Query or similar.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Teams wanting a batteries-included rendered grid with built-in editing/export (consider AG Grid Community).", evidence_ids: ["ev-002"]}
    - {statement: "Non-table state problems; TanStack Table manages table state, not application/server state generally.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Headless means accessibility, virtualisation, and styling are your responsibility to assemble correctly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Consumed via @tanstack/react-table hooks such as useReactTable in React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tanstack-query", relation: "works_with", status: "conditional", conditions: "TanStack Query fetches server data paged/filtered for tables whose state TanStack Table manages client-side.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TanStack Table provides official framework adapters including Vue per its overview documentation."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Treat row data as untrusted display data: escape values rendered into cells and avoid raw HTML cell renderers."
evidence:
  - {id: "ev-001", claim: "The TanStack/table repository is the MIT-licensed headless UI library for building powerful datagrids with full markup control.", source_url: "https://github.com/TanStack/table", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "TanStack Table official docs describe the headless core, framework adapters, sorting/filtering/grouping, and server-side usage.", source_url: "https://tanstack.com/table/latest/docs/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official TanStack/table GitHub release @tanstack/react-table@9.3.1 confirms @tanstack/react-table latest stable version 9.3.1.", source_url: "https://github.com/TanStack/table/releases/tag/%40tanstack%2Freact-table%409.3.1", source_tier: "tier1_official_primary", version_scope: "9.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official TanStack/table GitHub releases page publishes TanStack Table package releases, including scoped @tanstack/react-table releases."
    source_url: "https://github.com/TanStack/table/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TanStack/table GitHub tags page lists released TanStack Table version tags."
    source_url: "https://github.com/TanStack/table/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official TanStack Table overview states official adapters are provided for React, Vue, Solid, Svelte and other frameworks."
    source_url: "https://tanstack.com/table/latest/docs/overview"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Optimal virtualization approach per framework adapter was not pinned in this revision."
  - "Exact latest stable patch version was not pinned; check TanStack/table releases."
spec:
  package_ecosystem: npm
  package_name: "@tanstack/react-table"
  install_command: npm install @tanstack/react-table
  module_formats: ["esm", "cjs"]
  typescript_types: bundled
---

# TanStack Table

## Overview
TanStack Table is a headless table engine. It computes row models (sorted/filtered/grouped/paginated) and exposes header/cell rendering helpers, while your components render the actual <table> markup. Adapters exist for React, Vue, Solid, Svelte, Angular, and others.

## When to use
- Data tables/grids where you need full control of markup/styles with headless sorting, filtering, grouping, and pagination logic.
- Server-driven tables (manual pagination/sorting) paired with fetched data from React Query or similar.

## When to avoid
- Teams wanting a batteries-included rendered grid with built-in editing/export (consider AG Grid Community).
- Non-table state problems; TanStack Table manages table state, not application/server state generally.

## Installation and setup
```bash
npm install @tanstack/react-table
```

## Configuration and usage
Minimal usage:

```typescript
import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from "@tanstack/react-table";

type Order = { id: string; total: number };
const helper = createColumnHelper<Order>();
const columns = [helper.accessor("id", { header: "ID" }), helper.accessor("total", { header: "Total" })];
const table = useReactTable({ data: [{ id: "o1", total: 42 }], columns, getCoreRowModel: getCoreRowModel() });
```

## Limitations and trade-offs
- Headless means accessibility, virtualisation, and styling are your responsibility to assemble correctly.
- Manual (server-side) mode requires wiring Table state back to your API query keys/fetches yourself.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Treat row data as untrusted display data: escape values rendered into cells and avoid raw HTML cell renderers.
- Keep @tanstack/react-table patched via npm alongside matching framework adapter versions.
- Official documentation: https://tanstack.com/table/latest/docs/introduction

## Version notes
- TanStack Table v8 is the current major line; pin the adapter major and review migration notes for state/column API changes.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The TanStack/table repository is the MIT-licensed headless UI library for building powerful datagrids with full markup control. | https://github.com/TanStack/table | 2026-12-11 |
| `ev-002` | TanStack Table official docs describe the headless core, framework adapters, sorting/filtering/grouping, and server-side usage. | https://tanstack.com/table/latest/docs/introduction | 2026-12-11 |

**Unknowns:** Optimal virtualization approach per framework adapter was not pinned in this revision. Exact latest stable patch version was not pinned; check TanStack/table releases.
