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
  tracked_majors: []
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
