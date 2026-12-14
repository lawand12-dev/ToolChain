---
schema_version: "2.0.0"
id: "tech:restify"
record_revision: 1
kind: "framework"
name: "Restify"
aliases: ["node-restify"]
summary: "Node.js REST framework for building semantically correct, performant HTTP APIs and services with built-in routing and content negotiation."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "nodejs", "javascript", "typescript", "http-framework", "api-first"]
maintainer: {name: "Restify contributors", type: "community", url: "https://github.com/restify/node-restify"}
external_ids: {npm_package: "restify", purl: "pkg:npm/restify", github_repo: "restify/node-restify"}
links: {official_site: "https://restify.com", documentation: null, repository: "https://github.com/restify/node-restify", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Restify is in maintenance mode on its repository; new projects should weigh actively developed Node frameworks and existing users should pin and patch carefully."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "12.1.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2015-03-11'
    - major: '4'
      status: eol
      released_at: '2015-08-18'
      snapshot_path: "knowledge/versions/tech-restify/4.md"
      migration_url: "https://registry.npmjs.org/restify"
    - major: '8'
      status: eol
      released_at: '2020-07-10'
      snapshot_path: "knowledge/versions/tech-restify/8.md"
      migration_url: "https://registry.npmjs.org/restify"
    - major: '9'
      status: eol
      released_at: '2022-11-15'
      snapshot_path: "knowledge/versions/tech-restify/9.md"
      migration_url: "https://registry.npmjs.org/restify"
    - major: '10'
      status: eol
      released_at: '2022-11-29'
      snapshot_path: "knowledge/versions/tech-restify/10.md"
      migration_url: "https://registry.npmjs.org/restify"
    - major: '11'
      status: eol
      released_at: '2023-01-17'
      snapshot_path: "knowledge/versions/tech-restify/11.md"
      migration_url: "https://registry.npmjs.org/restify"
    - major: '12'
      status: current
      released_at: '2026-08-25'
fit:
  use_when:
    - {statement: "You maintain an existing Restify API and need its routing, serializers, and error handling semantics preserved.", evidence_ids: ["ev-002"]}
    - {statement: "You need a Node.js REST framework with explicit HTTP semantics and content negotiation.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Node API; Restify is in maintenance mode, so prefer an actively developed framework.", evidence_ids: ["ev-002"]}
    - {statement: "You need a large first-party ecosystem of middleware/plugins compared with Express or Fastify.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Restify's REST semantics suit APIs, but maintenance-mode status makes new adoption risky compared with actively developed frameworks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Restify is a Node.js web framework.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "alternative_to", status: "conditional", conditions: "Express composes middleware generically; Restify focuses on REST semantics, serializers, and HTTP correctness.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:hapi", relation: "alternative_to", status: "conditional", conditions: "Hapi provides configuration-driven validation/auth plugins; Restify provides REST-first servers with less built-in structure.", evidence_ids: ["ev-002"]}
  - target_id: tech:formidable
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pino
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:qs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Restify servers expose HTTP routes; validate every request, scope errors without leaking internals, and keep restify patched."
evidence:
  - {id: "ev-001", claim: "Restify is distributed under the MIT License in the restify/node-restify repository on GitHub.", source_url: "https://github.com/restify/node-restify/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Restify repository describes Restify as a framework for building semantically correct and performant APIs and services in Node.js.", source_url: "https://restify.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms restify latest stable version 12.1.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/restify","source_tier":"tier2_registry_advisory","version_scope":"12.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:formidable for tech:restify: npm registry dependencies of restify@12.1.0: formidable ^1.2.1 (source: https://registry.npmjs.org/restify).'
    source_url: https://registry.npmjs.org/restify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:restify: npm registry dependencies of restify@12.1.0: lodash ^4.17.11 (source: https://registry.npmjs.org/restify).'
    source_url: https://registry.npmjs.org/restify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lru-cache for tech:restify: npm registry dependencies of restify@12.1.0: lru-cache ^7.14.1 (source: https://registry.npmjs.org/restify).'
    source_url: https://registry.npmjs.org/restify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pino for tech:restify: npm registry dependencies of restify@12.1.0: pino ^8.7.0 (source: https://registry.npmjs.org/restify).'
    source_url: https://registry.npmjs.org/restify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:qs for tech:restify: npm registry dependencies of restify@12.1.0: qs ^6.15.2 (source: https://registry.npmjs.org/restify).'
    source_url: https://registry.npmjs.org/restify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:restify: npm registry dependencies of restify@12.1.0: semver ^7.3.8 (source: https://registry.npmjs.org/restify).'
    source_url: https://registry.npmjs.org/restify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:restify: versions.tracked_majors (source: https://github.com/restify/node-restify/releases).'
    source_url: https://github.com/restify/node-restify/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/restify). npm time: major 3 last published 2015-05-19; major 5 first published 2016-09-13; zero publishes since || npm time: major 4 last publish…'
    source_url: https://registry.npmjs.org/restify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Restify releases."
  - "The long-term maintenance horizon for Restify was not pinned in this revision."
spec:
  domain: "http_api"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Node.js HTTP server with REST routing and serializers"
  install_command: "npm install restify"
  routing_model: "route_table"
  deployment_targets: ["nodejs", "docker"]
  built_in_capabilities: ["routing", "content_negotiation", "query_parsing", "error_handling"]
  starter_cli: null
---

# Restify

## Overview
Restify is a Node.js framework for building semantically correct, performant HTTP APIs and services. It provides routing, request/response handling, query and body parsing, content negotiation, and a restify-errors style error model, favouring explicit HTTP correctness over generic middleware composition.

## When to use
- Existing Restify APIs that must preserve current routing and serializer behaviour.
- APIs that prize explicit REST/HTTP semantics in Node.js.

## When to avoid
- New Node services: Restify is in maintenance mode, so choose an actively developed framework.
- Teams expecting a large plugin ecosystem and frequent framework releases.

## Installation and setup
Install Restify from npm:
```bash
npm install restify
```

## Configuration and usage
Create a minimal Restify server with a JSON route:
```javascript
import restify from "restify";

const server = restify.createServer();
server.use(restify.plugins.queryParser());
server.get("/health", (req, res, next) => {
  res.send({ ok: true });
  return next();
});
server.listen(3000, () => console.log("listening"));
```

## Limitations and trade-offs
- Maintenance-mode status: correct for existing APIs, risky for new long-lived services.
- Smaller ecosystem than Express/Fastify; many integrations are DIY.
- Node version support and security fixes depend on maintainer capacity.

## Security and trust
- Restify servers expose HTTP routes; validate every request, scope errors without leaking internals, and keep restify patched.
- Validate all inputs and return generic errors; never expose stack traces from restify-errors to clients.
- License claims are evidenced by ev-001 and product claims by ev-002; maintenance status is noted honestly above.

## Version notes
- Restify versions semantically on a mature major line; pin a patch because maintenance releases are infrequent.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Restify is distributed under the MIT License in the restify/node-restify repository on GitHub. | https://github.com/restify/node-restify/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Restify repository describes Restify as a framework for building semantically correct and performant APIs and services in Node.js. | https://restify.com | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Restify releases. The long-term maintenance horizon for Restify was not pinned in this revision.
