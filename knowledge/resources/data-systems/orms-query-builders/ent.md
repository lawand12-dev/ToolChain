---
schema_version: "2.0.0"
id: tech:ent
record_revision: 2
kind: library
name: "Ent (entgo)"
aliases: ["Ent", "entgo"]
summary: "Entity framework for Go that generates type-safe clients and GraphQL or REST layers from declarative schemas."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["go", "orm", "sql", "open-source", "typed"]
maintainer:
  name: "Ent contributors"
  type: community
  url: "https://entgo.io"
external_ids:
  github_repo: ent/ent
links:
  official_site: "https://entgo.io"
  documentation: "https://entgo.io/docs/getting-started"
  repository: "https://github.com/ent/ent"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Ent is Apache-2.0 open source."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.14.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2026-03-17"
fit:
  use_when:
    - {statement: "Go domain models benefit from generated type-safe clients, predicates, and eager loading.", evidence_ids: ["ev-002"]}
    - {statement: "Schema-first entity definitions should drive migrations and API layers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team wants a lightweight runtime ORM without a code-generation step and generated codebase to maintain.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Generated code is extensive and version-pinned; schema changes require regeneration and generated-code review in CI.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Ent schemas target SQL databases such as PostgreSQL through generated clients.", evidence_ids: ["ev-002"]}
  - {target_id: tech:prisma, relation: alternative_to, status: conditional, conditions: "Both generate type-safe database clients from schemas; Ent targets Go while Prisma targets TypeScript.", evidence_ids: ["ev-002"]}
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Ent README describes Ent as an entity framework for Go; Go is the implementation language."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "database_credentials"]
  trust_notes: "Ent code generation runs locally; generated clients execute SQL with your credentials, so scope database users narrowly."
lock_in:
  level: low
  notes: "Apache-2.0 generator; generated code remains in your repository if you drop the tool."
evidence:
  - {id: ev-001, claim: "Ent GitHub repository publishes the entity framework under the Apache License 2.0.", source_url: "https://github.com/ent/ent", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Ent documentation describes schema-first entity definition, code generation, and type-safe clients.", source_url: "https://entgo.io/docs/getting-started", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ent/ent release v0.14.6 confirms version 0.14.6 exists as a published GitHub release.", source_url: "https://github.com/ent/ent/releases/tag/v0.14.6", source_tier: "tier1_official_primary", version_scope: "0.14.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ent/ent releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/ent/ent/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Ent README describes Ent as an entity framework for Go."
    source_url: "https://raw.githubusercontent.com/ent/ent/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Ent code-generation output for each version was not verified in this record."
spec:
  package_ecosystem: "Go"
  package_name: "entgo.io/ent"
  install_command: "go get entgo.io/ent"
  module_formats: ["library"]
  typescript_types: "none"
---

# Ent (entgo)

## Overview
Ent is an entity framework for Go that turns declarative schemas into generated, type-safe clients. From one schema it generates CRUD builders, predicates, eager loading, migrations, and optional GraphQL or REST layers.

## When to use
- Go domain models benefit from generated type-safe clients, predicates, and eager loading.
- Schema-first entity definitions should drive migrations and API layers.

## When to avoid
- Your team wants a lightweight runtime ORM without a code-generation step and generated codebase to maintain.

## Installation and setup
```bash
go get entgo.io/ent
go generate ./ent
```

## Configuration and usage
```go
type User struct { ent.Schema }

func (User) Fields() []ent.Field {
	return []ent.Field{field.String("email").Unique()}
}
```

## Limitations and trade-offs
- Generated code is extensive and version-pinned; schema changes require regeneration and generated-code review in CI.
- Ent version upgrades can change generated APIs; pin the generator and regenerate in CI to catch drift.

## Security and trust
- Ent code generation runs locally; generated clients execute SQL with your credentials, so scope database users narrowly.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Ent code-generation output for each version was not verified in this record.
