---
schema_version: "2.0.0"
id: "tech:nestjs"
record_revision: 2
kind: "framework"
name: "NestJS"
aliases: ["nest", "@nestjs/core"]
summary: "NestJS is a progressive TypeScript framework for Node.js backends using Angular-inspired modular architecture with dependency injection over Express or Fastify."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "nodejs", "http-framework"]
maintainer:
  name: "NestJS Team"
  type: "community"
  url: "https://nestjs.com"
external_ids:
  github_repo: "nestjs/nest"
  purl: "pkg:npm/%40nestjs/core"
  npm_package: "@nestjs/core"
  context7_id: "/nestjs/nest"
links:
  official_site: "https://nestjs.com"
  documentation: "https://docs.nestjs.com/"
  repository: "https://github.com/nestjs/nest"
  changelog: "https://github.com/nestjs/nest/releases"
  security_advisories: "https://github.com/nestjs/nest/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; optional NestJS Enterprise support and tooling are separate commercial offerings."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with regular minor and patch releases; v12.6.3 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "12.6.3"
  lts: null
  tracked_majors:
    - major: "12"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You build a large TypeScript API server and want enforced module structure, dependency injection, and decorators for controllers, providers, and guards."
      evidence_ids: ["ev-002"]
    - statement: "Your team of Angular-style enterprise developers wants a familiar opinionated backend architecture on Node.js with Express/Fastify underneath."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a minimal script, edge function, or tiny API where framework module ceremony outweighs the benefit."
      evidence_ids: ["ev-002"]
    - statement: "Your stack is not Node.js/TypeScript, where idiomatic frameworks in Go, Python, or Java ecosystems fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Opinionated modularity scales team maintainability, at the cost of indirection (modules, providers, decorators) and slower cold paths than bare Express or Hono handlers."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: ">=12.0"
    target_version_range: null
    conditions: "NestJS applications run on Node.js and build on the Express (default) or Fastify HTTP platform adapters."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=12.0"
    target_version_range: null
    conditions: "NestJS applications are authored in TypeScript with decorator metadata and dependency injection tokens."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:path-to-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 8
  permissions_required: ["outbound_network", "workspace_read_write", "env_secrets"]
  trust_notes: "Validate all inputs with pipes/DTOs, keep secrets in environment config, and review guards/interceptors; framework defaults do not sanitize business logic."
evidence:
  - id: "ev-001"
    claim: "NestJS v12.6.3 is published by the NestJS project on GitHub under the MIT License."
    source_url: "https://github.com/nestjs/nest/releases/tag/v12.6.3"
    source_tier: "tier1_official_primary"
    version_scope: "12.6.3"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official NestJS documentation describes a progressive Node.js framework using TypeScript, modules, controllers, providers, and dependency injection."
    source_url: "https://docs.nestjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:path-to-regexp for tech:nestjs: npm registry dependencies of @nestjs/core@12.6.3: path-to-regexp 8.4.2 (source: https://registry.npmjs.org/%40nestjs%2Fcore).'
    source_url: https://registry.npmjs.org/%40nestjs%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:nestjs: npm registry dependencies of @nestjs/core@12.6.3: tslib 2.9.1 (source: https://registry.npmjs.org/%40nestjs%2Fcore).'
    source_url: https://registry.npmjs.org/%40nestjs%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Per-major Express/Fastify adapter default changes between NestJS majors should be checked in upgrade guides before crossing majors."
spec:
  domain: "backend_http_framework"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Decorator-based modular MVC framework with dependency injection, running on Express or Fastify under Node.js"
  install_command: "npm install @nestjs/core@12.6.3"
  routing_model: "decorator_controller_routing"
  deployment_targets: ["linux", "macos", "windows", "cloud", "containers"]
  built_in_capabilities: ["dependency_injection", "modular_architecture", "guards_interceptors_pipes", "microservices_transports", "websocket_gateways"]
  starter_cli: "npm i -g @nestjs/cli && nest new project-name"
---

# NestJS

## Overview
NestJS is an MIT-licensed, progressive TypeScript framework for building efficient, scalable Node.js server applications. Inspired by Angular's architecture, it organizes code into modules with controllers (HTTP entry points), providers (services created via dependency injection), and cross-cutting guards, interceptors, and pipes, all running on Express by default or Fastify for higher throughput.

## When to use
- Enterprise TypeScript APIs with many contributors who benefit from enforced project structure and testable providers.
- Microservices and gateways needing built-in transports (TCP, Redis, Kafka, gRPC) and consistent patterns.

## When to avoid
- Small services, serverless handlers, or edge endpoints where Hono/Express direct handlers are simpler and faster to cold-start.
- Non-Node stacks; pick the idiomatic framework in your runtime instead.

## Installation and setup
```bash
npm install @nestjs/core@12.6.3 @nestjs/common@12.6.3 reflect-metadata rxjs
```

Or scaffold with the CLI: `npm i -g @nestjs/cli && nest new my-app` (scaffolder version tracks the framework major).

## Configuration and usage
Bootstrap an application module and listen:

```ts
// main.ts
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

// app.controller.ts
import { Controller, Get } from "@nestjs/common";

@Controller()
export class AppController {
  @Get("health")
  health() {
    return { status: "ok" };
  }
}
```

## Limitations and trade-offs
- Decorator/metadata indirection and module wiring add learning curve and debugging steps compared with bare Express handlers.
- The common module packages (`@nestjs/common`, `@nestjs/core`, platform adapters) must be upgraded in lockstep.

## Security and trust
- Apply validation pipes with DTO allowlists on every route; NestJS does not automatically whitelist DTO properties unless configured.
- Keep secrets in environment-backed config, enable CORS narrowly, and review custom guards for authorization logic.

## Version notes
- `v12.6.3` is the latest verified stable GitHub release as of 2026-12-11 (2026-11-26).
- Pin `@nestjs/core`/`@nestjs/common` to the same minor/patch set in lockfiles; mixed majors are unsupported.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v12.6.3` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Modular TypeScript framework architecture | docs.nestjs.com | 2026-12-11 |

**Unknowns:** Adapter-level breaking changes between NestJS majors are documented per major; check the upgrade guide before crossing a major version.
