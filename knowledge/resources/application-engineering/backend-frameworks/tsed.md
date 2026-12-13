---
schema_version: "2.0.0"
id: "tech:tsed"
record_revision: 1
kind: "framework"
name: "Ts.ED"
aliases: ["TsED"]
summary: "TypeScript-first Node.js framework using decorators and dependency injection to build APIs with routing, validation, OpenAPI, and platform adapters."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "javascript", "nodejs", "http-framework", "api-first", "typed"]
maintainer: {name: "Ts.ED contributors", type: "community", url: "https://tsed.io"}
external_ids: {npm_package: "@tsed/core", purl: "pkg:npm/%40tsed/core", github_repo: "tsedio/tsed"}
links: {official_site: "https://tsed.io", documentation: null, repository: "https://github.com/tsedio/tsed", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "8.50.5"
  lts: null
  tracked_majors:
    - major: '6'
      status: unknown
      released_at: "2024-12-10"
    - major: '7'
      status: unknown
      released_at: "2024-07-09"
    - major: '8'
      status: current
      released_at: "2024-11-28"
fit:
  use_when:
    - {statement: "You build TypeScript Node.js APIs and want decorator controllers, dependency injection, and generated OpenAPI.", evidence_ids: ["ev-002"]}
    - {statement: "You need to swap Express or Koa platform adapters and add WebSocket or GraphQL modules in one framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer explicit functional routing without decorators or an IoC container.", evidence_ids: ["ev-002"]}
    - {statement: "Your runtime is Bun-first or edge isolates rather than Node.js platform adapters.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ts.ED's DI and decorators scale to large APIs, but metadata magic raises the learning curve.", evidence_ids: ["ev-002"]}
    - {statement: "Modular @tsed packages require deliberate version alignment across the framework surface.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nestjs", relation: "alternative_to", status: "conditional", conditions: "Both use TypeScript DI and decorators; NestJS is Angular-inspired modules, Ts.ED is adapter-based and modular.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "requires", status: "verified", conditions: "Ts.ED applications are written in TypeScript with decorator metadata.", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Enable Ts.ED validation on all inputs, scope DI providers by least privilege, and keep @tsed packages and Node.js patched."
evidence:
  - {id: "ev-001", claim: "Ts.ED is distributed under the MIT License in the tsedio/tsed repository on GitHub.", source_url: "https://github.com/tsedio/tsed/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Ts.ED site describes decorator-based APIs, dependency injection, platform adapters, and OpenAPI support.", source_url: "https://tsed.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @tsed/core latest stable version 8.50.5 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@tsed%2fcore","source_tier":"tier2_registry_advisory","version_scope":"8.50.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:tsed: npm registry dependencies of @tsed/core@8.50.6: tslib >=2.7.0 (source: https://registry.npmjs.org/%40tsed%2Fcore).'
    source_url: https://registry.npmjs.org/%40tsed%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:tsed: versions.tracked_majors (source: https://github.com/tsedio/tsed/releases).'
    source_url: https://github.com/tsedio/tsed/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Ts.ED releases."
  - "Documentation lives on the official site root, so links.documentation is intentionally null in this record."
spec:
  domain: "http_api"
  primary_languages: ["TypeScript"]
  rendering_or_execution_model: "Node.js HTTP server on Express/Koa adapters with decorator controllers and DI"
  install_command: "npm install @tsed/common @tsed/platform-express"
  routing_model: "decorator_controllers"
  deployment_targets: ["node", "docker"]
  built_in_capabilities: ["dependency_injection", "validation", "openapi", "websockets", "configuration"]
---

# Ts.ED

## Overview
Ts.ED is a TypeScript-first Node.js framework. Decorated controllers define routes and schemas, a dependency-injection container wires services, and platform adapters run the app on Express or Koa, with modules for OpenAPI, WebSockets, GraphQL, and configuration.

## When to use
- Large TypeScript APIs that want DI, decorated controllers, and generated OpenAPI in one framework.
- Teams that may swap underlying HTTP platforms or add realtime and GraphQL modules.

## When to avoid
- Small services where decorator metadata and an IoC container are more ceremony than value.
- Bun-only or edge-isolate deployments outside Node.js platform adapters.

## Installation and setup
```bash
npm install @tsed/common @tsed/platform-express
```

Enable `experimentalDecorators` and `emitDecoratorMetadata` in TypeScript configuration, following the official site guidance.
## Configuration and usage
Define a decorated controller endpoint:

```typescript
import { Controller, Get } from "@tsed/common";

@Controller("/health")
export class HealthController {
  @Get("/")
  health() {
    return { ok: true };
  }
}
```

Bootstrap the platform application with your controllers and services registered.

## Limitations and trade-offs
- Decorator metadata and DI are powerful but opaque to developers new to the framework.
- The modular package surface needs version discipline across @tsed packages.
- The ecosystem is smaller than NestJS, so some integrations are DIY.

## Security and trust
- Validate all inputs with Ts.ED schemas; generated OpenAPI does not enforce runtime auth.
- Review adapter and middleware order, and keep @tsed packages patched.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Ts.ED versions semantically across its packages; upgrade the @tsed set together.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ts.ED is distributed under the MIT License in the tsedio/tsed repository on GitHub. | https://github.com/tsedio/tsed/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | The official Ts.ED site describes decorator-based APIs, dependency injection, platform adapters, and OpenAPI support. | https://tsed.io | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Ts.ED releases. Documentation lives on the official site root, so links.documentation is intentionally null in this record.
