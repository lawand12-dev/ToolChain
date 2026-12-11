---
schema_version: 2.0.0
id: tech:mikro-orm
record_revision: 1
kind: library
name: MikroORM
aliases:
- '@mikro-orm/core'
summary: TypeScript ORM for SQL and MongoDB with Unit of Work, identity map, data mappers, migrations, and support for PostgreSQL, MySQL, MariaDB, and SQLite.
primary_category: data-systems
subcategory: orms-query-builders
tags:
- open-source
- typescript
- orm
- sql
- postgresql
- mysql
- sqlite
maintainer:
  name: MikroORM Contributors
  type: community
  url: https://mikro-orm.io
external_ids:
  npm_package: '@mikro-orm/core'
  purl: pkg:npm/%40mikro-orm/core
  github_repo: mikro-orm/mikro-orm
  context7_id: /mikro-orm/mikro-orm
links:
  official_site: https://mikro-orm.io
  documentation: https://mikro-orm.io/docs/quick-start
  repository: https://github.com/mikro-orm/mikro-orm
  changelog: https://github.com/mikro-orm/mikro-orm/releases
  security_advisories: https://github.com/mikro-orm/mikro-orm/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source ORM; database servers are separate.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Actively maintained; v7.2.13 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 7.2.13
  lts: null
  tracked_majors:
  - major: '7'
    status: current
    released_at: '2026-11-27'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want a full ORM with Unit of Work, identity map, and migrations in TypeScript across PostgreSQL, MySQL, or SQLite.
    evidence_ids:
    - ev-002
  - statement: You prefer data-mapper entities with explicit repositories over query-builder-first libraries.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want schema-first SQL generation with minimal runtime magic; consider Drizzle or Kysely instead.
    evidence_ids:
    - ev-002
  - statement: Your stack is Python or Go; MikroORM is a TypeScript/Node library.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Complete ORM semantics and migration tooling at the cost of more concepts (identity map, unit of work, entity discovery) than a query builder.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:postgresql
  relation: works_with
  source_version_range: '>=7.2'
  target_version_range: null
  conditions: MikroORM's PostgreSQL driver connects applications to PostgreSQL databases.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:prisma
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Prisma is the schema-first alternative when generated client ergonomics matter more than Unit-of-Work semantics.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:drizzle-orm
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Drizzle ORM is the SQL-first alternative when explicit queries matter more than ORM identity semantics.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: MikroORM runs in your process and connects with your database credentials; keep connection strings in environment variables and review generated SQL for untrusted input paths.
evidence:
- id: ev-001
  claim: MikroORM v7.2.13 is published on GitHub by mikro-orm under the MIT License.
  source_url: https://github.com/mikro-orm/mikro-orm/releases/tag/v7.2.13
  source_tier: tier1_official_primary
  version_scope: 7.2.13
  observed_at: '2026-12-11'
- id: ev-002
  claim: MikroORM documentation describes a TypeScript ORM for SQL and MongoDB with Unit of Work, identity map, and migrations.
  source_url: https://mikro-orm.io
  source_tier: tier1_official_primary
  version_scope: 7.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The MikroORM quick-start shows configuring MikroORM.init with entities and a database connection.
  source_url: https://mikro-orm.io/docs/quick-start
  source_tier: tier1_official_primary
  version_scope: 7.x
  observed_at: '2026-12-11'
unknowns:
- Whether every @mikro-orm/* driver package publishes the identical 7.2.13 version should be confirmed on npm for the driver you install.
spec:
  package_ecosystem: npm
  package_name: '@mikro-orm/core'
  install_command: npm install @mikro-orm/core@7.2.13 @mikro-orm/postgresql@7.2.13
  module_formats:
  - esm
  - cjs
  runtime_requirements: Node.js with a supported database driver package (@mikro-orm/postgresql, mysql, sqlite, or mongodb)
  tree_shakeable: true
  typescript_types: bundled
  zero_dependencies: false
---


# MikroORM

## Overview
MikroORM is an MIT-licensed TypeScript ORM supporting PostgreSQL, MySQL, MariaDB, SQLite, and MongoDB through per-database driver packages. It implements Unit of Work and an identity map, generates migrations from entity metadata, and offers both decorator-based entities and programmatic entity definitions.

## When to use
- TypeScript services needing a complete ORM: entities, repositories, transactions, and migrations in one library.
- Domains where identity-map and change-tracking semantics simplify business logic.
- Multi-database codebases that want one ORM API across SQL dialects.

## When to avoid
- Teams preferring explicit SQL-first query builders (Drizzle, Kysely) over ORM entity state management.
- Edge runtimes without Node.js database drivers; check driver support for your runtime first.

## Installation and setup
Install the core package plus the driver for your database at matching versions:

```bash
npm install @mikro-orm/core@7.2.13 @mikro-orm/postgresql@7.2.13
```

## Configuration and usage
Define an entity programmatically and initialize MikroORM with a PostgreSQL connection string from the environment:

```typescript
import { MikroORM, defineEntity, p } from '@mikro-orm/core';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';

const User = defineEntity({
  name: 'User',
  properties: {
    id: p.id(),
    email: p.string().unique(),
    createdAt: p.datetime().default('now()'),
  },
});

const orm = await MikroORM.init({
  driver: PostgreSqlDriver,
  entities: [User],
  clientUrl: process.env.DATABASE_URL,
  dbName: 'app',
});
```
Use the EntityManager with an identity map inside a request scope:
```typescript
const user = orm.em.create(User, { email: 'dev@example.com' });
await orm.em.flush();
const found = await orm.em.findOne(User, { email: 'dev@example.com' });
console.log(found?.id);
```

## Limitations and trade-offs
- Unit-of-Work flushing can surprise developers used to executing SQL directly; inspect generated queries while learning.
- Entity discovery and driver loading differ per environment (tsx, compiled Node, test runners); keep config explicit.
- Migrations are generated from metadata diffs; review every generated migration before applying it.

## Security and trust
- Read `DATABASE_URL` from the environment; never hard-code production credentials in source.
- MikroORM parameterizes queries, but raw `em.getConnection().execute()` calls with string interpolation remain your responsibility.

## Version notes
- `v7.2.13` is the latest verified stable release as of 2026-12-11 (published 2026-11-27).
- Keep `@mikro-orm/core` and your driver package (`@mikro-orm/postgresql`, `@mikro-orm/mysql`, etc.) on the same version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MikroORM v7.2.13 is published on GitHub by mikro-orm under the MIT License. | https://github.com/mikro-orm/mikro-orm/releases/tag/v7.2.13 | 2026-12-11 |
| `ev-002` | MikroORM documentation describes a TypeScript ORM for SQL and MongoDB with Unit of Work, identity map, and migrations. | https://mikro-orm.io | 2026-12-11 |
| `ev-003` | The MikroORM quick-start shows configuring MikroORM.init with entities and a database connection. | https://mikro-orm.io/docs/quick-start | 2026-12-11 |

**Unknowns:** Whether every @mikro-orm/* driver package publishes the identical 7.2.13 version should be confirmed on npm for the driver you install.
