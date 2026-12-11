---
schema_version: "2.0.0"
id: "tech:tanstack-router"
record_revision: 1
kind: "library"
name: "TanStack Router"
aliases:
  - "@tanstack/react-router"
  - "TanStack Start"
summary: "End-to-end type-safe React router with validated URL search parameters, built-in data caching, nested route trees, and optional full-stack SSR via TanStack Start."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags:
  - "open-source"
  - "react"
  - "typescript"
  - "vite"
  - "routing"
  - "typed"
  - "ssr"
maintainer:
  name: "TanStack"
  type: "community"
  url: "https://tanstack.com"
external_ids:
  npm_package: "@tanstack/react-router"
  purl: "pkg:npm/@tanstack/react-router"
  github_repo: "TanStack/router"
  context7_id: "/tanstack/router"
links:
  official_site: "https://tanstack.com/router/latest"
  documentation: "https://tanstack.com/router/latest/docs/framework/react/overview"
  repository: "https://github.com/TanStack/router"
  changelog: "https://github.com/TanStack/router/releases"
  security_advisories: "https://github.com/TanStack/router/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source router and full-stack Start toolkit."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "browser"
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
  - "edge"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "TanStack Router v1.x and TanStack Start 1.x are both stable; router plugin requires Vite 6+ and Node 20.19+ or 22.12+."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.169.0"
  recommended_version: "1.x"
  minimum_supported: "1.x"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: "2023-12-19"
      eol_at: null
      docs_url: "https://tanstack.com/router/latest/docs/framework/react/overview"
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want 100% TypeScript-inferred route paths, path params, validated JSON search params, and loader data across an entire React application."
      evidence_ids:
        - "ev-002"
    - statement: "You want URL search parameters to serve as a typed, bookmarkable state manager for filters, pagination, and dashboards."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You are writing plain JavaScript without TypeScript, where TanStack Router's signature compile-time route inference delivers little advantage."
      evidence_ids:
        - "ev-002"
    - statement: "Your team wants minimal build-time codegen and already relies on React Router or Next.js App Router."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "File-based routing generates a typed routeTree.gen.ts file via a Vite/Rsbuild plugin, adding a build step in exchange for complete static type checking."
      evidence_ids:
        - "ev-001"
        - "ev-002"
    - statement: "High release cadence across the monorepo packages requires keeping @tanstack/* packages aligned."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: ">=1.0"
    target_version_range: ">=18.0"
    conditions: "Targets React 18 and 19 applications."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:tanstack-query"
    relation: "integrates_with"
    source_version_range: ">=1.0"
    target_version_range: ">=5.0"
    conditions: "Route loaders prefetch TanStack Query caches cleanly for instant navigation."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=1.169"
    target_version_range: ">=6.0"
    conditions: "Official @tanstack/router-plugin requires Vite 6+ for route-tree generation and code splitting."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:react-router"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both offer nested React routing and optional Vite SSR full-stack frameworks."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "browser_dom"
    - "node_runtime"
  trust_notes: "Always validate URL search params with Zod/Valibot/Standard Schema before passing values into API queries or redirects."
evidence:
  - id: "ev-001"
    claim: "TanStack/router releases confirm MIT licensing, 1.169+ releases, Vite 6+ peer requirement, and Node ^20.19.0 || >=22.12.0 engine baseline."
    source_url: "https://github.com/TanStack/router/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official TanStack Router and TanStack Start docs specify end-to-end typed routes, validated URL search state, loaders, and stable full-stack SSR via Start."
    source_url: "https://tanstack.com/router/latest"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official documentation for TanStack Router describes setup, features, and usage workflows."
    source_url: "https://tanstack.com/router/latest/docs/framework/react/overview"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for TanStack Router contains source code, README, and project documentation."
    source_url: "https://github.com/TanStack/router"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Long-term TypeScript compiler memory overhead on repositories with 1,000+ generated route definitions was not benchmarked here."
spec:
  package_ecosystem: "npm"
  package_name: "@tanstack/react-router"
  install_command: "npm install @tanstack/react-router && npm install -D @tanstack/router-plugin"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "Node ^20.19.0 || >=22.12.0, Vite >= 6 (for router plugin)"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# TanStack Router

## Overview
TanStack Router is a TypeScript-first router for React that treats the URL as a typed, validated state manager. Route paths, path parameters, search parameters, and loader return types flow statically into every `<Link>`, `useSearch()`, and `useLoaderData()` call, and TanStack Start layers full-document SSR and server functions on top of the same route tree.

## When to use
- Data-dense SaaS applications, admin dashboards, and search interfaces with complex filterable URL state.
- TypeScript teams that want broken links or invalid search params caught at compile time by `tsc`.
- Projects pairing Vite with `tech:tanstack-query` and optional full-stack SSR via TanStack Start.

## When to avoid
- Plain JavaScript projects without TypeScript.
- Simple brochure websites where static routing or Astro is simpler.

## Installation and setup
```bash
npm install @tanstack/react-router
npm install -D @tanstack/router-plugin
```

## Configuration and usage
Define a route with validated search params:

```tsx
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/catalog")({
  validateSearch: z.object({
    q: z.string().optional(),
    page: z.number().int().min(1).default(1),
  }),
  component: CatalogView,
});

function CatalogView() {
  const { q, page } = Route.useSearch();
  return <p>Query: {q ?? "all"} (page {page})</p>;
}
```

## Limitations and trade-offs
- **Codegen step:** File-based routing relies on `@tanstack/router-plugin` maintaining `routeTree.gen.ts`.
- **Package alignment:** Keep `@tanstack/react-router`, `@tanstack/router-plugin`, and `@tanstack/react-start` synchronized on the same minor version.

## Security and trust
- Treat URL search parameters as untrusted user input and validate every field via `validateSearch`.
- Enforce authentication and tenant isolation in server functions or backend APIs, not solely in client `beforeLoad` hooks.

## Version notes
- Latest verified line is `1.169+` (observed 2026-12-01), with TanStack Start `1.x` stable.
- Requires Node `^20.19.0 || >=22.12.0` and Vite `>=6` for the router plugin.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license, v1.169+, Node & Vite peer ranges | TanStack/router Releases | 2026-12-01 |
| `ev-002` | Typed routes, search-param state, TanStack Start | tanstack.com/router/latest | 2026-12-01 |
| `ev-003` | Official documentation | Official docs | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** TypeScript compiler memory usage on very large route trees (1,000+ routes) was not benchmarked here.
