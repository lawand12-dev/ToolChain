---
schema_version: "2.0.0"
id: tech:surrealdb
record_revision: 2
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
  tiers:
    - name: Free
      price_usd_month: 0
      summary: SurrealDB Earth; free with no card. Includes 3M requests, 10GB storage, and 100 database active hours per month; pauses at limits and keeps your data.
    - name: Pro
      price_usd_month: 15
      summary: SurrealDB Earth; $15 per month per account at launch price. Includes 10M requests, 25GB storage, and 1,000 database active hours per month; usage above allowances is billed.
    - name: Instance
      price_usd_month: null
      summary: SurrealDB Cloud; billed per node hour, from $0.021/hour. Start single-node and scale to multi-node clusters.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for self-hosted deployments on your infrastructure; pricing follows your deployment.
    - name: Standard
      price_usd_month: null
      summary: Support tier; business-hours coverage with an 8-hour Severity 1 response.
    - name: Business Critical
      price_usd_month: null
      summary: Support tier; 24x7 coverage with a 2-hour Severity 1 response.
    - name: Premium
      price_usd_month: null
      summary: Support tier; 24x7 coverage, a dedicated Slack channel, a named Technical Account Manager, and a 30-minute Severity 1 response.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SurrealQL", "Rust"]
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
  - target_id: "tech:graphql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SurrealDB exposes a GraphQL interface alongside SurrealQL, REST and RPC per its documentation introduction."
    status: "verified"
    evidence_ids: ["ev-007"]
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
  - {id: "ev-003", claim: "Official surrealdb/surrealdb GitHub release v4.0.2 confirms latest stable version 4.0.2.", source_url: "https://github.com/surrealdb/surrealdb/releases/tag/v4.0.2", source_tier: "tier1_official_primary", version_scope: "4.0.2", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official surrealdb/surrealdb LICENSE file identifies Apache-2.0 terms.", source_url: "https://raw.githubusercontent.com/surrealdb/surrealdb/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official surrealdb/surrealdb GitHub releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/surrealdb/surrealdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SurrealDB pricing page describes SurrealDB Earth and Cloud pricing tiers."
    source_url: "https://surrealdb.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official SurrealDB documentation introduction describes GraphQL among the interfaces feeding a single SurrealDB engine."
    source_url: "https://surrealdb.com/docs/introduction"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
