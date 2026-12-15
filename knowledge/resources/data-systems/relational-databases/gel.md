---
schema_version: "2.0.0"
id: tech:gel
record_revision: 2
kind: database_engine
name: "Gel (EdgeDB)"
aliases: ["EdgeDB", "Gel"]
summary: "PostgreSQL-based object database querying typed object models with EdgeQL for applications needing graph-like navigation over relational data."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "postgresql", "acid", "open-source", "self-hosted", "graphql", "typed"]
maintainer:
  name: "Gel"
  type: company
  url: "https://www.geldata.com"
external_ids:
  github_repo: geldata/gel
links:
  official_site: "https://www.geldata.com/"
  documentation: "https://docs.geldata.com/"
  repository: "https://github.com/geldata/gel"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Gel is Apache-2.0 open source; Gel Cloud hosting is billed separately by its provider."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["EdgeQL", "SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "7.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2022-02-10'
    - major: '2'
      status: eol
      released_at: '2022-07-29'
      snapshot_path: "knowledge/versions/tech-gel/2.md"
      migration_url: "https://api.github.com/repos/geldata/gel/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2023-06-22'
      snapshot_path: "knowledge/versions/tech-gel/3.md"
      migration_url: "https://api.github.com/repos/geldata/gel/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2023-11-02'
      snapshot_path: "knowledge/versions/tech-gel/4.md"
      migration_url: "https://api.github.com/repos/geldata/gel/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2024-05-13'
    - major: '6'
      status: unknown
      released_at: '2025-02-24'
    - major: '7'
      status: current
      released_at: '2025-11-05'
fit:
  use_when:
    - {statement: "Applications with deeply related objects that benefit from EdgeQL path navigation, computed properties, and schema-enforced links.", evidence_ids: ["ev-002"]}
    - {statement: "Teams wanting PostgreSQL durability with a typed object model instead of hand-written joins and ORM mappings.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a property-graph engine for arbitrary traversals, or a plain relational schema with only standard SQL tooling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "EdgeQL and the object model simplify domain queries, at the cost of learning a Gel-specific schema and query language.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Gel builds on PostgreSQL storage and transactions, so Gel instances use PostgreSQL as their persistence substrate.", evidence_ids: ["ev-002"]}
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both navigate connected data; Gel models typed objects with links over PostgreSQL storage while Neo4j is a property graph queried with Cypher.", evidence_ids: ["ev-002"]}
  - target_id: "tech:graphql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Gel documentation describes its GraphQL endpoint alongside the EdgeQL HTTP endpoint."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Provision least-privilege Gel roles per application, keep instance passwords in a secret manager, and enable TLS for remote connections."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but EdgeQL schemas and Gel-specific computed properties require rewriting to exit to plain PostgreSQL."
evidence:
  - {id: ev-001, claim: "Gel GitHub repository, formerly EdgeDB, publishes the Gel server under the Apache License 2.0.", source_url: https://github.com/geldata/gel, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Gel documentation covers EdgeQL, schema definition, links, computed properties, and the PostgreSQL substrate.", source_url: https://docs.geldata.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official geldata/gel release v7.0 confirms version 7.0 exists as a published GitHub release.", source_url: "https://github.com/geldata/gel/releases/tag/v7.0", source_tier: "tier1_official_primary", version_scope: "7.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official geldata/gel releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/geldata/gel/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official geldata/gel releases page lists versioned releases used to classify tracked majors."
    source_url: "https://github.com/geldata/gel/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Gel documentation describes a GraphQL endpoint whose authentication is identical to that for the EdgeQL HTTP endpoint."
    source_url: "https://docs.geldata.com/reference/using/graphql"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Gel Cloud pricing, instance limits, and EdgeQL compatibility with older EdgeDB releases were not verified in this record."
spec:
  data_model: "object_relational_graph"
  query_languages: ["EdgeQL", "SQL", "GraphQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed"]
---

# Gel (EdgeDB)

## Overview
Gel, formerly EdgeDB, is an object database built on PostgreSQL. It stores typed objects with required properties, links, and constraints, and queries them with EdgeQL, whose path expressions, optionals, and computed fields navigate relations without explicit joins.

## When to use
- Applications with deeply related objects that benefit from EdgeQL path navigation, computed properties, and schema-enforced links.
- Teams wanting PostgreSQL durability with a typed object model instead of hand-written joins and ORM mappings.

## When to avoid
- You need a property-graph engine for arbitrary traversals, or a plain relational schema with only standard SQL tooling.

## Installation and setup
```bash
pip install gel
```

## Configuration and usage
```edgeql
define type Person { required name: str; }
select Person { name } filter .name = 'Ada';
```

## Limitations and trade-offs
- EdgeQL and the object model simplify domain queries, at the cost of learning a Gel-specific schema and query language.
- EdgeQL schemas and EdgeDB-to-Gel naming changes require team training and migration testing from relational code.

## Security and trust
- Provision least-privilege Gel roles per application, keep instance passwords in a secret manager, and enable TLS for remote connections.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Gel Cloud pricing, instance limits, and EdgeQL compatibility with older EdgeDB releases were not verified in this record.
