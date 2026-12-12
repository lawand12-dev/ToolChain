---
schema_version: 2.0.0
id: tech:drizzle-orm
record_revision: 3
kind: library
name: Drizzle ORM
aliases:
  - drizzle
summary: Headless TypeScript SQL ORM and query builder mirroring SQL syntax with zero native query engine binary and edge-runtime compatibility.
primary_category: data-systems
subcategory: orms-query-builders
tags:
  - open-source
  - typescript
  - sql
  - edge-compatible
  - postgresql
  - sqlite
  - mysql
maintainer:
  name: Drizzle Team
  type: company
  url: https://orm.drizzle.team
external_ids:
  context7_id: /drizzle-team/drizzle-orm
  npm_package: drizzle-orm
  purl: pkg:npm/drizzle-orm
  github_repo: drizzle-team/drizzle-orm
links:
  official_site: https://orm.drizzle.team
  documentation: https://orm.drizzle.team/docs/overview
  repository: https://github.com/drizzle-team/drizzle-orm
  changelog: https://github.com/drizzle-team/drizzle-orm/releases
  security_advisories: https://github.com/drizzle-team/drizzle-orm/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source library and migration CLI (drizzle-kit).
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
  - edge
languages:
  - TypeScript
  - SQL
software_status:
  state: active
  replaced_by: null
  note: Pre-1.0 SemVer (0.x) with frequent releases; verify minor release notes before upgrading.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.45.4
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2021-09-09"}]
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2021-09-09"}]
fit:
  use_when:
    - statement: You want type-safe TypeScript SQL queries with minimal bundle size and edge/serverless runtime support.
      evidence_ids:
        - ev-002
    - statement: Your team knows SQL and wants generated queries to remain transparent and predictable.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your backend is not TypeScript or JavaScript.
      evidence_ids:
        - ev-002
    - statement: Your team requires a declarative schema DSL with an integrated managed data platform.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Pre-1.0 release cadence means minor 0.x bumps occasionally require small API adjustments.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:postgresql
    relation: works_with
    source_version_range: '>=0.30'
    target_version_range: '>=13'
    conditions: Supports node-postgres, postgres.js, Neon, and PGlite drivers.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:supabase
    relation: works_with
    source_version_range: '>=0.30'
    target_version_range: null
    conditions: Connects directly to Supabase Postgres via postgres.js or Supavisor pooler.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:sqlite
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Drizzle ORM supports SQLite dialects alongside PostgreSQL and MySQL.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - database_credentials
  trust_notes: Parameterized queries prevent SQL injection by default; audit raw sql.raw() usage carefully.
evidence:
  - id: ev-001
    claim: drizzle-orm is published under Apache-2.0 on GitHub.
    source_url: https://github.com/drizzle-team/drizzle-orm/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Official docs confirm zero-binary SQL-like TypeScript API supporting PostgreSQL, MySQL, and SQLite.
    source_url: https://orm.drizzle.team/docs/overview
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Official Drizzle documentation explains declaring SQL schemas in TypeScript for supported dialects.
    source_url: https://orm.drizzle.team/docs/sql-schema-declaration
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official Drizzle PostgreSQL guide documents connecting Drizzle ORM and Drizzle Kit to a PostgreSQL database.
    source_url: https://orm.drizzle.team/docs/get-started-postgresql
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/drizzle-orm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/drizzle-orm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Exact stable 1.0.0 GA release date is unverified in this revision.
spec:
  package_ecosystem: npm
  package_name: drizzle-orm
  install_command: npm install drizzle-orm && npm install -D drizzle-kit
  module_formats:
    - esm
    - cjs
  runtime_requirements: Node.js >= 18, Bun, Deno, or Cloudflare Workers
  tree_shakeable: true
  typescript_types: bundled
  zero_dependencies: true
---

# Drizzle ORM

## Overview
Drizzle ORM is a headless TypeScript SQL query builder and ORM that defines schemas in TypeScript and compiles directly to parameterized SQL with zero native binary dependencies.

## When to use
- TypeScript services running in serverless or edge isolates where cold-start size matters.
- Teams wanting direct SQL expressiveness paired with compile-time TypeScript inference.

## When to avoid
- Non-JS/TS services or teams deeply invested in Prisma Schema Language tooling.

## Installation and setup
```bash
npm install drizzle-orm pg
npm install -D drizzle-kit @types/pg
```

## Configuration and usage
```typescript
import { pgTable, serial, text } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/node-postgres";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
});
```

## Limitations and trade-offs
- Pre-1.0 versioning requires reviewing changelogs on minor upgrades.
- Keep `drizzle-orm` and `drizzle-kit` versions aligned to prevent migration generator drift.

## Security and trust
- Parameterizes query bindings automatically; audit any `sql.raw()` interpolations strictly.
- Monitor advisories via OSV (`pkg:npm/drizzle-orm`).

## Version notes
- Currently `0.x`; verify peer driver compatibility when upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license | GitHub LICENSE | 2026-12-01 |
| `ev-002` | Supported dialects and runtimes | Drizzle docs overview | 2026-12-01 |
| `ev-003` | TypeScript schema declaration | Drizzle schema docs | 2026-12-11 |
| `ev-004` | PostgreSQL connection setup | Drizzle PostgreSQL guide | 2026-12-11 |

**Unknowns:** Exact 1.0.0 GA release date is unverified.
