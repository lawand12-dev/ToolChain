---
schema_version: "2.0.0"
id: tech:typeorm
record_revision: 1
kind: library
name: "TypeORM"
summary: "TypeScript and JavaScript ORM supporting DataMapper and Active Record patterns across SQL and MongoDB databases."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "typescript", "javascript", "sql", "open-source", "nodejs"]
maintainer:
  name: "TypeORM contributors"
  type: community
  url: "https://typeorm.io"
external_ids:
  context7_id: "/typeorm/typeorm"
  github_repo: typeorm/typeorm
  npm_package: typeorm
links:
  official_site: "https://typeorm.io"
  documentation: null
  repository: "https://github.com/typeorm/typeorm"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "TypeORM is MIT-licensed open source; database servers and drivers are separate."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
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
  latest_stable: "1.1.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2016-04-19"
    - major: '1'
      status: current
      released_at: "2026-05-19"
fit:
  use_when:
    - {statement: "A TypeScript codebase wants entity classes, repositories, and migrations managed in one ORM.", evidence_ids: ["ev-002"]}
    - {statement: "You need one ORM API across several relational databases in a Node.js service.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need edge-runtime compatibility with zero native dependencies or SQL-mirroring query syntax.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Decorator/entity configuration and connection options add framework surface area to evaluate per project.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "TypeORM connects to PostgreSQL through the pg driver.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: works_with, status: conditional, conditions: "TypeORM supports MySQL and MariaDB through their respective drivers.", evidence_ids: ["ev-002"]}
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dedent
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "Never enable synchronize in production; use migrations and parameterized queries to avoid unsafe schema or query changes."
lock_in:
  level: low
  notes: "MIT-licensed library; entities and migrations are ordinary project source."
evidence:
  - {id: ev-001, claim: "TypeORM GitHub repository publishes the ORM under the MIT License.", source_url: "https://github.com/typeorm/typeorm", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official TypeORM documentation covers entities, repositories, DataSource configuration, and migrations.", source_url: "https://typeorm.io/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms typeorm latest stable version 1.1.4 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/typeorm","source_tier":"tier2_registry_advisory","version_scope":"1.1.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:typeorm: versions.tracked_majors (source: https://registry.npmjs.org/typeorm).'
    source_url: https://registry.npmjs.org/typeorm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:dayjs for tech:typeorm: npm registry dependencies of typeorm@1.1.4: ^1.11.23 (source: https://registry.npmjs.org/typeorm).'
    source_url: https://registry.npmjs.org/typeorm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:typeorm: npm registry dependencies of typeorm@1.1.4: ^4.4.3 (source: https://registry.npmjs.org/typeorm).'
    source_url: https://registry.npmjs.org/typeorm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:dedent for tech:typeorm: npm registry dependencies of typeorm@1.1.4: ^1.7.2 (source: https://registry.npmjs.org/typeorm).'
    source_url: https://registry.npmjs.org/typeorm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:typeorm: npm registry dependencies of typeorm@1.1.4: ^2.9.1 (source: https://registry.npmjs.org/typeorm).'
    source_url: https://registry.npmjs.org/typeorm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:typeorm: npm registry dependencies of typeorm@1.1.4: ^18.2.0 (source: https://registry.npmjs.org/typeorm).'
    source_url: https://registry.npmjs.org/typeorm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "TypeORM experimental features and driver-specific behavior were not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "typeorm"
  install_command: "npm install typeorm reflect-metadata"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Node.js and a database driver for the target database (for example pg for PostgreSQL)"
  typescript_types: "bundled"
---

# TypeORM

## Overview
TypeORM is an ORM for TypeScript and JavaScript applications that maps database tables to classes using Data Mapper or Active Record patterns. It supports multiple SQL databases and MongoDB through drivers.

## When to use
- A TypeScript codebase wants entity classes, repositories, and migrations managed in one ORM.
- You need one ORM API across several relational databases in a Node.js service.

## When to avoid
- You need edge-runtime compatibility with zero native dependencies or SQL-mirroring query syntax.

## Installation and setup
```bash
npm install typeorm reflect-metadata pg
```

## Configuration and usage
```typescript
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  entities: [],
  synchronize: false,
});
```

## Limitations and trade-offs
- Decorator/entity configuration and connection options add framework surface area to evaluate per project.
- Migration generation can require careful review on complex schemas; validate against real databases in CI.

## Security and trust
- Never enable synchronize in production; use migrations and parameterized queries to avoid unsafe schema or query changes.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. TypeORM experimental features and driver-specific behavior were not verified in this record.
