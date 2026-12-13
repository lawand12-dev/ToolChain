---
schema_version: "2.0.0"
id: "tech:adonisjs"
record_revision: 1
kind: "framework"
name: "AdonisJS"
aliases: ["AdonisJS v6"]
summary: "TypeScript-first Node.js web framework providing routing, controllers, middleware, ORM integration, validation, and auth primitives."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "javascript", "nodejs", "http-framework", "fullstack", "routing"]
maintainer: {name: "AdonisJS Contributors", type: "community", url: "https://adonisjs.com"}
external_ids: {npm_package: "@adonisjs/core", purl: "pkg:npm/%40adonisjs/core", github_repo: "adonisjs/core"}
links:
  official_site: "https://adonisjs.com"
  documentation: "https://adonisjs.com/docs"
  repository: "https://github.com/adonisjs/core"
  changelog: "https://github.com/adonisjs/core/releases"
  security_advisories: "https://github.com/adonisjs/core/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Node.js framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "AdonisJS v6 is the TypeScript-first major line documented at adonisjs.com."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.7.2"
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2026-02-25"}]
fit:
  use_when:
    - {statement: "You are building a TypeScript Node.js backend and want routing, controllers, validation, ORM integration, and auth in one conventional framework.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a Laravel/Rails-like structured backend over assembling routing and middleware manually.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an edge-isolate or minimal-function runtime and do not want a full Node.js application server framework.", evidence_ids: ["ev-002"]}
    - {statement: "You are building only a frontend with a separate backend framework and do not need AdonisJS server features.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "AdonisJS conventions speed structured TypeScript backends, but its framework-specific services and IoC container add learning overhead versus bare Node.js.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", conditions: "AdonisJS v6 applications run on Node.js with TypeScript compiled or executed by the framework tooling.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", conditions: "AdonisJS v6 is implemented and consumed primarily with TypeScript types.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "AdonisJS Lucid ORM integrates with PostgreSQL through its database drivers.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "AdonisJS supports SQLite for local development through Lucid/driver configuration.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:he
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Set APP_KEY from the environment, enable CSRF/auth guards deliberately, and keep @adonisjs packages patched."
evidence:
  - id: "ev-001"
    claim: "AdonisJS core is distributed under the MIT License in the adonisjs/core repository."
    source_url: "https://github.com/adonisjs/core"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official AdonisJS site and documentation present AdonisJS as a TypeScript-first Node.js web framework."
    source_url: "https://adonisjs.com/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "npm registry confirms @adonisjs/core latest stable version 7.7.2 (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/@adonisjs%2fcore
    source_tier: tier2_registry_advisory
    version_scope: "7.7.2"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40adonisjs%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:he for tech:adonisjs: npm registry dependencies of @adonisjs/core@7.7.2: he ^2.0.0 (source: https://registry.npmjs.org/%40adonisjs%2Fcore).'
    source_url: https://registry.npmjs.org/%40adonisjs%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:string-width for tech:adonisjs: npm registry dependencies of @adonisjs/core@7.7.2: string-width ^9.0.0 (source: https://registry.npmjs.org/%40adonisjs%2Fcore).'
    source_url: https://registry.npmjs.org/%40adonisjs%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["Exact latest stable patch version was not verified in this revision; check the official AdonisJS releases."]
spec:
  domain: "http_web_backend"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Node.js HTTP server with DI container, routing, and middleware"
  install_command: "npm create adonis-app@latest my-app"
  routing_model: "file_and_code_based_router"
  deployment_targets: ["node_server", "docker", "cloud"]
  built_in_capabilities: ["routing", "controllers", "validation", "lucid_orm", "auth", "mail", "queue_stub"]
  starter_cli: "npm create adonis-app@latest"
---

# AdonisJS

## Overview
AdonisJS is a TypeScript-first web framework for Node.js. Version 6 provides routing, controllers, middleware, a service container, validation, the Lucid ORM, authentication primitives, and Vite integration in a conventional application layout.

## When to use
- Structured TypeScript backends (APIs, admin-backed products) using Node.js long-term.
- Teams that like Rails/Laravel conventions but want TypeScript end to end.

## When to avoid
- Edge-only or serverless functions that need a leaner runtime than a Node.js framework.
- Pure frontend apps that only need a UI framework.

## Installation and setup
Scaffold a new AdonisJS app with npm:

```bash
npm create adonis-app@latest my-app
cd my-app
npm run dev
```

## Configuration and usage
Register a route in `start/routes.ts`:

```typescript
import router from '@adonisjs/core/services/router'

router.get('/health', async () => {
  return { ok: true }
})
```

## Limitations and trade-offs
- Framework-specific DI and service conventions take time to learn and differ from plain Express/Fastify styles.
- Some capabilities are separate official packages that must be installed and configured explicitly.

## Security and trust
- Generate a strong `APP_KEY` per environment and never commit `.env` files.
- Enable authentication guards, CSRF where applicable, and validate input with the framework validator.

## Version notes
- AdonisJS v6 is the current documented major; review its upgrade guide when migrating from v5.
- Pin `@adonisjs/*` packages together and review their changelogs on framework upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/adonisjs/core | 2026-12-11 |
| `ev-002` | Official AdonisJS site/docs | https://adonisjs.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official AdonisJS releases.
