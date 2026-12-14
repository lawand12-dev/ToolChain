---
schema_version: "2.0.0"
id: "tech:foal"
record_revision: 1
kind: "framework"
name: "FoalTS"
aliases: ["Foal"]
summary: "TypeScript Node.js web framework for building REST APIs and web applications with controllers, hooks, validation, and authentication building blocks."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "javascript", "nodejs", "http-framework", "api-first", "typed"]
maintainer: {name: "FoalTS contributors", type: "community", url: "https://foalts.org"}
external_ids: {npm_package: "@foal/core", purl: "pkg:npm/%40foal/core", github_repo: "foalts/foal"}
links: {official_site: "https://foalts.org", documentation: "https://foalts.org/docs", repository: "https://github.com/foalts/foal", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-11-01'
    - major: '1'
      status: eol
      released_at: '2019-07-11'
      snapshot_path: "knowledge/versions/tech-foal/1.md"
      migration_url: "https://registry.npmjs.org/%40foal%2Fcore"
    - major: '2'
      status: eol
      released_at: '2020-11-27'
      snapshot_path: "knowledge/versions/tech-foal/2.md"
      migration_url: "https://registry.npmjs.org/%40foal%2Fcore"
    - major: '3'
      status: eol
      released_at: '2022-10-28'
      snapshot_path: "knowledge/versions/tech-foal/3.md"
      migration_url: "https://registry.npmjs.org/%40foal%2Fcore"
    - major: '4'
      status: unknown
      released_at: '2023-09-06'
    - major: '5'
      status: current
      released_at: '2025-05-27'
fit:
  use_when:
    - {statement: "You are building a TypeScript REST API on Node.js and want controllers, hooks, and schema validation in one framework.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer explicit controller and hook composition over convention-heavy module architecture.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Angular-style dependency injection and metaprogramming conventions such as NestJS provides.", evidence_ids: ["ev-002"]}
    - {statement: "Your target runtime is Bun or edge isolates rather than Node.js servers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Foal keeps APIs explicit and testable, but its ecosystem and community are smaller than Express or NestJS.", evidence_ids: ["ev-002"]}
    - {statement: "You assemble persistence, queues, and deployment around Foal's HTTP and auth building blocks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nestjs", relation: "alternative_to", status: "conditional", conditions: "NestJS uses Angular-inspired modules and DI; Foal uses controllers and hooks without that architecture.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "alternative_to", status: "conditional", conditions: "Express is minimal middleware routing; Foal adds TypeScript controllers, hooks, and validation conventions.", evidence_ids: ["ev-002"]}
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cookie-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:morgan
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Validate request bodies with Foal schemas, protect routes with auth hooks, and keep Node.js and @foal/core patched."
evidence:
  - {id: "ev-001", claim: "FoalTS is distributed under the MIT License in the foalts/foal repository on GitHub.", source_url: "https://github.com/foalts/foal/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official FoalTS documentation describes controllers, hooks, REST APIs, validation, and authentication.", source_url: "https://foalts.org/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @foal/core latest stable version 5.3.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@foal%2fcore","source_tier":"tier2_registry_advisory","version_scope":"5.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:foal: npm registry dependencies of @foal/core@5.3.0: ajv ~8.20.0 (source: https://registry.npmjs.org/%40foal%2Fcore).'
    source_url: https://registry.npmjs.org/%40foal%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:foal: npm registry dependencies of @foal/core@5.3.0: ajv-formats ~2.1.1 (source: https://registry.npmjs.org/%40foal%2Fcore).'
    source_url: https://registry.npmjs.org/%40foal%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cookie-parser for tech:foal: npm registry dependencies of @foal/core@5.3.0: cookie-parser ~1.4.7 (source: https://registry.npmjs.org/%40foal%2Fcore).'
    source_url: https://registry.npmjs.org/%40foal%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:morgan for tech:foal: npm registry dependencies of @foal/core@5.3.0: morgan ~1.11.0 (source: https://registry.npmjs.org/%40foal%2Fcore).'
    source_url: https://registry.npmjs.org/%40foal%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:foal: versions.tracked_majors (source: https://github.com/foalts/foal/releases).'
    source_url: https://github.com/foalts/foal/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40foal%2Fcore). npm time: major 0 last published 2019-05-31; major 2 first published 2020-11-11; zero publishes since || npm time: major 1 last…'
    source_url: https://registry.npmjs.org/%40foal%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official FoalTS releases."
  - "Supported Node.js version windows were not pinned in this revision."
spec:
  domain: "http_api"
  primary_languages: ["TypeScript"]
  rendering_or_execution_model: "Node.js HTTP server with controller and hook pipeline"
  install_command: "npm install @foal/core"
  routing_model: "controller_route_registration"
  deployment_targets: ["node", "docker"]
  built_in_capabilities: ["schema_validation", "authentication_hooks", "controllers", "openapi_generation"]
  starter_cli: "npx @foal/cli createapp my-app"
---

# FoalTS

## Overview
FoalTS is a TypeScript web framework for Node.js. It organises APIs around controllers handling routes and hooks running before or after handlers, with schema-based validation and building blocks for authentication, permissions, and file handling.

## When to use
- TypeScript REST APIs that want explicit controllers and hooks without NestJS module conventions.
- Services needing validation, auth hooks, and testable request handlers in a small framework.

## When to avoid
- Teams committed to Angular-style dependency injection and module architecture.
- Bun-first or edge-isolate deployments where Node.js server APIs do not apply.

## Installation and setup
```bash
npm install @foal/core
npx @foal/cli createapp my-app
```

## Configuration and usage
Define a controller with a typed route:

```typescript
import { Context, Get, HttpResponseOK } from "@foal/core";

export class HealthController {
  @Get("/health")
  health(ctx: Context) {
    return new HttpResponseOK({ ok: true });
  }
}
```

Wire controllers into the application service defined by the Foal CLI scaffold.

## Limitations and trade-offs
- Foal's ecosystem is smaller than Express or NestJS, with fewer ready-made integrations.
- Persistence, migrations, and background jobs are assembled from separate packages.
- Hook ordering and controller conventions need team agreement to stay readable at scale.

## Security and trust
- Validate every request body and query with Foal schemas; hooks do not imply authorisation.
- Enforce authentication and permission hooks on protected controllers explicitly.
- Keep @foal/core and Node.js patched; license claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Foal versions semantically; review hook and validation changes on major upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | FoalTS is distributed under the MIT License in the foalts/foal repository on GitHub. | https://github.com/foalts/foal/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official FoalTS documentation describes controllers, hooks, REST APIs, validation, and authentication. | https://foalts.org/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official FoalTS releases. Supported Node.js version windows were not pinned in this revision.
