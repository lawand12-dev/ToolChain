---
schema_version: "2.0.0"
id: "tech:prisma"
record_revision: 2
kind: "library"
name: "Prisma ORM"
aliases: ["prisma", "@prisma/client"]
summary: "Schema-first TypeScript ORM featuring declarative Prisma Schema Language, generated type-safe client queries, and automated SQL migrations."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: ["open-source", "typescript", "sql", "postgresql", "sqlite", "mysql"]
maintainer:
  name: "Prisma Data Inc."
  type: "company"
  url: "https://www.prisma.io"
external_ids:
  npm_package: "prisma"
  purl: "pkg:npm/prisma"
  github_repo: "prisma/prisma"
  context7_id: "/prisma/prisma"
links:
  official_site: "https://www.prisma.io"
  documentation: "https://www.prisma.io/docs"
  repository: "https://github.com/prisma/prisma"
  changelog: "https://github.com/prisma/prisma/releases"
  security_advisories: "https://github.com/prisma/prisma/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source ORM and Migrate CLI; optional paid hosted Accelerate/Pulse services."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "edge"]
languages: ["TypeScript", "JavaScript", "SQL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Major v7 series active with driver adapters and TypeScript client improvements."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "7.10.1"
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: "2026-10-19"
      eol_at: null
      snapshot_path: null
      migration_url: "https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7"
    - major: "6"
      status: "maintenance"
      released_at: "2024-12-03"
      eol_at: null
      snapshot_path: "knowledge/versions/tech-prisma/6.md"
      migration_url: "https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7"
fit:
  use_when:
    - statement: "Your team wants a declarative schema file (schema.prisma), visual data studio, and automated migration diffs across PostgreSQL, MySQL, or SQLite."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You write complex analytical SQL (CTEs, window functions, lateral joins) routinely and prefer writing SQL-like queries directly in TypeScript (compare Drizzle ORM)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Code-generated client improves CRUD ergonomics while adding a mandatory `prisma generate` build step."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:drizzle-orm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Prisma's declarative PSL workflow vs Drizzle's zero-codegen SQL-like TypeScript builder."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=13"
    conditions: "First-class PostgreSQL provider and driver adapters."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:sqlite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prisma ORM supports SQLite as a database provider alongside PostgreSQL."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:mysql2
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 6.8
  permissions_required: ["database_credentials"]
  trust_notes: "Parameterized queries prevent SQL injection by default; audit `$queryRawUnsafe` calls strictly."
evidence:
  - id: "ev-001"
    claim: "GitHub release 7.10.1 published 2026-10-19 fixing nested $transaction option mutation and shadow DB safeguards."
    source_url: "https://github.com/prisma/orm/releases/tag/7.10.1"
    source_tier: "tier1_official_primary"
    version_scope: "7.10.1"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official docs document Prisma Schema Language, Prisma Client generation, and Prisma Migrate."
    source_url: "https://www.prisma.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Prisma getting-started documentation walks through setting up Prisma ORM and querying a database."
    source_url: "https://www.prisma.io/docs/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Prisma release history documents versioned releases and changes for the prisma/prisma repository."
    source_url: "https://github.com/prisma/prisma/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "prisma@7.10.1 (official prisma packages/cli/package.json at tag 7.10.1) depends on mysql2 3.24.4; release 7.10.1 published 2026-10-19."
    source_url: https://github.com/prisma/prisma/blob/7.10.1/packages/cli/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact cold-start delta between Prisma v7 driver adapters and Drizzle ORM depends on target runtime and schema size."
spec:
  package_ecosystem: "npm"
  package_name: "prisma"
  install_command: "npm install @prisma/client && npm install -D prisma"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Node.js >= 20 or supported edge driver adapters"
  tree_shakeable: false
  typescript_types: "bundled"
  zero_dependencies: false
---

# Prisma ORM

## Overview
Prisma ORM is an Apache-2.0 TypeScript ORM centered on a declarative schema file (`schema.prisma`), a generated type-safe query client, and SQL migration management via Prisma Migrate.

## When to use
- Application teams prioritizing intuitive relational CRUD ergonomics, schema visualization, and structured migration workflows.

## When to avoid
- SQL-heavy workloads relying heavily on custom PostgreSQL extensions, CTEs, or zero-codegen edge bundles.

## Installation and setup
```bash
npm install @prisma/client && npm install -D prisma
npx prisma init
```

## Configuration and usage
```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Limitations and trade-offs
- Requires running `prisma generate` whenever `schema.prisma` changes.

## Security and trust
- Never pass unvalidated input to `$queryRawUnsafe`; upgrade past `7.10.1` for nested transaction option safety and shadow-DB protection.

## Version notes
- `7.10.1` released 2026-10-19.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `7.10.1` fixes & Apache-2.0 | GitHub release | 2026-12-01 |
| `ev-002` | Schema, client, Migrate docs | prisma.io/docs | 2026-12-01 |
| `ev-003` | Prisma getting started setup | Prisma getting started | 2026-12-11 |
| `ev-004` | prisma/prisma release history | Prisma releases | 2026-12-11 |

**Unknowns:** Cold-start benchmarks vary across runtimes and adapter configurations.
