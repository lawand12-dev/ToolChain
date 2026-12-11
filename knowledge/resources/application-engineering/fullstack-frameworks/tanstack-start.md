---
schema_version: 2.0.0
id: tech:tanstack-start
record_revision: 1
kind: framework
name: TanStack Start
aliases:
- '@tanstack/react-start'
summary: Full-stack React framework built on TanStack Router and Vite, with type-safe routing, server functions, streaming SSR, and file-based routes.
primary_category: application-engineering
subcategory: fullstack-frameworks
tags:
- open-source
- react
- typescript
- ssr
- fullstack
- routing
- vite
maintainer:
  name: TanStack
  type: company
  url: https://tanstack.com
external_ids:
  npm_package: '@tanstack/react-start'
  purl: pkg:npm/%40tanstack/react-start
  github_repo: TanStack/router
  context7_id: /tanstack/router
links:
  official_site: https://tanstack.com/start/latest
  documentation: https://tanstack.com/start/latest/docs/framework/react/overview
  repository: https://github.com/TanStack/router/tree/main/packages/react-start
  changelog: https://github.com/TanStack/router/releases
  security_advisories: https://github.com/TanStack/router/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source framework; hosting and cloud services are separate.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- browser
- cloud
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by TanStack in the router monorepo; @tanstack/react-start 1.170.1 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.170.1
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build a React app that needs type-safe file routing, data loaders, and server functions without adopting Next.js conventions.
    evidence_ids:
    - ev-002
  - statement: You already use TanStack Router/Query and want the router's type safety extended to server code.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need the mature Next.js ecosystem, third-party React Server Component libraries, or App Router conventions.
    evidence_ids:
    - ev-002
  - statement: You only need client-side routing; TanStack Router alone (without Start) is smaller.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Strong type safety from route definitions to server-function calls, traded against a younger full-stack ecosystem than Next.js.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:react
  relation: requires
  source_version_range: '>=1.170'
  target_version_range: null
  conditions: TanStack Start applications are React applications using the @tanstack/react-start and @tanstack/react-router packages.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:tanstack-router
  relation: works_with
  source_version_range: '>=1.170'
  target_version_range: '>=1.169'
  conditions: Start is built on TanStack Router; route definitions and loaders come from @tanstack/react-router.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:nextjs
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Next.js is the mainstream React full-stack alternative with a larger ecosystem and hosting ecosystem.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - browser_process
  - outbound_network
  - workspace_read_write
  trust_notes: Server functions execute on the server and must validate their inputs; pin @tanstack/react-start and @tanstack/react-router together and audit npm dependencies.
evidence:
- id: ev-001
  claim: TanStack Start @tanstack/react-start 1.170.1 is released from the TanStack/router monorepo under the MIT License.
  source_url: https://github.com/TanStack/router/releases
  source_tier: tier1_official_primary
  version_scope: 1.170.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: TanStack Start builds full-stack React applications on TanStack Router with server functions, SSR, and Vite-based tooling.
  source_url: https://tanstack.com/router
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the TanStack/router repository is the MIT License text.
  source_url: https://github.com/TanStack/router/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 1.170.1
  observed_at: '2026-12-11'
unknowns:
- The exact release date of the @tanstack/react-start 1.170.1 tag should be confirmed in the monorepo release train before treating it as a dated milestone.
spec:
  domain: fullstack_web_framework
  primary_languages:
  - TypeScript
  - JavaScript
  rendering_or_execution_model: File-based TanStack Router routes with server functions, SSR streaming, and Vite builds
  install_command: npm install @tanstack/react-start@1.170.1 @tanstack/react-router@1.171.0
  routing_model: file_based_routes_with_server_functions
  deployment_targets:
  - node
  - static_cdn
  - cloudflare
  - vercel
  - netlify
  built_in_capabilities:
  - type_safe_file_routing
  - server_functions
  - ssr_streaming
  - route_loaders
  - seo_meta
  - vite_integration
  starter_cli: null
---


# TanStack Start

## Overview
TanStack Start is the MIT-licensed full-stack framework from the makers of TanStack Router. It combines file-based, type-safe routing with server functions, route loaders, streaming server-side rendering, and Vite builds, so React applications can share typed code between browser and server without Next.js conventions.

## When to use
- React applications that want end-to-end type-safe routing and data loading with server functions.
- Existing TanStack Router/Query codebases extending client routing into SSR and server execution.
- Products where Vite-based builds and explicit route trees are preferred over App Router conventions.

## When to avoid
- Apps depending on Next.js-specific ecosystem features, React Server Component libraries, or Vercel-oriented tooling.
- Pure client-side SPAs that do not need a server runtime at all.

## Installation and setup
Install the pinned Start and Router packages from the same release train:

```bash
npm install @tanstack/react-start@1.170.1 @tanstack/react-router@1.171.0
npm install -D vite @vitejs/plugin-react
```

## Configuration and usage
Wire the TanStack Start Vite plugin in `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';

export default defineConfig({
  plugins: [tanstackStart(), react()],
});
```
Define a file route with a loader; the loader data is serialized from server to client:
```tsx
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/items')({
  loader: async () => {
    const res = await fetch('/api/items');
    if (!res.ok) throw new Error('failed to load items');
    return res.json();
  },
  component: ItemsPage,
});

function ItemsPage() {
  const items = Route.useLoaderData();
  return <ul>{items.map((item: { id: string; name: string }) => <li key={item.id}>{item.name}</li>)}</ul>;
}
```

## Limitations and trade-offs
- Start ships from the TanStack/router monorepo with fast-moving 1.x releases; pin Start, Router, and devtools together.
- Server functions are convenient RPC, but every input still needs server-side validation and auth checks.
- Hosting adapters and edge behavior vary by target; verify streaming and environment handling on your platform.

## Security and trust
- Treat every server function as a public API endpoint: authenticate and validate before touching data.
- Keep secrets in server environment variables; never import server modules into client bundles.

## Version notes
- `@tanstack/react-start@1.170.1` is the latest verified Start package release in the TanStack/router release train as of 2026-12-11.
- `@tanstack/react-router@1.171.0` is the matching verified Router release in the same train; keep them aligned.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TanStack Start @tanstack/react-start 1.170.1 is released from the TanStack/router monorepo under the MIT License. | https://github.com/TanStack/router/releases | 2026-12-11 |
| `ev-002` | TanStack Start builds full-stack React applications on TanStack Router with server functions, SSR, and Vite-based tooling. | https://tanstack.com/router | 2026-12-11 |
| `ev-003` | The LICENSE file in the TanStack/router repository is the MIT License text. | https://github.com/TanStack/router/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** The exact release date of the @tanstack/react-start 1.170.1 tag should be confirmed in the monorepo release train before treating it as a dated milestone.
