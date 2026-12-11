---
schema_version: "2.0.0"
id: "tech:react-router"
record_revision: 1
kind: "library"
name: "React Router"
aliases:
  - "react-router"
  - "Remix Router"
summary: "Multi-strategy router and optional Vite full-stack framework for React supporting Declarative, Data, and Framework modes with nested layouts, loaders, and actions."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags:
  - "open-source"
  - "react"
  - "typescript"
  - "javascript"
  - "vite"
  - "routing"
  - "ssr"
  - "fullstack"
maintainer:
  name: "Shopify (Remix team)"
  type: "company"
  url: "https://reactrouter.com"
external_ids:
  context7_id: "/remix-run/react-router"
  npm_package: "react-router"
  purl: "pkg:npm/react-router"
  github_repo: "remix-run/react-router"
links:
  official_site: "https://reactrouter.com"
  documentation: "https://reactrouter.com/home"
  repository: "https://github.com/remix-run/react-router"
  changelog: "https://reactrouter.com/changelog"
  security_advisories: "https://github.com/remix-run/react-router/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source router and framework library."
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
  note: "React Router v8 is the current major release; v7 receives security updates; v6 and Remix v2 are End of Life."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "8.5.3"
  recommended_version: "8.x (new apps on React 19.2+ / Node 22.22+); 7.x (existing v7 apps)"
  minimum_supported: "7.x"
  lts: "7.18.7"
  tracked_majors:
    - major: "8"
      status: "current"
      released_at: null
      eol_at: null
      docs_url: "https://reactrouter.com/home"
      snapshot_path: null
      migration_url: "https://remix.run/blog/react-router-v8"
    - major: "7"
      status: "supported"
      released_at: "2024-11-22"
      eol_at: null
      docs_url: "https://reactrouter.com/home"
      snapshot_path: "knowledge/versions/tech-react-router/7.md"
      migration_url: "https://remix.run/blog/react-router-v8"
    - major: "6"
      status: "eol"
      released_at: "2021-11-03"
      eol_at: null
      docs_url: "https://reactrouter.com/6.30.3"
      snapshot_path: "knowledge/versions/tech-react-router/6.md"
      migration_url: "https://reactrouter.com/upgrading/v6"
fit:
  use_when:
    - statement: "You want one React routing foundation that scales from lightweight SPA Declarative routing to Vite-powered SSR Framework mode with nested loaders and actions."
      evidence_ids:
        - "ev-002"
        - "ev-003"
    - statement: "You are upgrading a React Router v6 or Remix v2 application and need a documented, incremental migration path off EOL releases."
      evidence_ids:
        - "ev-003"
  avoid_when:
    - statement: "You require strict compile-time typed URL search-param schemas across every link and loader without codegen (compare TanStack Router)."
      evidence_ids:
        - "ev-002"
    - statement: "You are already standardizing on Next.js App Router and do not want a separate client router layer."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Supports three distinct usage modes (Declarative, Data, Framework), which increases flexibility but requires teams and coding agents to pick one mode explicitly."
      evidence_ids:
        - "ev-002"
    - statement: "React Router v8 drops the legacy react-router-dom mirror package and raises baseline requirements to Node 22.22+, React 19.2.7+, and Vite 7+."
      evidence_ids:
        - "ev-003"
relationships:
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: ">=8.0"
    target_version_range: ">=19.2.7"
    conditions: "React Router v8 baseline requires React 19.2.7+ (v7 supports React 18+ and 19)."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=8.0"
    target_version_range: ">=7.0"
    conditions: "Framework mode runs as a Vite plugin requiring Vite 7+ in React Router v8."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:tanstack-router"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide nested React routing and optional Vite full-stack modes with different type-safety designs."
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
  trust_notes: "Validate route params, formData, and CSRF origin checks in server actions; upgrade off EOL v6 so security fixes remain available."
evidence:
  - id: "ev-001"
    claim: "React Router is published under the MIT license in remix-run/react-router with latest v8.5.3 and supported v7.18.7 releases."
    source_url: "https://github.com/remix-run/react-router/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.5.3 / 7.18.7"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official React Router changelog documents v7/v8 releases, bundled Markdown docs in node_modules/react-router/docs, and removal of react-router-dom in v8."
    source_url: "https://reactrouter.com/changelog"
    source_tier: "tier1_official_primary"
    version_scope: "7.x / 8.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official React Router v8 announcement specifies Node 22.22+, React 19.2.7+, Vite 7+ baselines, removal of react-router-dom, and EOL status for v6 and Remix v2."
    source_url: "https://remix.run/blog/react-router-v8"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official documentation for React Router describes setup, features, and usage workflows."
    source_url: "https://reactrouter.com/home"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact future EOL date for the React Router v7 security maintenance line has not been published."
spec:
  package_ecosystem: "npm"
  package_name: "react-router"
  install_command: "npm install react-router"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "v8: Node >= 22.22.0, React >= 19.2.7, Vite >= 7 (Framework mode); v7: Node >= 20, React >= 18"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# React Router

## Overview
React Router is a multi-strategy routing library and Vite-powered full-stack framework for React. Developers can adopt it in Declarative mode (`<BrowserRouter>`), Data mode (`createBrowserRouter` with loaders and actions), or Framework mode (file/config routes, SSR, typegen, and server handlers).

## When to use
- React SPAs needing nested layouts, URL search-parameter synchronization, and straightforward `<Routes>` declarations.
- Teams migrating from Remix v2 or React Router v6 onto a supported major release (`v7` or `v8`).
- Full-stack Vite + React applications that prefer standard Web Fetch Request/Response loaders and actions.

## When to avoid
- Projects where strict compile-time typed search-parameter validation is a primary requirement; evaluate `tech:tanstack-router`.
- Teams already using Next.js App Router for routing and server rendering.

## Installation and setup
Install `react-router` directly (do NOT install the removed `react-router-dom` package on v7/v8):

```bash
npm install react-router
```

For a new full-stack Framework mode project:

```bash
npx create-react-router@latest my-app
```

## Configuration and usage
Import everything from `react-router` (or `react-router/dom` for DOM-specific hydration helpers):

```tsx
import { BrowserRouter, Link, Route, Routes } from "react-router";

export function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/projects">Projects</Link>
      </nav>
      <Routes>
        <Route path="/projects" element={<h1>Projects</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
```

## Limitations and trade-offs
- **Mode confusion for coding agents:** Tutorials from v6 often import `react-router-dom` or mix Declarative and Data mode APIs. Always verify the installed major version before editing routes.
- **v8 runtime floor:** Adopting v8 requires Node 22.22+, React 19.2.7+, and Vite 7+ in Framework mode; teams pinned to older runtimes should target v7 (`7.18.x`).

## Security and trust
- Validate route params and form payloads on the server; do not rely on client route guards for authorization.
- React Router v6 and Remix v2 are End of Life and no longer receive security patches. Upgrade to v7 or v8.
- Track advisories at `https://github.com/remix-run/react-router/security/advisories`.

## Version notes
- **v8.5.3** is the latest stable release; removes `react-router-dom` completely and drops deprecated `meta` `data` fields in favor of `loaderData`.
- **v7.18.7** remains supported for security updates and ships bundled Markdown documentation in `node_modules/react-router/docs` (since v7.17.0).
- **v6.x** and **Remix v2** are End of Life. Inspect `knowledge/versions/tech-react-router/6.md` and `7.md` for version deltas.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license, v8.5.3 latest, v7.18.7 supported | remix-run/react-router Releases | 2026-12-01 |
| `ev-002` | Changelog, bundled docs, react-router-dom removal | reactrouter.com/changelog | 2026-12-01 |
| `ev-003` | v8 runtime baselines and v6/Remix v2 EOL | remix.run/blog/react-router-v8 | 2026-12-01 |
| `ev-004` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact future EOL date for the React Router v7 security maintenance line has not been published.
