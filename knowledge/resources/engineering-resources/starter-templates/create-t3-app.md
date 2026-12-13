---
schema_version: 2.0.0
id: resource:create-t3-app
record_revision: 1
kind: engineering_resource
name: Create T3 App
aliases:
  - T3 Stack
  - create-t3-app
summary: Modular MIT-licensed full-stack TypeScript starter scaffolding Next.js, tRPC, Tailwind CSS, Drizzle/Prisma, and authentication with strict end-to-end type safety.
primary_category: engineering-resources
subcategory: starter-templates
tags:
  - open-source
  - starter-template
  - typescript
  - fullstack
  - typed
  - react
  - rpc
maintainer:
  name: T3 Open Source
  type: community
  url: https://create.t3.gg
external_ids:
  context7_id: /t3-oss/create-t3-app
  github_repo: t3-oss/create-t3-app
  npm_package: create-t3-app
  purl: pkg:npm/create-t3-app
links:
  official_site: https://create.t3.gg
  documentation: https://create.t3.gg/en/introduction
  repository: https://github.com/t3-oss/create-t3-app
  changelog: https://github.com/t3-oss/create-t3-app/releases
  pricing: null
  security_advisories: https://github.com/t3-oss/create-t3-app/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: 100% free and open-source MIT CLI scaffolding template.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Reference modular TypeScript full-stack starter template (v7.40.0) advocating strict type safety and opt-in pieces.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 7.40.0
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2023-01-02"}]
  lts: null
fit:
  use_when:
    - statement: You want a clean, modular Next.js + TypeScript starter with pre-wired tRPC, Drizzle or Prisma, Tailwind CSS, and validated environment variables.
      evidence_ids:
        - ev-001
    - statement: You want a proven reference architecture for end-to-end TypeScript validation without bloated commercial SaaS boilerplate.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You are building a public multi-language REST/OpenAPI backend or non-Next.js SPA where Vite + Hono or FastAPI is a better fit.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Scaffolding locks in Next.js App Router conventions and tRPC patterns that require manual migration if you later adopt a separate Go or Python backend.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:nextjs
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Next.js is the core full-stack framework scaffolded by Create T3 App.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:trpc
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Optional end-to-end typed RPC layer scaffolded by default.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:drizzle-orm
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: First-class ORM choice during interactive CLI scaffolding.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - filesystem_write
  trust_notes: Includes @t3-oss/env-nextjs Zod validation so missing or leaked server env vars fail loudly at build/boot time.
evidence:
  - id: ev-001
    claim: create-t3-app 7.40.0 is an MIT-licensed modular CLI scaffolding Next.js, TypeScript, tRPC, Tailwind CSS, and Drizzle/Prisma.
    source_url: https://create.t3.gg/en/introduction
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official changelog or releases page for Create T3 App lists versioned releases and changes.
    source_url: https://github.com/t3-oss/create-t3-app/releases
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official site for Create T3 App describes the product, its features, and intended use.
    source_url: https://create.t3.gg
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for Create T3 App contains source code, README, and project documentation.
    source_url: https://github.com/t3-oss/create-t3-app
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/create-t3-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/create-t3-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chalk for resource:create-t3-app: npm registry dependencies of create-t3-app@7.40.0: chalk 5.2.0 (source: https://registry.npmjs.org/create-t3-app).'
    source_url: https://registry.npmjs.org/create-t3-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:commander for resource:create-t3-app: npm registry dependencies of create-t3-app@7.40.0: commander ^10.0.1 (source: https://registry.npmjs.org/create-t3-app).'
    source_url: https://registry.npmjs.org/create-t3-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:execa for resource:create-t3-app: npm registry dependencies of create-t3-app@7.40.0: execa ^7.2.0 (source: https://registry.npmjs.org/create-t3-app).'
    source_url: https://registry.npmjs.org/create-t3-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for resource:create-t3-app: npm registry dependencies of create-t3-app@7.40.0: fs-extra ^11.2.0 (source: https://registry.npmjs.org/create-t3-app).'
    source_url: https://registry.npmjs.org/create-t3-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:ora for resource:create-t3-app: npm registry dependencies of create-t3-app@7.40.0: ora 6.3.1 (source: https://registry.npmjs.org/create-t3-app).'
    source_url: https://registry.npmjs.org/create-t3-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact default auth provider and Next.js minor version pinned in generated templates update incrementally with each 7.x release.
spec:
  resource_subtype: starter_template
  format: CLI scaffolding generator (npm)
  intended_audience: fullstack TypeScript engineers, product startups
  standard_body: T3 Open Source community
---

# Create T3 App

## Overview
Create T3 App (`create-t3-app`) is an MIT-licensed interactive CLI that scaffolds a modular, type-safe full-stack TypeScript application around Next.js. Rather than forcing every feature into a heavy template, it lets engineers opt into tRPC, Tailwind CSS, Drizzle ORM or Prisma, and auth while enforcing Zod-validated environment variables from day one.

## When to use
- Starting a new full-stack TypeScript web product where Next.js + Drizzle/Prisma + tRPC matches the team's stack.
- Reviewing idiomatic wiring for `@t3-oss/env-nextjs`, tRPC Server Components hydration, and strict `tsconfig.json` settings.

## When to avoid
- Non-Next.js architectures (Vite SPAs, Astro content sites, or polyglot Python/Go microservice backends).

## Installation and setup
```bash
npm create t3-app@latest
```

## Configuration and usage
Select only the layers your project needs in the CLI prompt (for example: TypeScript, Tailwind CSS, Drizzle, PostgreSQL, App Router). Validate environment secrets inside `src/env.js` before deployment.

## Limitations and trade-offs
- Generated code belongs to your repo immediately, meaning future template improvements are not automatically upgraded.
- tRPC couples API schemas tightly to TypeScript clients; external third-party API consumers require adding REST/OpenAPI handlers.

## Security and trust
- Never skip `SKIP_ENV_VALIDATION` in production builds; Zod env validation catches missing auth secrets or accidentally exposed `NEXT_PUBLIC_` server keys early.

## Version notes
- `create-t3-app 7.40.0` (verified 2026-12-01 via npm).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT modular full-stack Next.js starter (`7.40.0`) | create.t3.gg / npm | 2026-12-01 |
| `ev-002` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Exact default auth provider and Next.js minor version pinned in generated templates update incrementally with each 7.x release.
