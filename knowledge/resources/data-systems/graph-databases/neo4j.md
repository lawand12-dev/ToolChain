---
schema_version: 2.0.0
id: tech:neo4j
record_revision: 2
kind: database_engine
name: Neo4j
aliases:
  - Neo4j Graph Database
  - Neo4j Aura
summary: Native property graph database using the Cypher query language for multi-hop traversals, knowledge graphs, fraud rings, and dependency analysis.
primary_category: data-systems
subcategory: graph-databases
tags:
  - open-source
  - self-hosted
  - managed-saas
  - graph-database
  - acid
  - vector-search
  - rag
maintainer:
  name: Neo4j, Inc.
  type: company
  url: https://neo4j.com
external_ids:
  github_repo: neo4j/neo4j
  context7_id: /neo4j/neo4j
links:
  official_site: https://neo4j.com
  documentation: https://neo4j.com/docs
  repository: https://github.com/neo4j/neo4j
  changelog: https://neo4j.com/release-notes
  pricing: https://neo4j.com/pricing
  security_advisories: https://neo4j.com/security
license:
  spdx: GPL-3.0-only
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Community Edition is GPL-3.0; Enterprise clustering, RBAC, and managed AuraDB are commercially licensed with a free AuraDB tier.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: AuraDB Free tier at $0 per month.
    - name: Professional
      price_usd_month: null
      summary: AuraDB Professional starting at $0.09 per GB per hour, usage-based not monthly.
    - name: Business Critical
      price_usd_month: null
      summary: AuraDB Business Critical starting at $0.20 per GB per hour, usage-based not monthly.
    - name: Virtual Dedicated Cloud
      price_usd_month: null
      summary: Virtual Dedicated Cloud via sales contact, hourly instance pricing not monthly.
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Java
  - Cypher
software_status:
  state: active
  replaced_by: null
  note: Industry-standard native property graph database using calendar versioning (2026.x) alongside Cypher and GQL alignment.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 180
versions:
  scheme: calver
  latest_stable: 2026.10.2
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2013-09-01'
      eol_at: '2014-11-21'
    - major: '2'
      status: eol
      released_at: '2014-02-03'
      snapshot_path: "knowledge/versions/tech-neo4j/2.md"
      migration_url: "https://endoflife.date/api/v1/products/neo4j/releases/1.9"
      eol_at: '2017-04-21'
    - major: '3'
      status: current
      released_at: '2016-10-22'
fit:
  use_when:
    - statement: Queries traverse variable-length multi-hop relationships (fraud detection, IAM permission graphs, supply chains, GraphRAG knowledge graphs).
      evidence_ids:
        - ev-001
    - statement: You need native index-free adjacency, Cypher pattern matching, and integrated vector + full-text indexes on graph nodes.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your workload is primarily standard OLTP CRUD or flat relational tables where PostgreSQL handles joins cleanly with simpler operations.
      evidence_ids:
        - ev-001
    - statement: You require ultra-low-latency in-memory C++ graph streaming on a smaller memory footprint (consider Memgraph).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Running a dedicated JVM graph cluster adds operational complexity, licensing tiers (Community vs Enterprise), and dual-write sync when paired with Postgres.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:memgraph
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Memgraph is an in-memory C++ Cypher-compatible alternative focused on real-time streaming workloads.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:postgresql
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Frequently paired with PostgreSQL as the primary OLTP system of record via CDC or ETL sync.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Neo4j provides an official Python driver for querying graph databases from Python.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 4.4
  permissions_required:
    - network_access
    - filesystem_write
  trust_notes: Always use parameterized Cypher queries to prevent Cypher injection; enforce TLS over Bolt and restrict APOC procedures.
evidence:
  - id: ev-001
    claim: Neo4j 2026.10.2 is a native property graph database using Cypher with ACID transactions and GPL-3.0 Community Edition.
    source_url: https://neo4j.com/docs
    source_tier: tier1_official_primary
    version_scope: 2026.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Neo4j pricing documents Community Edition, commercial Enterprise features, and managed AuraDB tiers.
    source_url: https://neo4j.com/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Neo4j lists versioned releases and changes.
    source_url: https://neo4j.com/release-notes
    source_tier: tier1_official_primary
    version_scope: 2026.10.2
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Neo4j describes the product, its features, and intended use.
    source_url: https://neo4j.com
    source_tier: tier1_official_primary
    version_scope: 2026.10.2
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Neo4j pricing page lists AuraDB Free and hourly Professional and Business Critical rates, with Virtual Dedicated via sales.
    source_url: https://neo4j.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:neo4j: versions.tracked_majors (source: https://github.com/neo4j/neo4j/releases).'
    source_url: https://github.com/neo4j/neo4j/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/neo4j/releases/1.9). endoflife.date product ''neo4j'' (https://endoflife.date/api/v1/products/neo4j), latest cycle ''2026.11'', observed…'
    source_url: https://endoflife.date/api/v1/products/neo4j/releases/1.9
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Exact Enterprise clustering license pricing and AuraDB memory/storage unit rates require vendor quote or current pricing lookup.
spec:
  data_model: labeled property graph
  query_languages:
    - Cypher
    - GQL
  acid_support: true
  deployment_modes:
    - self_hosted
    - managed
    - distributed
  wire_protocol: Bolt
  replication_modes:
    - Raft-based autonomous clustering (Enterprise / Aura)
---

# Neo4j

## Overview
Neo4j is a native labeled property graph database that stores entities (nodes) and typed relationships (edges) directly on disk with index-free adjacency. It uses the declarative Cypher query language and supports ACID transactions, graph algorithms, and vector indexes for GraphRAG pipelines.

## When to use
- Multi-hop traversal problems where SQL recursive CTEs become slow or unreadable: fraud rings, entity resolution, access control graphs, and knowledge graphs.
- GraphRAG architectures combining vector similarity entry points with structured relationship expansion.

## When to avoid
- Standard relational CRUD applications, billing ledgers, or high-throughput key-value caches where PostgreSQL or Redis is simpler to operate.
- Teams that cannot operate a JVM database or accommodate Community vs Enterprise feature boundaries (horizontal clustering and fine-grained RBAC require Enterprise or Aura).

## Installation and setup
```bash
docker run --name neo4j -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/change-me-strong-password \
  neo4j:latest
```

## Configuration and usage
```cypher
MATCH (u:User {id: $userId})-[:MEMBER_OF]->(t:Team)-[:OWNS]->(p:Project)
RETURN p.name, p.status
LIMIT 25;
```

## Limitations and trade-offs
- Community Edition is limited to a single-node database without hot online backups or fine-grained role-based access control.
- Memory tuning (JVM heap vs off-heap page cache) is critical to keep graph traversals fast at scale.

## Security and trust
- Never interpolate untrusted strings into Cypher; always bind parameters via the official Bolt drivers (`neo4j-driver`).
- Enable TLS on Bolt port `7687` and disable unused APOC file/network procedures in production.

## Version notes
- `2026.10.2` (verified 2026-12-01 via GitHub tags on `neo4j/neo4j`): calendar-versioned release line following the 5.x series.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Native property graph, Cypher, ACID, 2026.10.2 | Neo4j docs / GitHub | 2026-12-01 |
| `ev-002` | Open-core Community vs Enterprise / AuraDB | Neo4j pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact Enterprise clustering license pricing and AuraDB memory/storage unit rates require vendor quote or current pricing lookup.
