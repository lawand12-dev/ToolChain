---
schema_version: "2.0.0"
id: tech:knex
record_revision: 1
kind: library
name: "Knex.js"
summary: "Flexible SQL query builder for Node.js with schema builder, migrations, and transactions across major relational databases."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["sql", "javascript", "nodejs", "orm", "open-source"]
maintainer:
  name: "Knex.js contributors"
  type: community
  url: "https://knexjs.org"
external_ids:
  context7_id: "/knex/knex"
  github_repo: knex/knex
  npm_package: knex
links:
  official_site: "https://knexjs.org"
  documentation: "https://knexjs.org/guide/"
  repository: "https://github.com/knex/knex"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Knex.js is MIT-licensed open source; database servers and drivers are separate."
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
  latest_stable: "3.3.0"
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-10-06"}]
  lts: null
fit:
  use_when:
    - {statement: "You want a dialect-portable SQL builder without full ORM entity mapping.", evidence_ids: ["ev-002"]}
    - {statement: "Existing Node.js services need migrations and transactions with close-to-SQL query control.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want compile-time typed, schema-aware queries generated from SQL or a full entity ORM.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Knex builds SQL at runtime, so query safety depends on using its parameter binding consistently.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Knex targets PostgreSQL through the pg driver.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: works_with, status: conditional, conditions: "Knex targets SQLite through sqlite3 or better-sqlite3 drivers.", evidence_ids: ["ev-002"]}
  - target_id: tech:colorette
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "Always use parameter binding (query methods or knex.raw with bindings); never interpolate untrusted input into raw SQL."
lock_in:
  level: low
  notes: "MIT-licensed query builder with portable SQL generation."
evidence:
  - {id: ev-001, claim: "Knex.js GitHub repository publishes the query builder under the MIT License.", source_url: "https://github.com/knex/knex", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Knex.js guide describes the query builder, schema builder, migrations, and dialect support.", source_url: "https://knexjs.org/guide/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms knex latest stable version 3.3.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/knex","source_tier":"tier2_registry_advisory","version_scope":"3.3.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/knex", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/knex", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:colorette for tech:knex: npm registry dependencies of knex@3.3.0: 2.0.19 (source: https://registry.npmjs.org/knex).'
    source_url: https://registry.npmjs.org/knex
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:knex: npm registry dependencies of knex@3.3.0: ^10.0.0 (source: https://registry.npmjs.org/knex).'
    source_url: https://registry.npmjs.org/knex
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:knex: npm registry dependencies of knex@3.3.0: 4.3.4 (source: https://registry.npmjs.org/knex).'
    source_url: https://registry.npmjs.org/knex
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:knex: npm registry dependencies of knex@3.3.0: ^4.18.1 (source: https://registry.npmjs.org/knex).'
    source_url: https://registry.npmjs.org/knex
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Knex ESM support status and dialect edge cases were not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "knex"
  install_command: "npm install knex"
  module_formats: ["cjs"]
  runtime_requirements: "Node.js and a database driver (pg, mysql2, sqlite3, or better-sqlite3)"
  typescript_types: "definitely_typed"
---

# Knex.js

## Overview
Knex.js is a SQL query builder for Node.js that generates SQL across PostgreSQL, MySQL, MariaDB, SQLite, and MSSQL. A schema builder, migrations, and transactions sit on top of the fluent query API.

## When to use
- You want a dialect-portable SQL builder without full ORM entity mapping.
- Existing Node.js services need migrations and transactions with close-to-SQL query control.

## When to avoid
- You want compile-time typed, schema-aware queries generated from SQL or a full entity ORM.

## Installation and setup
```bash
npm install knex pg
```

## Configuration and usage
```javascript
const knex = require("knex")({ client: "pg", connection: process.env.DATABASE_URL });
const rows = await knex("users").select("*").where("active", true);
```

## Limitations and trade-offs
- Knex builds SQL at runtime, so query safety depends on using its parameter binding consistently.
- Dialect quirks still surface in migrations and DDL; test against every target database.

## Security and trust
- Always use parameter binding (query methods or knex.raw with bindings); never interpolate untrusted input into raw SQL.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official guide | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Knex ESM support status and dialect edge cases were not verified in this record.
