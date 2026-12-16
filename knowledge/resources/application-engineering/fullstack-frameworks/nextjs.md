---
schema_version: 2.0.0
id: tech:nextjs
record_revision: 8
kind: framework
name: Next.js
aliases:
  - Next
summary: React full-stack web framework providing file-based routing, React Server Components, server rendering, static generation, and API route handlers.
primary_category: application-engineering
subcategory: fullstack-frameworks
tags:
  - open-source
  - react
  - typescript
  - ssr
  - rsc
  - fullstack
maintainer:
  name: Vercel
  type: company
  url: https://vercel.com
external_ids:
  npm_package: next
  purl: pkg:npm/next
  github_repo: vercel/next.js
  wikidata_qid: Q56062435
  context7_id: /vercel/next.js
links:
  official_site: https://nextjs.org
  documentation: https://nextjs.org/docs
  repository: https://github.com/vercel/next.js
  changelog: https://github.com/vercel/next.js/releases
  security_advisories: https://github.com/vercel/next.js/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed framework; self-hostable via Node.js or Docker, or deployed on managed cloud hosts.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
  - edge
languages:
  - TypeScript
  - JavaScript
software_status:
  state: active
  replaced_by: null
  note: App Router is the primary architecture; Pages Router remains supported.
verification:
  status: verified
  last_verified_at: '2026-12-16'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 16.5.1
  recommended_version: '16.x'
  minimum_supported: '15.x'
  lts: '16.x'
  tracked_majors:
    - major: '16'
      status: current
      released_at: '2025-10-21'
      eol_at: null
      docs_url: https://nextjs.org/docs
      snapshot_path: null
      migration_url: https://nextjs.org/docs/app/guides/upgrading/version-16
    - major: '15'
      status: maintenance
      released_at: '2024-10-21'
      eol_at: '2027-01-31'
      docs_url: https://nextjs.org/docs
      snapshot_path: knowledge/versions/tech-nextjs/15.md
      migration_url: https://nextjs.org/docs/app/guides/upgrading/version-16
    - major: '14'
      status: eol
      released_at: '2023-10-26'
      eol_at: '2025-10-26'
      docs_url: https://nextjs.org/docs/14
      snapshot_path: knowledge/versions/tech-nextjs/14.md
      migration_url: https://nextjs.org/docs/app/guides/upgrading/version-15
fit:
  use_when:
    - statement: You are building a React web application requiring SSR, SEO-indexed dynamic pages, nested layouts, and colocated server endpoints.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You are building a purely client-side SPA or static docs site where Vite or Astro avoids server-component runtime overhead.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: React Server Components and caching semantics add mental model complexity compared to SPA-only bundlers.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:drizzle-orm
    relation: works_with
    source_version_range: '>=14'
    target_version_range: '>=0.30'
    conditions: Works inside Server Components, Route Handlers, and Server Actions.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:vitest
    relation: works_with
    source_version_range: '>=14'
    target_version_range: '>=2'
    conditions: Supported for unit and component testing; async Server Components require E2E tests.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:react
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Next.js applications are built with React components and React Server Components.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:postcss
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 6.2
  permissions_required:
    - node_runtime
  trust_notes: Authenticate and validate every Server Action input; monitor GitHub Security Advisories for middleware/SSR patches.
evidence:
  - id: ev-001
    claim: Next.js repository is MIT licensed.
    source_url: https://github.com/vercel/next.js/blob/canary/license.md
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Official docs document App Router, React Server Components, SSR, and Route Handlers.
    source_url: https://nextjs.org/docs
    source_tier: tier1_official_primary
    version_scope: 15.x
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Next.js 16 upgrade guide specifies codemod upgrade steps and removal of synchronous request API fallbacks from v15.
    source_url: https://nextjs.org/docs/app/guides/upgrading/version-16
    source_tier: tier1_official_primary
    version_scope: 16.x
    observed_at: '2026-12-01'
  - id: ev-004
    claim: Official Next.js installation guide documents creating an app with create-next-app and starting the development server.
    source_url: https://nextjs.org/docs/app/getting-started/installation
    source_tier: tier1_official_primary
    version_scope: 16.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: "next@16.5.1 (official vercel/next.js packages/next/package.json at tag v16.5.1) depends on postcss 8.5.23."
    source_url: https://github.com/vercel/next.js/blob/v16.5.1/packages/next/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Self-hosted multi-region ISR cache consistency behavior varies across third-party cache adapters and was not benchmarked here.
spec:
  domain: fullstack_web
  primary_languages:
    - TypeScript
    - JavaScript
  rendering_or_execution_model: SSR + SSG + ISR + React Server Components
  install_command: npx create-next-app@latest
  routing_model: filesystem_app_router_and_pages_router
  deployment_targets:
    - node_standalone
    - docker
    - vercel
    - cloudflare_opennext
  built_in_capabilities:
    - image_optimization
    - font_optimization
    - api_route_handlers
    - middleware
---

# Next.js

## Overview
Next.js is a React full-stack web framework coupling filesystem routing, React Server Components, server-side rendering, static generation, and backend Route Handlers into one build and runtime toolchain.

## When to use
- Content-heavy, SEO-sensitive, or authenticated React web applications needing server rendering and streaming HTML.
- Teams wanting one TypeScript codebase for UI, server data fetching, and HTTP API handlers.

## When to avoid
- Purely static or local client-side dashboards where Vite avoids SSR complexity.
- Documentation-focused static sites where Astro Starlight ships zero client JavaScript by default.

## Installation and setup
```bash
npx create-next-app@15 my-app --ts --app
```

## Configuration and usage
```typescript
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <main>{slug}</main>;
}
```

## Limitations and trade-offs
- Multi-instance self-hosted ISR requires configuring a shared cache handler such as Redis.
- Server/Client boundary serialization rules create friction for teams new to React Server Components.

## Security and trust
- Treat Server Actions as public HTTP POST endpoints and validate every payload with Zod.
- Track advisories at `https://github.com/vercel/next.js/security/advisories`.

## Version notes
- **v15 breaking change:** `params`, `searchParams`, `cookies()`, and `headers()` became asynchronous, and GET Route Handlers stopped caching by default.
- For pinned **v14** projects, inspect snapshot `knowledge/versions/tech-nextjs/14.md`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | Next.js GitHub license | 2026-12-01 |
| `ev-002` | App Router, RSC, SSR | Next.js official docs | 2026-12-01 |
| `ev-003` | v15 async request APIs | Next.js v15 upgrade guide | 2026-12-01 |
| `ev-004` | App installation with create-next-app | Next.js installation docs | 2026-12-11 |

**Unknowns:** Next.js 16 stabilization timelines were not verified in this revision.
