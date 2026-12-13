---
schema_version: "2.0.0"
id: "tech:sails"
record_revision: 1
kind: "framework"
name: "Sails.js"
aliases: ["Sails"]
summary: "Sails.js is a Node.js MVC web framework modelled on Ruby on Rails that builds data-driven APIs and apps with Waterline models and automatic REST endpoints."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "javascript", "nodejs", "http-framework", "fullstack", "api-first"]
maintainer: {name: "Sails.js community", type: "community", url: "https://sailsjs.com"}
external_ids: {npm_package: "sails", purl: "pkg:npm/sails", github_repo: "sailsjs/sails"}
links: {official_site: "https://sailsjs.com", documentation: null, repository: "https://github.com/sailsjs/sails", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "1.5.18"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2018-03-28"}]
fit:
  use_when:
    - {statement: "You are building a data-driven Node.js app and want Rails-like MVC conventions with models exposing APIs automatically.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants built-in policies, sockets, and Waterline ORM adapters in one framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer an explicit, composable microframework; Sails conventions and blueprint APIs impose more structure.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs fine-grained control over every endpoint rather than conventional routes and automagic CRUD.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sails Waterline blueprints scaffold CRUD fast, but teams must deliberately disable or secure endpoints they do not want exposed.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:express", relation: "works_with", status: "conditional", conditions: "Sails.js runs on Express HTTP handling under its framework layer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nestjs", relation: "alternative_to", status: "conditional", conditions: "NestJS is a TypeScript-first Node.js framework alternative to Sails conventional MVC.", evidence_ids: ["ev-002"]}
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:compression
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:cookie-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:ejs
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:express-session
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:path-to-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:serve-static
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Waterline models and policies are the trust boundary; validate inputs in actions/models and keep sails patched via npm audit."
evidence:
  - {id: "ev-001", claim: "Sails.js is distributed under the MIT License in the sailsjs/sails repository on GitHub.", source_url: "https://github.com/sailsjs/sails/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sails.js documentation covers MVC structure, Waterline models, routes, policies, and automatic API endpoints.", source_url: "https://sailsjs.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms sails latest stable version 1.5.18 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/sails","source_tier":"tier2_registry_advisory","version_scope":"1.5.18","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/sails", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:sails: npm registry dependencies of sails@1.5.18: chalk 2.3.0 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:sails: npm registry dependencies of sails@1.5.18: commander 2.11.0 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:compression for tech:sails: npm registry dependencies of sails@1.5.18: compression 1.8.1 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:sails: npm registry dependencies of sails@1.5.18: cookie 0.7.2 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:cookie-parser for tech:sails: npm registry dependencies of sails@1.5.18: cookie-parser 1.4.7 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:ejs for tech:sails: npm registry dependencies of sails@1.5.18: ejs 3.1.10 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:express-session for tech:sails: npm registry dependencies of sails@1.5.18: express-session 1.18.2 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:sails: npm registry dependencies of sails@1.5.18: glob 7.1.2 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:minimist for tech:sails: npm registry dependencies of sails@1.5.18: minimist 1.2.6 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:path-to-regexp for tech:sails: npm registry dependencies of sails@1.5.18: path-to-regexp 1.9.0 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:sails: npm registry dependencies of sails@1.5.18: semver 7.5.2 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:serve-static for tech:sails: npm registry dependencies of sails@1.5.18: serve-static 1.16.2 (source: https://registry.npmjs.org/sails).'
    source_url: https://registry.npmjs.org/sails
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Sails.js releases."
spec:
  domain: "http_api"
  primary_languages: ["JavaScript"]
  rendering_or_execution_model: "Node.js MVC server with Waterline models and automatic REST blueprints"
  install_command: "npm install -g sails"
  routing_model: "conventional_and_explicit_routes"
  deployment_targets: ["nodejs"]
  built_in_capabilities: ["waterline_models", "blueprint_apis", "policies", "sockets"]
  starter_cli: "sails new"
---

# Sails.js

## Overview
Sails.js is a Rails-inspired MVC framework for Node.js. Waterline models define data and relationships, controllers and policies handle requests, and blueprint actions can expose automatic REST endpoints for models, with built-in WebSocket support through Sails sockets.

## When to use
- You are building a data-driven Node.js app and want Rails-like MVC conventions with models exposing APIs automatically.
- Your team wants built-in policies, sockets, and Waterline ORM adapters in one framework.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You prefer an explicit, composable microframework; Sails conventions and blueprint APIs impose more structure.
- Your app needs fine-grained control over every endpoint rather than conventional routes and automagic CRUD.

## Installation and setup
Scaffold a new Sails application:

```bash
npm install -g sails
sails new my-app
```

## Configuration and usage
```javascript
// config/routes.js
module.exports.routes = {
  'GET /hello': 'HelloController.world'
};
```

## Limitations and trade-offs
- Sails Waterline blueprints scaffold CRUD fast, but teams must deliberately disable or secure endpoints they do not want exposed.
- Automatic blueprint endpoints must be audited; leaving model CRUD routes enabled by default widens the API surface.
- Sails conventions fit conventional CRUD apps better than highly custom transport or streaming designs.

## Security and trust
- Waterline models and policies are the trust boundary; validate inputs in actions/models and keep sails patched via npm audit.
- Review config/routes.js and blueprint settings before exposing models, apply policies to every endpoint, and patch sails dependencies.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Sails follows semantic versioning for the sails package; check upgrade guides before crossing major versions.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sails.js is distributed under the MIT License in the sailsjs/sails repository on GitHub. | https://github.com/sailsjs/sails/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Sails.js documentation covers MVC structure, Waterline models, routes, policies, and automatic API endpoints. | https://sailsjs.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Sails.js releases.
