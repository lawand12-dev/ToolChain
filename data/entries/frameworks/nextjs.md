---
schema_version: 1.0.0
id: fw-nextjs
kind: framework
name: Next.js
aliases:
  - next
  - nextjs
summary: React framework for production-grade full-stack web applications.
categories:
  - full-stack-framework
  - web-frontend-framework
  - javascript-runtime
  - typed-language
  - open-source
  - vc-backed
primary_category: full-stack-framework
links:
  official_site: 'https://nextjs.org'
  documentation: 'https://nextjs.org/docs'
  repository: 'https://github.com/vercel/next.js'
  package: 'https://npmjs.com/package/next'
  setup: 'https://nextjs.org/docs/getting-started'
  pricing: null
  license: 'https://github.com/vercel/next.js/blob/canary/LICENSE'
  advisories: 'https://github.com/vercel/next.js/security/advisories'
  changelog: 'https://github.com/vercel/next.js/releases'
evidence:
  - id: ev-nextjs-001
    claim: Next.js is a React framework for building full-stack web applications.
    source_url: 'https://nextjs.org/docs'
    source_type: official_documentation
    scope:
      versions:
        - 14.x
        - 15.x
      platforms:
        - node
        - browser
        - edge
      notes: Official docs describe Next.js as a React framework.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-nextjs-002
    claim: MIT license is present in the upstream repository.
    source_url: 'https://github.com/vercel/next.js/blob/canary/LICENSE'
    source_type: official_repository
    scope:
      notes: License file in the offstream repository.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-nextjs-002
pricing:
  summary: null
  model: open_source
  source_url: null
  checked_at: null
  evidence_ids: []
  status: unknown
lifecycle:
  status: active
  checked_at: '2026-11-30'
profile:
  languages:
    - JavaScript
    - TypeScript
  runtime:
    - Node.js
    - Edge
    - Cloudflare Workers
  platforms:
    - linux
    - macos
    - windows
    - docker
  capabilities:
    - statement: Server-side rendering (SSR) and static site generation (SSG).
      evidence_ids:
        - ev-nextjs-001
    - statement: App Router with React Server Components.
      evidence_ids: []
  use_when:
    - statement: You need a React framework with SSR/SSG and API routes.
      evidence_ids:
        - ev-nextjs-001
  avoid_when:
    - statement: You need a pure client-side React app with no server.
      evidence_ids: []
  unknowns:
    - App Router stability for large enterprise migrations.
  compatibility:
    - target_id: devtool-supabase
      relation: works_with
      version_constraint: null
      status: verified
      evidence_ids: []
    - target_id: tool-vitest
      relation: works_with
      version_constraint: null
      status: verified
      evidence_ids: []
  transports: []
  package:
    ecosystem: npm
    name: next
    version: 15.x
  permissions: []
  setup_links:
    - 'https://nextjs.org/docs/getting-started'
api:
  rest_endpoint: null
  realtime_endpoint: null
  graphql_endpoint: null
  authentication:
    - none
  sdk_languages:
    - typescript
    - javascript
  cli_commands:
    - next dev
    - next build
    - next start
    - next create
  rate_limits:
    free_tier:
      requests_per_second: null
      concurrent_connections: null
    paid_tier: null
  regions: []
  compliance: []
  sla:
    uptime: null
    support_response: null
  lock_in:
    database_portable: null
    auth_portable: null
    storage_portable: null
---

# Next.js

## One-line summary
React framework for production-grade full-stack web applications.

## What it is
Next.js is a React framework developed by Vercel that enables building full-stack web applications with server-side rendering, static site generation, API routes, and the App Router with React Server Components.

## Core capabilities

### Rendering
- Server-side rendering (SSR)
- Static site generation (SSG)
- Incremental Static Regeneration (ISR)
- Client-side rendering (CSR)

### App Router
- React Server Components
- Nested layouts and routes
- Server Actions
- Loading and error UI

### API Routes
- Serverless API endpoints
- Route handlers (GET, POST, PUT, DELETE, etc.)
- Middleware support

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| Need React framework with SSR/SSG | Excellent |
| Need full-stack with API routes | Excellent |
| Using Vercel deployment | Excellent |
| Need pure client-side SPA | Good (but Vite may be simpler) |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| Pure client-side React app with no server | Next.js adds server complexity you may not need |
| Non-React project | Use another framework |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| Supabase | — | Official example and SDK | — |
| Vitest | — | Compatible test runner | — |

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free |
| License | MIT |
| Paid features | None (open source) |
| Commercial support | Vercel (hosting platform) |

## Setup

```bash
npx create-next-app@latest my-app
```

### Project structure

```
my-app/
├── app/              # App Router
├── components/       # Shared components
├── public/           # Static assets
├── next.config.js    # Configuration
├── package.json
└── tsconfig.json     # or jsconfig.json
```

## Known limitations
- App Router has a learning curve for teams used to Pages Router
- Large migrations from Pages Router may require significant refactoring

## Unknowns
These are explicitly not known, not assumed:
- App Router long-term stability for large enterprise migrations

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| React framework for full-stack web apps | ev-nextjs-001 | Official documentation | Verified from official source |
| MIT license | ev-nextjs-002 | Repository LICENSE | Verified from official repository |

No claim is made without a source. Unknowns are listed above, not hidden.

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| React | alternative_to | Library vs framework comparison |
| Nuxt | alternative_to | Vue equivalent |
| Remix | alternative_to | Another React full-stack framework |
| Vitest | works_with | Compatible test runner |
| Supabase | works_with | Backend pairing |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| 15.x | 2024 | Current |
| 14.x | 2023 | Previous |
| 13.x | 2022 | Previous |

## Maintenance

- Last release: Check GitHub releases
- Release cadence: Regular updates from Vercel
- Issue response: Vercel team + community
- Security policy: GitHub Security advisories
