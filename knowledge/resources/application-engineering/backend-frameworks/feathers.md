---
schema_version: "2.0.0"
id: "tech:feathers"
record_revision: 2
kind: "framework"
name: "FeathersJS"
aliases: ["Feathers"]
summary: "FeathersJS is a realtime TypeScript/Node.js application framework for building REST and Socket.io services with hooks, channels, and pluggable database adapters."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "javascript", "nodejs", "http-framework", "api-first"]
maintainer: {name: "FeathersJS community", type: "community", url: "https://feathersjs.com"}
external_ids: {npm_package: "@feathersjs/feathers", purl: "pkg:npm/%40feathersjs/feathers", github_repo: "feathersjs/feathers"}
links: {official_site: "https://feathersjs.com", documentation: "https://github.com/feathersjs/feathers/blob/HEAD/README.md", repository: "https://github.com/feathersjs/feathers", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "5.0.56"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-01-06'
    - major: '1'
      status: eol
      released_at: '2014-10-03'
      snapshot_path: "knowledge/versions/tech-feathers/1.md"
      migration_url: "https://api.github.com/repos/feathersjs/feathers/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2016-03-19'
      snapshot_path: "knowledge/versions/tech-feathers/2.md"
      migration_url: "https://api.github.com/repos/feathersjs/feathers/releases?per_page=100&page=1"
    - major: '4'
      status: unknown
      released_at: '2019-10-26'
    - major: '5'
      status: current
      released_at: '2023-02-24'
fit:
  use_when:
    - {statement: "You are building a Node.js API that needs REST plus realtime events from the same services.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants hooks for validation, authentication, and events around database-backed services.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full frontend framework or ORM; FeathersJS is a backend service framework you compose with other tools.", evidence_ids: ["ev-002"]}
    - {statement: "Your team does not work in Node.js/TypeScript, where FeathersJS services and hooks live.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "FeathersJS services and hooks make realtime APIs concise, but the service/event model is a commitment versus plain Express routes.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:socket-io", relation: "works_with", status: "verified", conditions: "FeathersJS exposes services over Socket.io realtime transports in addition to HTTP.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "works_with", status: "conditional", conditions: "FeathersJS commonly runs its HTTP transport on Express.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Feathers is a Node.js framework for building real-time applications with services.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate service method inputs with schemas/hooks and authenticate before exposing services as realtime events."
evidence:
  - {id: "ev-001", claim: "FeathersJS is distributed under the MIT License in the feathersjs/feathers repository on GitHub.", source_url: "https://github.com/feathersjs/feathers/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official FeathersJS site and guides describe services, hooks, channels, realtime transports, and database adapters.", source_url: "https://feathersjs.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official feathersjs/feathers release v5.0.56 confirms latest stable version 5.0.56.","source_url":"https://github.com/feathersjs/feathers/releases/tag/v5.0.56","source_tier":"tier1_official_primary","version_scope":"5.0.56","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official feathersjs/feathers releases page publishes the 5.x release history used for tracked majors.'
    source_url: https://github.com/feathersjs/feathers/releases
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official feathersjs/feathers README documents Feathers services, hooks, and transports.'
    source_url: https://github.com/feathersjs/feathers/blob/HEAD/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official FeathersJS releases."
spec:
  domain: "http_api"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Node.js service framework over Express with realtime Socket.io transport"
  install_command: "npm create feathers@latest my-app"
  routing_model: "service_registration"
  deployment_targets: ["nodejs"]
  built_in_capabilities: ["services_hooks", "realtime_channels", "database_adapters"]
  starter_cli: "npm create feathers@latest"
---

# FeathersJS

## Overview
FeathersJS is a framework for building realtime applications as services. A service implements standard methods such as find, get, create, update, patch, and remove, and those methods are exposed over REST and through Socket.io events with hooks and channels handling cross-cutting logic.

## When to use
- You are building a Node.js API that needs REST plus realtime events from the same services.
- Your team wants hooks for validation, authentication, and events around database-backed services.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need a full frontend framework or ORM; FeathersJS is a backend service framework you compose with other tools.
- Your team does not work in Node.js/TypeScript, where FeathersJS services and hooks live.

## Installation and setup
Scaffold a full app with the Feathers generator, or add the packages to an existing Node.js project:

```bash
npm install @feathersjs/feathers @feathersjs/express @feathersjs/socketio
```

## Configuration and usage
```typescript
import { feathers } from '@feathersjs/feathers';
import { express, json } from '@feathersjs/express';

const app = express(feathers());
app.use(json());
app.use('/messages', {
  async find() {
    return [];
  }
});
await app.listen(3030);
```

## Limitations and trade-offs
- FeathersJS services and hooks make realtime APIs concise, but the service/event model is a commitment versus plain Express routes.
- FeathersJS does not prescribe a database or frontend; adapters and clients are separate packages.
- Realtime channels require deliberate decisions about who may subscribe to which events.

## Security and trust
- Validate service method inputs with schemas/hooks and authenticate before exposing services as realtime events.
- Authenticate services, validate hook inputs, and patch @feathersjs/* packages via npm audit and GitHub advisories.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- FeathersJS follows semantic versioning for its @feathersjs/* packages; check v5 migration notes before upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | FeathersJS is distributed under the MIT License in the feathersjs/feathers repository on GitHub. | https://github.com/feathersjs/feathers/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official FeathersJS site and guides describe services, hooks, channels, realtime transports, and database adapters. | https://feathersjs.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official FeathersJS releases.
