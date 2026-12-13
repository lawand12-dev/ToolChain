---
schema_version: "2.0.0"
id: tech:sequelize
record_revision: 1
kind: library
name: "Sequelize"
summary: "Promise-based SQL ORM for Node.js supporting PostgreSQL, MySQL, MariaDB, SQLite, and MSSQL with models, associations, and migrations."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "javascript", "nodejs", "sql", "open-source"]
maintainer:
  name: "Sequelize contributors"
  type: community
  url: "https://sequelize.org"
external_ids:
  context7_id: "/sequelize/sequelize"
  github_repo: sequelize/sequelize
  npm_package: sequelize
links:
  official_site: "https://sequelize.org"
  documentation: "https://sequelize.org/docs/"
  repository: "https://github.com/sequelize/sequelize"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Sequelize is MIT-licensed open source; database servers and drivers are separate."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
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
  latest_stable: "6.37.8"
  lts: null
  tracked_majors: [{"major": "6", "status": "current", "released_at": "2019-06-12"}]
fit:
  use_when:
    - {statement: "A Node.js service wants a mature Promise-based ORM with model associations and migrations.", evidence_ids: ["ev-002"]}
    - {statement: "You need one ORM across multiple SQL dialects with an existing Sequelize codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer SQL-like typed query builders or edge-first runtimes without Node database drivers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dialect differences leak through abstractions; validate queries and migrations on your target database.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Sequelize connects to PostgreSQL through the pg driver.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: works_with, status: conditional, conditions: "Sequelize supports SQLite for local development and embedded applications.", evidence_ids: ["ev-002"]}
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:moment
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:uuid
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:validator
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "Sequelize parameterizes queries by default; avoid raw string interpolation and audit hooks that inject behavior."
lock_in:
  level: low
  notes: "MIT-licensed library with portable models and migrations."
evidence:
  - {id: ev-001, claim: "Sequelize GitHub repository publishes the ORM under the MIT License.", source_url: "https://github.com/sequelize/sequelize", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Sequelize documentation describes models, associations, transactions, and migrations for Node.js.", source_url: "https://sequelize.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms sequelize latest stable version 6.37.8 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/sequelize","source_tier":"tier2_registry_advisory","version_scope":"6.37.8","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/sequelize", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:sequelize: npm registry dependencies of sequelize@6.37.8: ^4.3.4 (source: https://registry.npmjs.org/sequelize).'
    source_url: https://registry.npmjs.org/sequelize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:sequelize: npm registry dependencies of sequelize@6.37.8: ^4.17.21 (source: https://registry.npmjs.org/sequelize).'
    source_url: https://registry.npmjs.org/sequelize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:moment for tech:sequelize: npm registry dependencies of sequelize@6.37.8: ^2.29.4 (source: https://registry.npmjs.org/sequelize).'
    source_url: https://registry.npmjs.org/sequelize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:sequelize: npm registry dependencies of sequelize@6.37.8: ^7.5.4 (source: https://registry.npmjs.org/sequelize).'
    source_url: https://registry.npmjs.org/sequelize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:uuid for tech:sequelize: npm registry dependencies of sequelize@6.37.8: ^8.3.2 (source: https://registry.npmjs.org/sequelize).'
    source_url: https://registry.npmjs.org/sequelize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:validator for tech:sequelize: npm registry dependencies of sequelize@6.37.8: ^13.9.0 (source: https://registry.npmjs.org/sequelize).'
    source_url: https://registry.npmjs.org/sequelize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Sequelize v7 release status and breaking changes were not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "sequelize"
  install_command: "npm install sequelize"
  module_formats: ["cjs"]
  runtime_requirements: "Node.js and a dialect driver (pg, mysql2, sqlite3, or tedious)"
  typescript_types: "bundled"
---

# Sequelize

## Overview
Sequelize is a Promise-based ORM for Node.js that maps tables to models across PostgreSQL, MySQL, MariaDB, SQLite, and MSSQL. It provides querying, associations, transactions, and migrations.

## When to use
- A Node.js service wants a mature Promise-based ORM with model associations and migrations.
- You need one ORM across multiple SQL dialects with an existing Sequelize codebase.

## When to avoid
- You prefer SQL-like typed query builders or edge-first runtimes without Node database drivers.

## Installation and setup
```bash
npm install sequelize pg pg-hstore
```

## Configuration and usage
```javascript
const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(process.env.DATABASE_URL);
```

## Limitations and trade-offs
- Dialect differences leak through abstractions; validate queries and migrations on your target database.
- Model hooks and magic options require discipline to keep behavior predictable in large codebases.

## Security and trust
- Sequelize parameterizes queries by default; avoid raw string interpolation and audit hooks that inject behavior.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Sequelize v7 release status and breaking changes were not verified in this record.
