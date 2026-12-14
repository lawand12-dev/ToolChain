---
schema_version: "2.0.0"
id: tech:objection
record_revision: 1
kind: library
name: "Objection.js"
summary: "SQL query builder and ORM for Node.js built on Knex, providing models, relations, eager loading, and transactions."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["javascript", "nodejs", "orm", "sql", "open-source", "typescript"]
maintainer:
  name: "Objection.js contributors"
  type: community
  url: "https://vincit.github.io/objection.js/"
external_ids:
  github_repo: Vincit/objection.js
links:
  official_site: "https://vincit.github.io/objection.js/"
  documentation: "https://vincit.github.io/objection.js/guide/"
  repository: "https://github.com/Vincit/objection.js"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Objection.js is MIT-licensed open source; it runs on top of Knex."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.4.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-08-08'
    - major: '1'
      status: eol
      released_at: '2018-02-14'
      snapshot_path: "knowledge/versions/tech-objection/1.md"
      migration_url: "https://registry.npmjs.org/objection"
    - major: '2'
      status: eol
      released_at: '2019-11-30'
      snapshot_path: "knowledge/versions/tech-objection/2.md"
      migration_url: "https://registry.npmjs.org/objection"
    - major: '3'
      status: unknown
      released_at: '2021-11-09'
    - major: '4'
      status: current
      released_at: '2026-10-16'
fit:
  use_when:
    - {statement: "A Node.js app already uses Knex and wants model classes with relations on top of it.", evidence_ids: ["ev-002"]}
    - {statement: "PostgreSQL or MySQL access needs eager loading and transactions through model classes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team prefers schema-first generated clients or a standalone query builder without a model layer.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Objection builds on Knex, so two layers of API and version compatibility must be managed together.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:knex, relation: works_with, status: conditional, conditions: "Objection.js is built on top of Knex as its query builder and connection layer.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Objection models commonly map to PostgreSQL tables through Knex.", evidence_ids: ["ev-002"]}
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "Objection models execute SQL through Knex with your credentials; use query-builder binding and never string-interpolate user input."
lock_in:
  level: low
  notes: "MIT-licensed layer over Knex; dropping back to Knex queries leaves your SQL portable."
evidence:
  - {id: ev-001, claim: "Objection.js GitHub repository publishes the library under the MIT License.", source_url: "https://github.com/Vincit/objection.js", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Objection.js guide describes models, relations, eager loading, and Knex integration.", source_url: "https://vincit.github.io/objection.js/guide/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.4.6 confirmed via npm registry dist-tag latest for objection = 4.4.6 (npm metadata repository field now points to ditojs/objection, the successor org to the record's Vincit/objection.js link). (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/objection/latest", "source_tier": "tier1_official_primary", "version_scope": "4.4.6", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 4.4.6 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12).", "source_url": "https://www.npmjs.com/package/objection", "source_tier": "tier1_official_primary", "version_scope": "4.4.6", "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:objection: versions.tracked_majors (source: https://registry.npmjs.org/objection).'
    source_url: https://registry.npmjs.org/objection
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:objection: npm registry dependencies of objection@4.4.6: ^8.17.1 (source: https://registry.npmjs.org/objection).'
    source_url: https://registry.npmjs.org/objection
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:objection: npm registry dependencies of objection@4.4.6: ^3.0.1 (source: https://registry.npmjs.org/objection).'
    source_url: https://registry.npmjs.org/objection
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/objection). npm time: major 0 last published 2017-12-24; major 2 first published 2019-08-21; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/objection
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Knex and Objection.js version pairing was not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "objection"
  install_command: "npm install objection knex pg"
  module_formats: ["cjs", "esm"]
  typescript_types: "bundled"
---

# Objection.js

## Overview
Objection.js is an ORM for Node.js built on the Knex query builder. It adds model classes, relation mappings, eager loading with `withGraphFetched`, and transactions while keeping full access to Knex SQL building underneath.

## When to use
- A Node.js app already uses Knex and wants model classes with relations on top of it.
- PostgreSQL or MySQL access needs eager loading and transactions through model classes.

## When to avoid
- Your team prefers schema-first generated clients or a standalone query builder without a model layer.

## Installation and setup
```bash
npm install objection knex pg
```

## Configuration and usage
```javascript
const { Model } = require("objection");

class User extends Model {
  static tableName = "users";
}

const users = await User.query().where("active", true);
```

## Limitations and trade-offs
- Objection builds on Knex, so two layers of API and version compatibility must be managed together.
- Model hooks and relation mappings are runtime conventions; test eager loads against N+1 regressions.

## Security and trust
- Objection models execute SQL through Knex with your credentials; use query-builder binding and never string-interpolate user input.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: "4.4.6"`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Knex and Objection.js version pairing was not verified in this record.
