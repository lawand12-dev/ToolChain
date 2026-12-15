---
schema_version: "2.0.0"
id: "tech:tsoa"
record_revision: 2
kind: "library"
name: "Tsoa"
aliases: ["tsoa"]
summary: "TypeScript/Node.js library generating OpenAPI specifications and validated Express routes from decorated controllers and models."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "typescript", "javascript", "nodejs", "api-first", "typed", "http-framework"]
maintainer: {name: "Luke Autry", type: "individual", url: "https://github.com/lukeautry"}
external_ids: {npm_package: "tsoa", purl: "pkg:npm/tsoa", github_repo: "lukeautry/tsoa"}
links: {official_site: null, documentation: "https://github.com/lukeautry/tsoa/blob/HEAD/README.MD", repository: "https://github.com/lukeautry/tsoa", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.0.0-rc.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-07-12'
    - major: '1'
      status: eol
      released_at: '2016-10-26'
      snapshot_path: "knowledge/versions/tech-tsoa/1.md"
      migration_url: "https://registry.npmjs.org/tsoa"
    - major: '2'
      status: eol
      released_at: '2017-10-22'
      snapshot_path: "knowledge/versions/tech-tsoa/2.md"
      migration_url: "https://registry.npmjs.org/tsoa"
    - major: '3'
      status: eol
      released_at: '2020-01-08'
      snapshot_path: "knowledge/versions/tech-tsoa/3.md"
      migration_url: "https://registry.npmjs.org/tsoa"
    - major: '4'
      status: eol
      released_at: '2022-04-29'
      snapshot_path: "knowledge/versions/tech-tsoa/4.md"
      migration_url: "https://registry.npmjs.org/tsoa"
    - major: '5'
      status: eol
      released_at: '2023-01-05'
      snapshot_path: "knowledge/versions/tech-tsoa/5.md"
      migration_url: "https://registry.npmjs.org/tsoa"
    - major: '6'
      status: unknown
      released_at: '2023-12-28'
    - major: '7'
      status: current
      released_at: '2025-12-14'
fit:
  use_when:
    - {statement: "You build a TypeScript Express API and want decorated controllers to generate OpenAPI specs and validated routes.", evidence_ids: ["ev-002"]}
    - {statement: "You need request validation derived from TypeScript models rather than hand-written schemas per endpoint.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer end-to-end typed RPC without an OpenAPI document, such as tRPC provides.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Express/Koa-based TypeScript or you need runtime schema libraries such as Zod.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Tsoa generates specs and routes from types, but code generation adds a build step to keep in sync.", evidence_ids: ["ev-002"]}
    - {statement: "Decorator and model conventions express common REST shapes well and strain on irregular APIs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:express", relation: "works_with", status: "verified", conditions: "Tsoa generates Express routes from decorated controllers and registers them on an Express app.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:trpc", relation: "alternative_to", status: "conditional", conditions: "tRPC shares types directly without code generation; Tsoa generates OpenAPI specs and HTTP routes from types.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fastify", relation: "works_with", status: "verified", conditions: "Tsoa's root package keywords list Fastify among the frameworks its generated OpenAPI routes can serve.", evidence_ids: ["ev-005"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Tsoa validates requests from generated routes; still enforce authentication and authorisation in handlers and keep tsoa patched."
evidence:
  - {id: "ev-001", claim: "Tsoa is distributed under the MIT License in the lukeautry/tsoa repository on GitHub.", source_url: "https://github.com/lukeautry/tsoa/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Tsoa repository readme describes generating OpenAPI specifications and Express routes from decorated controllers.", source_url: "https://github.com/lukeautry/tsoa", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official lukeautry/tsoa release v7.0.0-rc.0 is published upstream for the tsoa monorepo.", source_url: "https://github.com/lukeautry/tsoa/releases/tag/v7.0.0-rc.0", source_tier: "tier1_official_primary", version_scope: "7.0.0-rc.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lukeautry/tsoa releases page lists the upstream releases of the tsoa monorepo."
    source_url: "https://github.com/lukeautry/tsoa/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official root package.json in lukeautry/tsoa at HEAD describes the project as building swagger-compliant REST APIs using TypeScript and Node."
    source_url: "https://github.com/lukeautry/tsoa/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/cli/package.json at tag v7.0.0-rc.0 declares the @tsoa/cli package at version 7.0.0-rc.0."
    source_url: "https://github.com/lukeautry/tsoa/blob/v7.0.0-rc.0/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.0-rc.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Tsoa releases."
  - "No separate official site was verified, so links.official_site and links.documentation are null and the repository is primary."
spec:
  package_ecosystem: "npm"
  package_name: "tsoa"
  install_command: "npm install tsoa"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Tsoa

## Overview
Tsoa is a TypeScript and Node.js library that builds APIs from decorators and models. Controllers annotated with Tsoa decorators generate an OpenAPI specification and validated Express (or Koa) routes, so the TypeScript types are the API contract.

## When to use
- TypeScript REST APIs that need a generated OpenAPI document for clients, docs, and contract tests.
- Node services where request validation should derive from the same models used in handlers.

## When to avoid
- RPC-first TypeScript stacks that prefer tRPC's direct type sharing without an OpenAPI artefact.
- Non-Express/Koa or non-TypeScript backends outside Tsoa's generated-route model.

## Installation and setup
```bash
npm install tsoa
```

Configure Tsoa code generation in your build to emit routes and the OpenAPI specification from decorated controllers.

## Configuration and usage
Define a controller with Tsoa decorators:

```typescript
import { Body, Controller, Post, Route } from "tsoa";

interface GreetingRequest { name: string; }

@Route("greetings")
export class GreetingController extends Controller {
  @Post()
  public async createGreeting(@Body() body: GreetingRequest): Promise<string> {
    return `Hello, ${body.name}`;
  }
}
```

## Limitations and trade-offs
- Code generation is a build step; stale generated routes are a common failure mode.
- Express-centric generation limits framework choice compared with hand-written routing.
- Complex payload shapes may fight the model-to-schema generation conventions.

## Security and trust
- Generated validation rejects malformed requests, but authentication and authorisation remain handler responsibilities.
- Review generated routes after upgrades and keep tsoa and Express patched.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Tsoa versions semantically; decorator and generation changes need regenerated routes on upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Tsoa is distributed under the MIT License in the lukeautry/tsoa repository on GitHub. | https://github.com/lukeautry/tsoa/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | The official Tsoa repository readme describes generating OpenAPI specifications and Express routes from decorated controllers. | https://github.com/lukeautry/tsoa | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Tsoa releases. No separate official site was verified, so links.official_site and links.documentation are null and the repository is primary.
