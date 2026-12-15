---
schema_version: "2.0.0"
id: tech:waterline
record_revision: 2
kind: library
name: "Waterline"
aliases: []
summary: "Node.js data mapper for Sails applications normalizing model definitions and queries across SQL and NoSQL adapters with callbacks and promises."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["javascript", "nodejs", "orm", "open-source", "nosql", "sql"]
maintainer:
  name: "Sails.js community"
  type: community
  url: "https://sailsjs.com"
external_ids:
  github_repo: balderdashy/waterline
links:
  official_site: "https://sailsjs.com/"
  documentation: "https://sailsjs.com/documentation/reference/waterline-orm"
  repository: "https://github.com/balderdashy/waterline"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Waterline is MIT-licensed open source; adapters and hosting are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Waterline is in maintenance mode; check adapter and release activity before starting new projects on it."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.11.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2012-12-13"
fit:
  use_when:
    - {statement: "Existing Sails applications whose models already use Waterline adapters and need continued model-layer support.", evidence_ids: ["ev-002"]}
    - {statement: "Node.js prototypes standardizing on Sails model semantics across sails-disk and database adapters.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Node.js service that needs an actively developed ORM, migrations ecosystem, or TypeScript-first tooling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A normalized model API across adapters speeds Sails development, at the cost of maintenance-mode status and adapter variability.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:sails, relation: works_with, status: conditional, conditions: "Waterline is the model and ORM layer used by Sails applications for Waterline models and adapters.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sequelize, relation: alternative_to, status: conditional, conditions: "Both are Node.js ORMs; Waterline is in maintenance within the Sails stack while Sequelize maintains its own model and migration ecosystem.", evidence_ids: ["ev-002"]}
  - {target_id: tech:knex, relation: alternative_to, status: conditional, conditions: "Both sit under Node.js data access; Waterline provides model semantics over adapters while Knex is primarily a SQL query builder.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Waterline runs in-process with adapter credentials; configure connection secrets outside source control and validate model criteria before querying."
lock_in:
  level: medium
  notes: "MIT-licensed, but model definitions, adapter configuration, and Sails conventions shape migration to a maintained ORM."
evidence:
  - {id: ev-001, claim: "Waterline GitHub repository publishes Waterline under the MIT License.", source_url: https://github.com/balderdashy/waterline, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Sails documentation presents Waterline models, adapters, and criteria queries for Sails applications.", source_url: https://sailsjs.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official balderdashy/waterline release v0.11.6 publishes Waterline version 0.11.6.", source_url: "https://github.com/balderdashy/waterline/releases/tag/v0.11.6", source_tier: "tier1_official_primary", version_scope: "0.11.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official balderdashy/waterline releases page publishes the Waterline release history used for tracked majors."
    source_url: "https://github.com/balderdashy/waterline/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Waterline adapter maintenance status beyond the core package, including sails-postgresql and sails-mongo, was not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "waterline"
  install_command: "npm install waterline"
  module_formats: ["commonjs"]
---

# Waterline

## Overview
Waterline is the data mapper and ORM layer of Sails.js. It normalizes model definitions, criteria queries, associations, and lifecycle callbacks across pluggable adapters for SQL, document, and in-memory stores. This record marks Waterline as maintenance mode.

## When to use
- Existing Sails applications whose models already use Waterline adapters and need continued model-layer support.
- Node.js prototypes standardizing on Sails model semantics across sails-disk and database adapters.

## When to avoid
- You are starting a new Node.js service that needs an actively developed ORM, migrations ecosystem, or TypeScript-first tooling.

## Installation and setup
```bash
npm install waterline
```

## Configuration and usage
```javascript
const Waterline = require('waterline');
const User = Waterline.Model.extend({
  identity: 'user', datastore: 'default',
  attributes: { name: { type: 'string', required: true } }
});
```

## Limitations and trade-offs
- A normalized model API across adapters speeds Sails development, at the cost of maintenance-mode status and adapter variability.
- Adapter feature parity varies widely for transactions, migrations, and associations; verify the chosen adapter before relying on normalized semantics.

## Security and trust
- Waterline runs in-process with adapter credentials; configure connection secrets outside source control and validate model criteria before querying.
- Never interpolate untrusted values into queries; validate criteria objects and use least-privilege datastore credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Software status is maintenance in this record; pin adapter versions and check release activity for new adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Waterline adapter maintenance status beyond the core package, including sails-postgresql and sails-mongo, was not verified in this record.
