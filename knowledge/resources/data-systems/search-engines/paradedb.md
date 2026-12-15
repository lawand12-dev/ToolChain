---
schema_version: "2.0.0"
id: "tech:paradedb"
record_revision: 2
kind: "database_engine"
name: "ParadeDB"
aliases: ["pg_search"]
summary: "Postgres search and analytics extension making BM25 text search, vector and hybrid search, filters, facets, and joins fast inside the same database."
primary_category: "data-systems"
subcategory: "search-engines"
tags: ["open-source", "self-hosted", "managed-saas", "postgresql", "sql", "full-text-search", "vector-search", "hybrid-search", "acid", "y-combinator"]
maintainer:
  name: "ParadeDB"
  type: "company"
  url: "https://paradedb.com"
external_ids:
  github_repo: "paradedb/paradedb"
links:
  official_site: "https://paradedb.com"
  documentation: "https://www.paradedb.com/docs/start/introduction"
  repository: "https://github.com/paradedb/paradedb"
  changelog: "https://github.com/paradedb/paradedb/releases"
  pricing: "https://www.paradedb.com/pricing"
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Community self-managed edition is free under AGPL-3.0; Cloud is in private preview with pricing on approval and Enterprise/BYOC are custom sales terms."
  status: "unknown"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Community
      price_usd_month: 0
      summary: Free forever; self-managed, single node with no read replicas; community support.
    - name: Cloud
      price_usd_month: null
      summary: Fully managed; includes everything in Enterprise and one-click deployments. Access and pricing on approval; no fixed monthly price shown.
    - name: Enterprise
      price_usd_month: null
      summary: Self-managed; custom pricing. Includes everything in Community, read replica support, high availability, dedicated support and SLA.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community single-node deployments have no index replication; Enterprise/Cloud add physical replication for HA and read replicas."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.28.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-07-16"
fit:
  use_when:
    - statement: "Application data and search must stay in one Postgres database, with writes updating the search index transactionally and no external sync pipeline."
      evidence_ids: ["ev-001"]
    - statement: "You need BM25 full-text, faceted/filtered search, or hybrid text+vector ranking composed with SQL joins, aggregations, and existing schema/tools."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a standalone distributed search cluster independent of Postgres, or index replication on the free single-node Community edition."
      evidence_ids: ["ev-002"]
    - statement: "AGPL-3.0 obligations for the Community edition are incompatible with your deployment/distribution model."
      evidence_ids: ["ev-004"]
  tradeoffs:
    - statement: "SQL-native search removes dual-write sync and preserves ACID, traded against Postgres-centric scaling and Community-edition HA limits."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ParadeDB runs inside Postgres as the pg_search extension and is used through normal Postgres clients and SQL."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:elasticsearch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both serve full-text search; ParadeDB keeps search in Postgres with SQL/joins instead of a separate search cluster."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-003"]
  - target_id: "tech:opensearch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ParadeDB provides text and vector search inside Postgres while OpenSearch is a standalone distributed search and vector database; both are alternatives for full-text and vector search workloads."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["postgres_database_access", "network_socket (Postgres port)"]
  trust_notes: "Run it inside your Postgres security boundary: keep the port private, patch the extension with Postgres, and check AGPL obligations before network-facing redistribution."
evidence:
  - id: "ev-001"
    claim: "Official ParadeDB site describes text/vector search, filters, facets, and joins with a custom pg_search index inside Postgres, updating automatically with writes and preserving ACID."
    source_url: "https://www.paradedb.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists Community free forever under AGPL-3.0 (single-node), Cloud in private preview with pricing on approval, and Enterprise/BYOC via sales."
    source_url: "https://www.paradedb.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists ParadeDB in Summer 2023 (S23) as making text and vector search, filters, facets, and joins fast in Postgres."
    source_url: "https://www.ycombinator.com/companies/paradedb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "The paradedb/paradedb GitHub LICENSE is GNU Affero GPL version 3, GitHub releases latest resolves to v0.28.0, and docs note native vector search in 0.28.0+."
    source_url: "https://raw.githubusercontent.com/paradedb/paradedb/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "0.28.0"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official paradedb/paradedb releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/paradedb/paradedb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:paradedb: pricing.tiers (source: https://www.paradedb.com/pricing).'
    source_url: https://www.paradedb.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official OpenSearch site presents OpenSearch Vector Engine for machine learning and generative AI applications."
    source_url: "https://opensearch.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Cloud/Enterprise prices (private preview/on approval), supported Postgres version matrix, and backup/PITR specifics were not pinned here."
spec:
  data_model: "relational_search"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed"]
  indexing_engines: ["pg_search BM25 inverted index", "vector index (0.28.0+)"]
  replication_modes: ["physical replication (Enterprise/Cloud)", "logical replication to ParadeDB Cloud as subscriber"]
  wire_protocol: "PostgreSQL wire protocol"
  extension_ecosystem: "pg_search Postgres extension"
  backup_pitr: null
---

# ParadeDB

## Overview
ParadeDB makes Postgres itself fast at search: its `pg_search` extension adds a custom BM25 index inside Postgres so text search, vector and hybrid search, filters, facets, joins, and aggregations compose in SQL against your existing tables. Because the index lives with the data, writes update search transactionally with no external search-engine sync.

## When to use
- Transactional app data and search belong in the same Postgres database and dual-write/ETL sync is the pain you want to delete.
- You have outgrown Postgres full-text search or pgvector and need ranked retrieval with filters, facets, joins, and aggregates in SQL.
- Mostly-static datasets need native vector search (0.28.0+) combined with BM25 in hybrid queries.

## When to avoid
- You need an independent distributed search cluster that scales separately from Postgres.
- You need multi-node HA/read replicas but cannot use Enterprise/Cloud (Community indexes do not replicate to standbys and must be rebuilt after failover).

## Installation and setup
Start ParadeDB locally with Docker, or install the `pg_search` extension into a Postgres/Kubernetes/PaaS deployment per the official install guide:

```bash
docker run -d --name paradedb -e POSTGRES_PASSWORD=password -p 5432:5432 paradedb/paradedb:latest
```

## Configuration and usage
Connect with any Postgres client, create a ParadeDB index over your table, and query with SQL operators/functions for BM25 scoring, filtering, faceting, and joins:

```bash
psql postgres://postgres:password@localhost:5432/postgres
# then create your first index and run queries per https://www.paradedb.com/docs/start/create-your-first-index
```

## Limitations and trade-offs
- Community is single-node: indexes are crash-safe but do not replicate to physical standbys; Enterprise/Cloud are recommended for multi-node HA.
- Logical replication from a managed primary is available but search results are eventually consistent with the primary.
- AGPL-3.0 copyleft applies to the Community extension; hosted/commercial use cases should check Enterprise terms.

## Security and trust
- Keep ParadeDB inside your Postgres network boundary with normal Postgres auth, TLS, and patching; do not expose the database port publicly.
- Review AGPL-3.0 obligations for modified/networked deployment, or use Enterprise commercial licensing where required.
- Cloud is in private preview with access/pricing on approval; verify region, backup, and data-handling terms before production data moves there.

## Version notes
- `latest_stable: 0.28.0` is the latest GitHub release of `paradedb/paradedb` observed 2026-12-12; official docs note native vector search is available in 0.28.0+.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | pg_search BM25/vector/hybrid search inside Postgres, ACID writes | paradedb.com | 2026-12-12 |
| `ev-002` | Community free AGPL single-node; Cloud private preview; Enterprise sales | paradedb.com/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2023 company page | ycombinator.com/companies/paradedb | 2026-12-12 |
| `ev-004` | AGPL-3.0 LICENSE; latest release v0.28.0 | GitHub paradedb/paradedb | 2026-12-12 |

**Unknowns:** Cloud/Enterprise prices, supported Postgres versions, and backup/PITR specifics were not pinned here; verify them in official deployment docs.
