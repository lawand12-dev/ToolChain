---
schema_version: "2.0.0"
id: "tech:postgraphile"
record_revision: 2
kind: "library"
name: "PostGraphile"
aliases: ["PostGraphile (Graphile)"]
summary: "PostGraphile instantly turns a PostgreSQL database schema into a GraphQL API with joins, mutations, subscriptions, and plugin extensibility."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "typescript", "javascript", "graphql", "postgresql", "sql", "api-first"]
maintainer: {name: "Graphile", type: "community", url: "https://www.graphile.org"}
external_ids: {npm_package: "postgraphile", purl: "pkg:npm/postgraphile", github_repo: "graphile/postgraphile"}
links: {official_site: "https://www.graphile.org", documentation: "https://www.graphile.org/postgraphile/", repository: "https://github.com/graphile/postgraphile", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.3.0"
  lts: null
  tracked_majors:
    - major: '4'
      status: unknown
      released_at: "2018-10-02"
    - major: '5'
      status: current
      released_at: "2026-03-24"
fit:
  use_when:
    - {statement: "You have a PostgreSQL schema and want an instant GraphQL API with Relay-style connections and mutations.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants PostgreSQL row-level security and SQL functions to drive API authorization and business logic.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your data layer is not PostgreSQL; PostGraphile introspects Postgres schemas specifically.", evidence_ids: ["ev-002"]}
    - {statement: "You need hand-designed GraphQL resolvers with custom orchestration more than schema-derived CRUD/joins.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PostGraphile derives a rich GraphQL API from Postgres for free, but authorization must be modelled in SQL (RLS/functions) rather than resolvers.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "requires", status: "verified", conditions: "PostGraphile requires a PostgreSQL database whose schema it introspects.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:graphql", relation: "works_with", status: "verified", conditions: "PostGraphile serves the GraphQL type system and query language over the database schema.", evidence_ids: ["ev-002"]}
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jsonwebtoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["database_access"]
  trust_notes: "PostGraphile runs with database credentials and reflects schemas as APIs; connect with least-privilege roles and rely on PostgreSQL row-level security for authorization."
evidence:
  - {id: "ev-001", claim: "PostGraphile is distributed under the MIT License in the graphile/postgraphile repository on GitHub.", source_url: "https://github.com/graphile/postgraphile/blob/main/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PostGraphile (Graphile) documentation covers running it against PostgreSQL, schemas, plugins, and GraphQL API generation.", source_url: "https://www.graphile.org/postgraphile/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official graphile/postgraphile release postgraphile@5.3.0 confirms latest stable version 5.3.0 of postgraphile.", source_url: "https://github.com/graphile/postgraphile/releases/tag/postgraphile@5.3.0", source_tier: "tier1_official_primary", version_scope: "5.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official graphile/postgraphile releases page publishes the 5.x release history used for tracked majors of postgraphile."
    source_url: "https://github.com/graphile/postgraphile/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official postgraphile/postgraphile/package.json in graphile/postgraphile at tag postgraphile@5.3.0 lists @types/node 22.x || 24.x || 26.x as a dependency of postgraphile."
    source_url: "https://github.com/graphile/postgraphile/blob/postgraphile@5.3.0/postgraphile/postgraphile/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.3.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official postgraphile/postgraphile/package.json in graphile/postgraphile at tag postgraphile@5.3.0 lists debug ^4.4.3 as a dependency of postgraphile."
    source_url: "https://github.com/graphile/postgraphile/blob/postgraphile@5.3.0/postgraphile/postgraphile/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.3.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official postgraphile/postgraphile/package.json in graphile/postgraphile at tag postgraphile@5.3.0 lists jsonwebtoken ^9.0.2 as a dependency of postgraphile."
    source_url: "https://github.com/graphile/postgraphile/blob/postgraphile@5.3.0/postgraphile/postgraphile/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.3.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official postgraphile/postgraphile/package.json in graphile/postgraphile at tag postgraphile@5.3.0 lists tslib ^2.8.1 as a dependency of postgraphile."
    source_url: "https://github.com/graphile/postgraphile/blob/postgraphile@5.3.0/postgraphile/postgraphile/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.3.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official postgraphile/postgraphile/package.json in graphile/postgraphile at tag postgraphile@5.3.0 lists ws ^8.22.1 as a dependency of postgraphile."
    source_url: "https://github.com/graphile/postgraphile/blob/postgraphile@5.3.0/postgraphile/postgraphile/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.3.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch/major was not verified in this revision; confirm the current PostGraphile major API before coding against it."
spec:
  package_ecosystem: "npm"
  package_name: "postgraphile"
  install_command: "npm install postgraphile"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Reachable PostgreSQL database"
  typescript_types: "bundled"
---

# PostGraphile

## Overview
PostGraphile is a GraphQL server that reflects a PostgreSQL schema into a GraphQL API. It generates queries, Relay connections, mutations, and (where configured) subscriptions from tables, relationships, functions, and enums, and exposes a plugin system for extending the generated schema.

## When to use
- You have a PostgreSQL schema and want an instant GraphQL API with Relay-style connections and mutations.
- Your team wants PostgreSQL row-level security and SQL functions to drive API authorization and business logic.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your data layer is not PostgreSQL; PostGraphile introspects Postgres schemas specifically.
- You need hand-designed GraphQL resolvers with custom orchestration more than schema-derived CRUD/joins.

## Installation and setup
Install PostGraphile and point it at a database:

```bash
npm install postgraphile
```

## Configuration and usage
```bash
npx postgraphile --connection postgres://localhost:5432/mydb --schema public --port 5000
```

## Limitations and trade-offs
- PostGraphile derives a rich GraphQL API from Postgres for free, but authorization must be modelled in SQL (RLS/functions) rather than resolvers.
- Generated APIs expose whatever the connected role can see; least-privilege DB roles and RLS are mandatory, not optional.
- Major-version APIs changed across PostGraphile releases; verify the current major's programmatic API in docs before embedding.

## Security and trust
- PostGraphile runs with database credentials and reflects schemas as APIs; connect with least-privilege roles and rely on PostgreSQL row-level security for authorization.
- Connect as a least-privilege role, enable PostgreSQL row-level security, disable GraphiQL/introspection where inappropriate, and patch postgraphile via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- PostGraphile follows semantic versioning; check Graphile migration notes before crossing majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | PostGraphile is distributed under the MIT License in the graphile/postgraphile repository on GitHub. | https://github.com/graphile/postgraphile/blob/main/LICENSE.md | 2026-12-11 |
| `ev-002` | Official PostGraphile (Graphile) documentation covers running it against PostgreSQL, schemas, plugins, and GraphQL API generation. | https://www.graphile.org/postgraphile/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch/major was not verified in this revision; confirm the current PostGraphile major API before coding against it.
