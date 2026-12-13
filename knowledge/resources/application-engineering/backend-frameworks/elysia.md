---
schema_version: "2.0.0"
id: "tech:elysia"
record_revision: 1
kind: "framework"
name: "Elysia"
aliases: ["Elysia.js"]
summary: "Ergonomic TypeScript web framework for Bun providing end-to-end type-safe routing, validation, and WebSocket handling with fast startup."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "javascript", "runtime", "http-framework", "api-first", "typed", "performance"]
maintainer: {name: "Elysia contributors", type: "community", url: "https://elysiajs.com"}
external_ids: {npm_package: "elysia", purl: "pkg:npm/elysia", github_repo: "elysiajs/elysia"}
links: {official_site: "https://elysiajs.com", documentation: "https://elysiajs.com/tutorial", repository: "https://github.com/elysiajs/elysia", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "1.4.32"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-12-24"
    - major: '1'
      status: current
      released_at: "2024-03-16"
fit:
  use_when:
    - {statement: "You build TypeScript APIs on Bun and want routes with inferred types and schema validation in one fluent API.", evidence_ids: ["ev-002"]}
    - {statement: "You value fast cold starts and WebSocket support in a single small framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your production runtime is Node.js-only or edge isolates without Bun APIs.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer batteries-included DI/module architecture such as NestJS provides.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Elysia is fast and type-safe on Bun, but ties your deployment choice to the Bun runtime.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bun", relation: "requires", status: "verified", conditions: "Elysia is built for the Bun runtime and its native APIs.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:hono", relation: "alternative_to", status: "conditional", conditions: "Hono targets portable edge/web-standard runtimes; Elysia targets Bun specifically.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "alternative_to", status: "conditional", conditions: "Express is Node.js middleware-first minimalism; Elysia is Bun-first with integrated typing/validation.", evidence_ids: ["ev-002"]}
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate bodies with Elysia schemas, set security headers in onRequest hooks, and keep Bun patched."
evidence:
  - {id: "ev-001", claim: "Elysia is distributed under the MIT License in the elysiajs/elysia repository on GitHub.", source_url: "https://github.com/elysiajs/elysia/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Elysia tutorial/documentation covers routing, validation, WebSockets, and Bun usage.", source_url: "https://elysiajs.com/tutorial", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms elysia latest stable version 1.4.32 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/elysia","source_tier":"tier2_registry_advisory","version_scope":"1.4.32","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:elysia: npm registry dependencies of elysia@1.4.32: cookie ^1.1.1 (source: https://registry.npmjs.org/elysia).'
    source_url: https://registry.npmjs.org/elysia
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:elysia: versions.tracked_majors (source: https://github.com/elysiajs/elysia/releases).'
    source_url: https://github.com/elysiajs/elysia/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Elysia releases."
  - "Exact Bun version compatibility windows were not pinned in this revision."
spec:
  domain: "http_api"
  primary_languages: ["TypeScript"]
  rendering_or_execution_model: "Bun HTTP server with fluent route definitions and schema validation"
  install_command: "npm install elysia"
  routing_model: "fluent_route_registration"
  deployment_targets: ["bun", "docker"]
  built_in_capabilities: ["schema_validation", "websockets", "eden_type_end_to_end_types"]
  starter_cli: "bun create elysia ./my-app"
---

# Elysia

## Overview
Elysia is a TypeScript web framework built for Bun. It provides a fluent routing API with schema-based validation and end-to-end type inference from server routes to clients, plus built-in WebSocket support.

## When to use
- Bun-hosted TypeScript APIs wanting typed routes and fast startup.
- Small-to-medium services where validation and client types come from one definition.

## When to avoid
- Node-only or portable-edge deployments.
- Teams wanting a DI/module application architecture.

## Installation and setup
```bash
npm install elysia
```

## Configuration and usage
A minimal Elysia app (run with Bun):

```typescript
import { Elysia } from "elysia";

new Elysia()
  .get("/", () => "Hello from Elysia")
  .listen(3000);
```

## Limitations and trade-offs
- Elysia is fast and type-safe on Bun, but ties your deployment choice to the Bun runtime.
- Bun runtime coupling limits hosting options.
- Ecosystem is younger and smaller than Express/NestJS.

## Security and trust
- Validate bodies with Elysia schemas, set security headers in onRequest hooks, and keep Bun patched.
- Use body schemas for all input, add security headers, and keep Bun and elysia patched.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Elysia versions semantically; check Bun compatibility notes on upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Elysia is distributed under the MIT License in the elysiajs/elysia repository on GitHub. | https://github.com/elysiajs/elysia/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Elysia tutorial/documentation covers routing, validation, WebSockets, and Bun usage. | https://elysiajs.com/tutorial | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Elysia releases. Exact Bun version compatibility windows were not pinned in this revision.
