---
schema_version: "2.0.0"
id: "tech:tanstack-query"
record_revision: 1
kind: "library"
name: "TanStack Query"
aliases:
  - "React Query"
  - "@tanstack/react-query"
summary: "Asynchronous server-state management library providing request deduplication, stale-while-revalidate caching, pagination, optimistic mutations, and SSR hydration."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags:
  - "open-source"
  - "state-management"
  - "caching"
  - "react"
  - "typescript"
maintainer:
  name: "Tanner Linsley and TanStack Contributors"
  type: "community"
  url: "https://tanstack.com"
external_ids:
  context7_id: "/tanstack/query"
  npm_package: "@tanstack/react-query"
  purl: "pkg:npm/%40tanstack/react-query"
  github_repo: "TanStack/query"
links:
  official_site: "https://tanstack.com/query/latest"
  documentation: "https://tanstack.com/query/latest/docs/framework/react/overview"
  repository: "https://github.com/TanStack/query"
  changelog: "https://github.com/TanStack/query/releases"
  security_advisories: "https://github.com/TanStack/query/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library with official adapters for React, Vue, Solid, Svelte, and Angular."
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
  note: "v5 is the active major release with unified object-argument APIs, queryOptions(), and first-class Suspense hooks."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "5.62.2"
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2023-10-17"}]
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2023-10-17"}]
fit:
  use_when:
    - statement: "Your frontend application fetches, caches, polls, paginates, or mutates remote REST/RPC/GraphQL data and needs automatic background refetching and deduplication."
      evidence_ids:
        - "ev-002"
    - statement: "You want to separate remote server cache management from local UI state and eliminate manual useEffect loading/race-condition boilerplate."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need pure synchronous client-only UI state (theme toggles, modal open state, canvas coordinates) better handled by React state or Zustand."
      evidence_ids:
        - "ev-002"
    - statement: "Your application relies exclusively on static build-time data or pure server-rendered forms with no client-side data revalidation."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Requires disciplined query key hierarchy design and explicit invalidation rules so mutations do not leave stale UI views."
      evidence_ids:
        - "ev-002"
    - statement: "Does not normalize relational entities automatically by ID across arbitrary queries the way GraphQL normalized caches (Apollo/Relay) do."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=18.0"
    conditions: "Consumed via @tanstack/react-query hooks including useQuery, useMutation, and useSuspenseQuery."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:trpc"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=11.0"
    conditions: "tRPC's React client wraps TanStack Query with auto-generated typed query keys and queryOptions."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=5.0"
    conditions: "Ships bundled TypeScript types with queryOptions() inference for data, error, and cache utilities."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "browser_network_fetch"
  trust_notes: "Create a fresh QueryClient per HTTP request during SSR to avoid leaking authenticated user data across concurrent server renders; clear the query cache on logout."
evidence:
  - id: "ev-001"
    claim: "TanStack Query is released under the MIT License in TanStack/query on GitHub."
    source_url: "https://github.com/TanStack/query/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official TanStack Query v5 docs cover caching, request deduplication, queryOptions, mutations, SSR hydration, and TypeScript support."
    source_url: "https://tanstack.com/query/latest/docs/framework/react/overview"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "TanStack Query documents TypeScript and RPC client integration patterns such as tRPC."
    source_url: "https://tanstack.com/query/latest/docs/framework/react/typescript"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official changelog or releases page for TanStack Query lists versioned releases and changes."
    source_url: "https://github.com/TanStack/query/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40tanstack%2Freact-query
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40tanstack%2Freact-query
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - "Optimal staleTime and gcTime defaults depend on each endpoint's volatility and freshness requirements."
spec:
  package_ecosystem: "npm"
  package_name: "@tanstack/react-query"
  install_command: "npm install @tanstack/react-query"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "React >= 18 and modern browsers or Node.js >= 18 for SSR prefetching"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# TanStack Query

## Overview
TanStack Query (formerly React Query) is a transport-agnostic asynchronous state library built for caching, synchronizing, and updating server state in frontend applications. It wraps any Promise-returning fetcher (`fetch`, Axios, tRPC, GraphQL clients) with request deduplication, stale-while-revalidate caching, retries, window-focus refetching, infinite pagination, and mutation invalidation.

## When to use
- Interactive SaaS dashboards, data tables, and multi-view React apps consuming REST, tRPC, or GraphQL APIs.
- Applications needing optimistic UI updates with rollback on network failure, infinite scrolling, or offline mutation persistence.
- SSR and streaming React apps that prefetch queries on the server and hydrate the cache cleanly on the client.

## When to avoid
- Local synchronous UI state (sidebar open/closed, active tab, form draft buffers); pair with `useState` or Zustand instead.
- Static sites or pure server-rendered pages that do not perform client-side data fetching or live revalidation.

## Installation and setup
Install the React adapter and optional development tools:

```bash
npm install @tanstack/react-query
npm install --save-dev @tanstack/react-query-devtools
```

Wrap your root application with a `QueryClientProvider`:

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: 1,
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

## Configuration and usage
Use `queryOptions` for type-safe shared query definitions across hooks, prefetching, and cache invalidation:

```tsx
import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface Project {
  id: string;
  name: string;
}

export const projectQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["projects", id] as const,
    queryFn: async ({ signal }): Promise<Project> => {
      const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, { signal });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      return res.json();
    },
  });

export function ProjectHeader({ id }: { id: string }) {
  const queryClient = useQueryClient();
  const { data, isPending, error } = useQuery(projectQueryOptions(id));

  const rename = useMutation({
    mutationFn: async (name: string) => {
      const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) throw new Error("Rename failed");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects", id] });
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <button onClick={() => rename.mutate(`${data.name} (v2)`)}>{data.name}</button>;
}
```

## Limitations and trade-offs
- **Document cache, not normalized graph cache:** Updates to an entity fetched under multiple query keys require explicit `invalidateQueries` or `setQueryData` coordination.
- **Default staleness behavior:** With default `staleTime: 0`, queries refetch aggressively on mount and window focus unless tuned per app or endpoint.
- **Fetch error handling:** Native `fetch()` does not reject on HTTP 4xx/5xx responses; query functions must check `res.ok` and throw so TanStack Query transitions to the error state.

## Security and trust
- **SSR tenant isolation:** Never share a module-level singleton `QueryClient` across server requests; instantiate a new `QueryClient` per request to prevent cross-user cache leakage.
- **Session cleanup:** Call `queryClient.clear()` on user sign-out or tenant switching so sensitive responses are purged from in-memory and persisted caches.
- Track advisories at `https://github.com/TanStack/query/security/advisories`.

## Version notes
- Latest verified stable release is `5.62.2` (observed 2026-12-01).
- v5 requires single-object arguments (`useQuery({ queryKey, queryFn })`), renamed `cacheTime` to `gcTime`, removed `onSuccess`/`onError` callbacks from `useQuery`, and introduced `useSuspenseQuery`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | TanStack/query LICENSE | 2026-12-01 |
| `ev-002` | v5 caching, mutations, SSR hydration, TS | TanStack Query React overview | 2026-12-01 |
| `ev-003` | TypeScript and typed RPC integration | TanStack Query TypeScript docs | 2026-12-01 |
| `ev-004` | Releases and changelog | GitHub releases | 2026-12-11 |

**Unknowns:** Optimal `staleTime` and `gcTime` defaults depend on each endpoint's volatility and freshness requirements.
