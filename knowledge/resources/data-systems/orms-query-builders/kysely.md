---
schema_version: 2.0.0
id: tech:kysely
record_revision: 3
kind: library
name: Kysely
aliases:
- kysely-org
summary: Type-safe TypeScript SQL query builder and database client (inspired by Knex) with autocompletion-friendly APIs across Postgres, MySQL, SQLite, and MSSQL dialects.
primary_category: data-systems
subcategory: orms-query-builders
tags:
- open-source
- sql
- orm
- typescript
maintainer:
  name: Kysely Community
  type: community
  url: https://kysely.dev
external_ids:
  npm_package: kysely
  purl: pkg:npm/kysely
  github_repo: kysely-org/kysely
  context7_id: /kysely-org/kysely
links:
  official_site: https://kysely.dev
  documentation: https://kysely.dev/docs/getting-started
  repository: https://github.com/kysely-org/kysely
  changelog: https://github.com/kysely-org/kysely/releases
  security_advisories: https://github.com/kysely-org/kysely/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source library; you bring your own database/driver.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- browser
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Kysely v0.29.9 verified on 2026-12-11 from GitHub releases/latest; MIT confirmed via GitHub license endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.29.9
  lts: null
  tracked_majors:
  - major: '0'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want end-to-end typed SQL (kysely-codegen or manual Database interface) without an ORM's magic, across Node/Deno/Bun/edge runtimes.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need schema migrations, relation loading, and studio tooling out of the box (use Prisma or Drizzle Kit instead).
    evidence_ids:
    - ev-002
  - statement: Your team is non-TypeScript; Kysely's value is its type-level query safety.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Full typed control over generated SQL with zero runtime deps, traded against hand-written types/migrations and no relation API.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:drizzle-orm
  relation: alternative_to
  source_version_range: '>=0.29'
  target_version_range: '>=0.45'
  conditions: Type-safe SQL toolkit alternative; Drizzle bundles schema kit/migrations while Kysely is query-builder-only.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:postgresql
  relation: works_with
  source_version_range: '>=0.29'
  target_version_range: '>=19.0'
  conditions: PostgresDialect with pg Pool is the primary production pairing.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=0.29'
  target_version_range: '>=5.0'
  conditions: Query types are inferred from your Database interface; requires TypeScript for the safety benefits.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 7.3
  permissions_required:
  - network_outbound
  - database_connection
  trust_notes: Kysely parameterizes values but `sql` template fragments are raw SQL — only interpolate trusted fragments; keep credentials in env vars, never in committed config.
evidence:
- id: ev-001
  claim: Kysely v0.29.9 is the latest GitHub release of kysely-org/kysely (2026-11-12) and the repository is MIT-licensed.
  source_url: https://github.com/kysely-org/kysely/releases
  source_tier: tier1_official_primary
  version_scope: 0.29.9
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Kysely docs describe the Database interface pattern, dialects (Postgres/MySQL/SQLite/MSSQL), transactions, and codegen.
  source_url: https://kysely.dev/docs/getting-started
  source_tier: tier1_official_primary
  version_scope: 0.29.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official kysely-org/kysely release v0.29.9 confirms Kysely version 0.29.9."
  source_url: "https://github.com/kysely-org/kysely/releases/tag/v0.29.9"
  source_tier: "tier1_official_primary"
  version_scope: "0.29.9"
  observed_at: "2026-12-15"
unknowns:
- '0.x API stability: minor releases may include breaking type-level changes; pin exact versions and run type tests in CI.'
spec:
  package_ecosystem: npm
  package_name: kysely
  install_command: npm install kysely pg
  module_formats:
  - esm
  - cjs
  runtime_requirements: Node.js, Deno, Bun, browsers, or edge runtimes with a compatible driver
  tree_shakeable: true
  typescript_types: bundled
  zero_dependencies: true
---

# Kysely

## Overview
Kysely is a type-safe TypeScript SQL query builder and database client. You declare a `Database` interface describing your schema, and Kysely autocompletes table/column names and infers result types for every query — without hiding SQL behind an ORM's relation magic. It targets Postgres, MySQL, SQLite, and MSSQL through dialect objects and runs anywhere (Node, Deno, Bun, edge) with zero runtime dependencies.

## When to use
- TypeScript services that want typed, reviewable SQL with transactions and migrations handled separately.
- Edge/serverless backends where a lightweight, dependency-free client matters.
- Teams comfortable owning schema types (via kysely-codegen introspection) in exchange for SQL transparency.

## When to avoid
- Greenfield apps wanting batteries-included migrations + relational API in one tool (use Prisma/Drizzle).
- Non-TypeScript codebases.

## Installation and setup
```bash
npm install kysely@0.29.9 pg
npm install -D kysely-codegen
```

## Configuration and usage
```typescript
import { Kysely, PostgresDialect } from 'kysely'
import { Pool } from 'pg'

interface Database {
  resource: { id: string; name: string; kind: string }
}

const db = new Kysely<Database>({
  dialect: new PostgresDialect({ pool: new Pool({ connectionString: process.env.DATABASE_URL }) }),
})

const rows = await db.selectFrom('resource')
  .select(['id', 'name'])
  .where('kind', '=', 'database_engine')
  .orderBy('name')
  .execute()
```

Generate/refresh the `Database` interface from a live schema with `kysely-codegen`, and define migrations with the migrator API or plain SQL files.

## Limitations and trade-offs
- 0.x versioning: pin exact releases; type-level breaking changes can appear in minors.
- No built-in migrations engine comparable to Prisma Migrate — bring your own (many teams use plain SQL + a migration runner).
- Dialect drivers (pg, mysql2, better-sqlite3) are separate installs.

## Security and trust
- Values are parameterized automatically; treat `sql`` ` fragments as raw SQL — never interpolate user input into them.
- Keep connection strings in environment variables/secret manager, not source.

## Version notes
- `0.29.9` is the latest verified stable release (2026-11-12, observed 2026-12-11).
- Stay on a pinned 0.29.x and re-run type checks on upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.29.9` and `MIT` license | GitHub kysely-org/kysely releases + license | 2026-12-11 |
| `ev-002` | Typed builder, dialects, Database interface, codegen | kysely.dev/docs | 2026-12-11 |

**Unknowns:** 0.x breaking-change cadence — pin versions and type-test upgrades.
