---
schema_version: "2.0.0"
id: "tech:loopback"
record_revision: 1
kind: "framework"
name: "LoopBack"
aliases: ["LoopBack 4", "@loopback/core"]
summary: "LoopBack 4 is a TypeScript/Node.js framework for building APIs from models and controllers with built-in OpenAPI generation and datasource connectors."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "javascript", "nodejs", "http-framework", "api-first", "typed"]
maintainer: {name: "LoopBack community", type: "community", url: "https://loopback.io"}
external_ids: {npm_package: "@loopback/core", purl: "pkg:npm/%40loopback/core", github_repo: "loopbackio/loopback-next"}
links: {official_site: "https://loopback.io", documentation: "https://loopback.io/doc/en/lb4/", repository: "https://github.com/loopbackio/loopback-next", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "8.0.1"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You are building a typed Node.js API from relational models and want OpenAPI specs generated from controllers.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants LoopBack datasources, repositories, and dependency injection instead of hand-wired Express plumbing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a minimal router only; LoopBack's application, datasource, and DI structure is heavier than Express or Fastify.", evidence_ids: ["ev-002"]}
    - {statement: "Your API is not model-centred or you do not want generated CRUD/OpenAPI conventions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "LoopBack scaffolds model-driven APIs quickly, but its decorators, DI container, and datasource model are a framework commitment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "LoopBack 4 applications and controllers are written in TypeScript.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "works_with", status: "conditional", conditions: "LoopBack 4 can serve HTTP through Express under its server component.", evidence_ids: ["ev-002"]}
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "LoopBack-generated controllers and datasources are the trust boundary; validate request bodies and scope datasource credentials per environment."
evidence:
  - {id: "ev-001", claim: "LoopBack 4 is distributed under the MIT License in the loopbackio/loopback-next repository on GitHub.", source_url: "https://github.com/loopbackio/loopback-next/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official LoopBack 4 documentation covers creating applications, models, controllers, datasources, and OpenAPI output.", source_url: "https://loopback.io/doc/en/lb4/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @loopback/core latest stable version 8.0.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@loopback%2fcore","source_tier":"tier2_registry_advisory","version_scope":"8.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:loopback: npm registry dependencies of @loopback/core@8.0.1: debug ^4.4.3 (source: https://registry.npmjs.org/%40loopback%2Fcore).'
    source_url: https://registry.npmjs.org/%40loopback%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:loopback: npm registry dependencies of @loopback/core@8.0.1: tslib ^2.9.1 (source: https://registry.npmjs.org/%40loopback%2Fcore).'
    source_url: https://registry.npmjs.org/%40loopback%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official LoopBack releases."
spec:
  domain: "http_api"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Node.js API server built from TypeScript controllers and model datasources"
  install_command: "npm install -g @loopback/cli"
  routing_model: "controller_decorators"
  deployment_targets: ["nodejs"]
  built_in_capabilities: ["openapi_generation", "model_datasources", "dependency_injection"]
  starter_cli: "lb4 app"
---

# LoopBack

## Overview
LoopBack 4 is an extensible Node.js framework for building APIs and microservices in TypeScript. Applications declare models and controllers, repositories bind models to datasources such as databases or SOAP/REST services, and the framework generates OpenAPI descriptions for the exposed operations.

## When to use
- You are building a typed Node.js API from relational models and want OpenAPI specs generated from controllers.
- Your team wants LoopBack datasources, repositories, and dependency injection instead of hand-wired Express plumbing.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You want a minimal router only; LoopBack's application, datasource, and DI structure is heavier than Express or Fastify.
- Your API is not model-centred or you do not want generated CRUD/OpenAPI conventions.

## Installation and setup
Generate a LoopBack 4 application, then run it from the project directory:

```bash
npm install -g @loopback/cli
lb4 app my-app
```

## Configuration and usage
```typescript
import {get} from '@loopback/rest';

export class HelloController {
  @get('/hello')
  async hello(): Promise<{message: string}> {
    return {message: 'Hello from LoopBack'};
  }
}
```

## Limitations and trade-offs
- LoopBack scaffolds model-driven APIs quickly, but its decorators, DI container, and datasource model are a framework commitment.
- Generated CRUD and repositories fit model-driven APIs, but non-CRUD workflows need explicit controller design.
- Datasource connectors vary in maturity; verify the connector for your database before committing.

## Security and trust
- LoopBack-generated controllers and datasources are the trust boundary; validate request bodies and scope datasource credentials per environment.
- Keep @loopback/* packages patched, validate requests through LoopBack validation, and never expose datasource admin credentials to clients.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- LoopBack 4 follows semantic versioning; check its migration guide between major versions.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | LoopBack 4 is distributed under the MIT License in the loopbackio/loopback-next repository on GitHub. | https://github.com/loopbackio/loopback-next/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official LoopBack 4 documentation covers creating applications, models, controllers, datasources, and OpenAPI output. | https://loopback.io/doc/en/lb4/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official LoopBack releases.
