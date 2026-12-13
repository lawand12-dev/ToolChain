---
schema_version: "2.0.0"
id: tech:surrealdb
record_revision: 1
kind: database_engine
name: "SurrealDB"
summary: "Multi-model database combining documents, graph relations, and real-time queries in one engine queryable with SurrealQL."
primary_category: data-systems
subcategory: graph-databases
tags: ["nosql", "graph-database", "distributed-systems", "sql", "embedded"]
maintainer:
  name: "SurrealDB Ltd"
  type: company
  url: "https://surrealdb.com"
external_ids:
  github_repo: surrealdb/surrealdb
links:
  official_site: "https://surrealdb.com"
  documentation: "https://surrealdb.com/docs"
  repository: "https://github.com/surrealdb/surrealdb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "SurrealDB licensing varies by version and offering; exact terms and cloud pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SurrealQL", "Rust"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.0.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2023-09-13"
    - major: '2'
      status: unknown
      released_at: "2024-09-17"
    - major: '3'
      status: unknown
      released_at: "2026-02-17"
    - major: '4'
      status: current
      released_at: "2026-11-03"
fit:
  use_when:
    - {statement: "One workload needs documents, graph traversal, and live updates from a single database engine.", evidence_ids: ["ev-002"]}
    - {statement: "You want an embeddable or single-binary database with a unified query language across data models.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a mature dedicated graph database with a large ecosystem of graph tooling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Multi-model convenience concentrates risk in one engine; verify backup, HA, and driver maturity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "SurrealDB also models graph relations, but as one mode of a multi-model engine rather than a dedicated graph database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dgraph, relation: alternative_to, status: conditional, conditions: "Both handle graph-shaped data; SurrealDB combines document, graph, and real-time features in one engine.", evidence_ids: ["ev-002"]}
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Never use example root credentials outside local development; enable authentication and TLS for networked deployments."
lock_in:
  level: medium
  notes: "Multi-model convenience concentrates logic in one engine; export and query-portability need planning."
evidence:
  - {id: ev-001, claim: "SurrealDB GitHub repository is the primary source for the multi-model database implementation.", source_url: "https://github.com/surrealdb/surrealdb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official SurrealDB documentation describes SurrealQL, records, graph relations, and live queries.", source_url: "https://surrealdb.com/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms surrealdb/surrealdb latest stable version 4.0.2 (accessed 2026-12-12).","source_url":"https://github.com/surrealdb/surrealdb/releases/tag/v4.0.2","source_tier":"tier2_registry_advisory","version_scope":"4.0.2","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/surrealdb/surrealdb/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:surrealdb: versions.tracked_majors (source: https://github.com/surrealdb/surrealdb/releases).'
    source_url: https://github.com/surrealdb/surrealdb/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact SurrealDB license terms for the version being deployed were not verified in this record."
spec:
  data_model: "multi_model_document_and_graph"
  query_languages: ["SurrealQL", "GraphQL"]
  acid_support: true
  deployment_modes: ["embedded", "self_hosted", "managed"]
---

# SurrealDB

## Overview
SurrealDB is a multi-model database that stores documents and graph relations in a single engine. It exposes SurrealQL and real-time subscriptions for applications mixing relational, document, and graph patterns.

## When to use
- One workload needs documents, graph traversal, and live updates from a single database engine.
- You want an embeddable or single-binary database with a unified query language across data models.

## When to avoid
- You need a mature dedicated graph database with a large ecosystem of graph tooling.

## Installation and setup
```bash
curl --proto '=https' --tlsv1.2 -sSf https://install.surrealdb.com | sh
```

## Configuration and usage
```bash
# Local development only; set real credentials and persistence for production:
surreal start --user root --pass root memory
```

## Limitations and trade-offs
- Multi-model convenience concentrates risk in one engine; verify backup, HA, and driver maturity.
- Query behavior across models differs from dedicated document or graph engines.

## Security and trust
- Never use example root credentials outside local development; enable authentication and TLS for networked deployments.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact SurrealDB license terms for the version being deployed were not verified in this record.
