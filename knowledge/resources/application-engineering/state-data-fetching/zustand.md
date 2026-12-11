---
schema_version: "2.0.0"
id: "tech:zustand"
record_revision: 1
kind: "library"
name: "Zustand"
aliases:
  - "zustand"
summary: "Small, unopinionated React state-management library using hook-based external stores with selector subscriptions, middleware, and zero context providers."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags:
  - "open-source"
  - "react"
  - "typescript"
  - "javascript"
  - "state-management"
maintainer:
  name: "Poimandres (pmndrs)"
  type: "community"
  url: "https://zustand.docs.pmnd.rs"
external_ids:
  npm_package: "zustand"
  purl: "pkg:npm/zustand"
  github_repo: "pmndrs/zustand"
  context7_id: "/pmndrs/zustand"
links:
  official_site: "https://zustand.docs.pmnd.rs"
  documentation: "https://zustand.docs.pmnd.rs/getting-started/introduction"
  repository: "https://github.com/pmndrs/zustand"
  changelog: "https://github.com/pmndrs/zustand/releases"
  security_advisories: "https://github.com/pmndrs/zustand/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source state library."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "browser"
  - "ios"
  - "android"
  - "cross-platform"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Zustand v5 uses React's native useSyncExternalStore and drops legacy React <18 compatibility."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "5.1.0"
  recommended_version: "5.x"
  minimum_supported: "5.0"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: "2024-10-16"
      eol_at: null
      docs_url: "https://zustand.docs.pmnd.rs"
      snapshot_path: null
      migration_url: "https://zustand.docs.pmnd.rs/migrations/migrating-to-v5"
fit:
  use_when:
    - statement: "Multiple distant React components share transient client UI state (drawers, selection sets, editors) that does not belong in the URL or server cache."
      evidence_ids:
        - "ev-001"
    - statement: "You want selector-based subscriptions without wrapping your application tree in React Context providers."
      evidence_ids:
        - "ev-001"
  avoid_when:
    - statement: "You are caching remote HTTP/API responses, where TanStack Query handles retries, invalidation, and stale-while-revalidate automatically."
      evidence_ids:
        - "ev-001"
    - statement: "Your state belongs in URL query params (filters, search, compare IDs) so refresh and link sharing preserve state."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "Unopinionated store design keeps boilerplate minimal but requires team discipline around selectors (useShallow) to prevent unnecessary re-renders."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: ">=5.0"
    target_version_range: ">=18.0"
    conditions: "Zustand v5 relies on React 18/19 useSyncExternalStore."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:tanstack-query"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=5.0"
    conditions: "Common pairing: TanStack Query manages server state while Zustand handles shared client UI state."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Zustand stores are written in TypeScript with typed state and middleware."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "browser_dom"
  trust_notes: "Avoid persisting sensitive auth tokens or PII into localStorage via zustand/middleware persist."
evidence:
  - id: "ev-001"
    claim: "pmndrs/zustand is MIT-licensed with latest stable release v5.1.0."
    source_url: "https://github.com/pmndrs/zustand/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.1.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official site for Zustand describes the product, its features, and intended use."
    source_url: "https://zustand.docs.pmnd.rs"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official repository for Zustand contains source code, README, and project documentation."
    source_url: "https://github.com/pmndrs/zustand"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official security page for Zustand provides the project vulnerability reporting and advisory channel."
    source_url: "https://github.com/pmndrs/zustand/security/advisories"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
unknowns:
  - "Server-side rendering per-request store isolation requires explicit React Context factories in SSR frameworks like Next.js."
spec:
  package_ecosystem: "npm"
  package_name: "zustand"
  install_command: "npm install zustand"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "React >= 18.0"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: true
---

# Zustand

## Overview
Zustand is a minimal hook-based state management library for React built around external stores and fine-grained selector subscriptions. It requires no React Context provider boilerplate and ships optional middleware for persistence, Redux DevTools, and Immer.

## When to use
- Shared transient client UI state across sibling or deeply nested components (canvas editors, selection panels, command menus).
- Pairing with `tech:tanstack-query` so server state stays in Query while client UI state lives in small Zustand stores.

## When to avoid
- Server-fetched API caching (use `tech:tanstack-query`).
- Shareable search, pagination, or comparison selections that belong in URL search params.

## Installation and setup
```bash
npm install zustand
```

## Configuration and usage
```typescript
import { create } from "zustand";

type PanelStore = {
  selectedIds: string[];
  toggle: (id: string) => void;
};

export const usePanelStore = create<PanelStore>()((set) => ({
  selectedIds: [],
  toggle: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((x) => x !== id)
        : [...state.selectedIds, id],
    })),
}));
```

## Limitations and trade-offs
- **SSR state leakage:** Module-scoped global stores must NEVER hold per-user request data on SSR servers; create per-request stores via React Context when rendering on the server.
- **v5 selector stability:** Returning new object literals from a selector triggers infinite loops in React 18/19 unless wrapped with `useShallow` from `zustand/react/shallow`.

## Security and trust
- Do not store bearer tokens or sensitive customer data in `persist` middleware backed by `localStorage`.
- Track advisories at `https://github.com/pmndrs/zustand/security/advisories`.

## Version notes
- Latest verified stable release is `5.1.0` (observed 2026-12-01).
- v5 drops React <18 and requires explicit `useShallow` for object/array selectors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and v5.1.0 stable release | pmndrs/zustand Releases | 2026-12-01 |
| `ev-002` | Official site | Official site | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** SSR per-request store patterns vary across Next.js App Router and TanStack Start and require explicit Context wiring.
