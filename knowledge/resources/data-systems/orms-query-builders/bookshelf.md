---
schema_version: "2.0.0"
id: tech:bookshelf
record_revision: 1
kind: library
name: "Bookshelf.js"
aliases: ["Bookshelf"]
summary: "JavaScript ORM for Node.js built on Knex, providing models, relations, and plugins over PostgreSQL, MySQL, and SQLite."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["javascript", "nodejs", "orm", "sql", "open-source"]
maintainer:
  name: "Bookshelf contributors"
  type: community
  url: "https://bookshelfjs.org"
external_ids:
  github_repo: bookshelf/bookshelf
links:
  official_site: "https://bookshelfjs.org/"
  documentation: null
  repository: "https://github.com/bookshelf/bookshelf"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Bookshelf.js is MIT-licensed open source."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "SQL"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Bookshelf.js is in maintenance mode with slow releases; new projects should evaluate actively developed alternatives before adopting."
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2013-04-26"
    - major: '1'
      status: current
      released_at: "2019-09-13"
fit:
  use_when:
    - {statement: "An existing Node.js codebase already uses Bookshelf models and needs continued support on Knex-backed SQL databases.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs Backbone-style models and relations over PostgreSQL, MySQL, or SQLite today.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new project and can choose an actively developed ORM with stronger release cadence and typing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Maintenance-mode status means fixes and Node.js compatibility updates arrive slowly; budget for eventual migration in planning.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:knex, relation: works_with, status: conditional, conditions: "Bookshelf is built on top of the Knex query builder for SQL execution and migrations.", evidence_ids: ["ev-002"]}
  - {target_id: tech:prisma, relation: alternative_to, status: conditional, conditions: "Both are JavaScript ORMs; Bookshelf is model-based on Knex while Prisma generates a typed client from a schema.", evidence_ids: ["ev-002"]}
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "Bookshelf compiles queries through Knex; use parameterized bindings and never interpolate user input into raw where clauses."
lock_in:
  level: medium
  notes: "MIT-licensed library, but relation and plugin conventions permeate data-access code and active development is limited."
evidence:
  - {id: ev-001, claim: "Bookshelf.js GitHub repository publishes the ORM under the MIT License.", source_url: "https://github.com/bookshelf/bookshelf", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Bookshelf.js documentation describes models, relations, and configuration on top of Knex.", source_url: "https://bookshelfjs.org/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms bookshelf/bookshelf latest stable version 1.2.0 (accessed 2026-12-12).","source_url":"https://github.com/bookshelf/bookshelf/releases/tag/1.2.0","source_tier":"tier2_registry_advisory","version_scope":"1.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bookshelf: versions.tracked_majors (source: https://registry.npmjs.org/bookshelf).'
    source_url: https://registry.npmjs.org/bookshelf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:bookshelf: npm registry dependencies of bookshelf@1.2.0: ^4.17.15 (source: https://registry.npmjs.org/bookshelf).'
    source_url: https://registry.npmjs.org/bookshelf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Bookshelf maintenance cadence and supported Node.js versions were not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "bookshelf"
  install_command: "npm install bookshelf knex pg"
  module_formats: ["cjs"]
  typescript_types: "definitely_typed"
---

# Bookshelf.js

## Overview
Bookshelf.js is a JavaScript ORM for Node.js built on the Knex query builder. It adds models with relations, lifecycle events, and plugins on top of Knex SQL execution for PostgreSQL, MySQL, and SQLite.

## When to use
- An existing Node.js codebase already uses Bookshelf models and needs continued support on Knex-backed SQL databases.
- Your team needs Backbone-style models and relations over PostgreSQL, MySQL, or SQLite today.

## When to avoid
- You are starting a new project and can choose an actively developed ORM with stronger release cadence and typing.

## Installation and setup
```bash
npm install bookshelf knex pg
```

## Configuration and usage
```javascript
const knex = require("knex")({ client: "pg", connection: process.env.DATABASE_URL });
const bookshelf = require("bookshelf")(knex);

const User = bookshelf.model("User", { tableName: "users" });
const user = await User.forge({ email: "ada@example.com" }).fetch();
```

## Limitations and trade-offs
- Maintenance-mode status means fixes and Node.js compatibility updates arrive slowly; budget for eventual migration in planning.
- Relation loading and plugins add implicit query behavior that needs the same N+1 discipline as any ORM.

## Security and trust
- Bookshelf compiles queries through Knex; use parameterized bindings and never interpolate user input into raw where clauses.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Project is in maintenance mode; confirm release activity before committing new work to it.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Bookshelf maintenance cadence and supported Node.js versions were not verified in this record.
