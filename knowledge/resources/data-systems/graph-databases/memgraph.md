---
schema_version: 2.0.0
id: tech:memgraph
record_revision: 1
kind: database_engine
name: Memgraph
aliases:
  - Memgraph DB
summary: In-memory C++ property graph database compatible with Cypher and the Bolt protocol, built for low-latency real-time streaming analytics and GraphRAG.
primary_category: data-systems
subcategory: graph-databases
tags:
  - self-hosted
  - managed-saas
  - graph-database
  - acid
  - rag
  - analytics
maintainer:
  name: Memgraph Ltd.
  type: company
  url: https://memgraph.com
external_ids:
  github_repo: memgraph/memgraph
  context7_id: /memgraph/memgraph
links:
  official_site: https://memgraph.com
  documentation: https://memgraph.com/docs
  repository: https://github.com/memgraph/memgraph
  changelog: https://memgraph.com/docs/release-notes
  pricing: https://memgraph.com/pricing
  security_advisories: https://github.com/memgraph/memgraph/security
license:
  spdx: BSL-1.1
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Source-available under BSL-1.1 for self-hosted Community use; commercial Enterprise features and Memgraph Cloud are paid.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Community Edition
      price_usd_month: 0
      summary: Free forever and source-available with full in-memory graph database.
    - name: Enterprise Edition
      price_usd_month: null
      summary: Priced by memory capacity with security, HA and SLA; contact for assessment.
platforms:
  - linux
  - cloud
languages:
  - C++
  - Cypher
  - Python
  - Rust
software_status:
  state: active
  replaced_by: null
  note: Actively developed C++ in-memory graph engine with native Kafka/Redpanda stream ingestion and MAGE graph algorithms.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.14.0
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2021-10-06"
    - major: '3'
      status: current
      released_at: "2025-01-29"
fit:
  use_when:
    - statement: You need millisecond multi-hop graph traversals over continuously streaming events (Kafka/Redpanda) without JVM GC pauses.
      evidence_ids:
        - ev-001
    - statement: You want Bolt protocol and Cypher compatibility with lower RAM overhead than a JVM graph server.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your graph dataset vastly exceeds available server RAM and requires a pure disk-first storage architecture.
      evidence_ids:
        - ev-001
    - statement: Corporate policy strictly prohibits BSL-1.1 source-available licenses in favor of OSI-approved licenses only.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: In-memory storage delivers very low traversal latency at the cost of sizing RAM proportionally to graph size (unless using on-disk storage mode).
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:neo4j
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Shares Bolt drivers and Cypher syntax while prioritizing in-memory C++ execution and streaming ingestion.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Memgraph provides a Python client driver for applications querying the graph database.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:docker
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Memgraph publishes a Docker image for local deployment of the database.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - network_access
    - filesystem_write
  trust_notes: Enable SSL/TLS on Bolt connections, bind query parameters strictly, and restrict custom Python/C++ query module execution.
evidence:
  - id: ev-001
    claim: Memgraph v3.14.0 is a C++ in-memory graph database supporting Cypher, Bolt, ACID snapshots/WAL, and BSL-1.1 licensing.
    source_url: https://github.com/memgraph/memgraph/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Memgraph pricing outlines free self-hosted Community alongside paid Enterprise and Cloud plans.
    source_url: https://memgraph.com/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Memgraph lists versioned releases and changes.
    source_url: https://memgraph.com/docs/release-notes
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official documentation for Memgraph describes setup, features, and usage workflows.
    source_url: https://memgraph.com/docs
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Memgraph pricing page lists Community Edition free forever for the graph database and Enterprise Edition priced by memory capacity with contact for assessment.
    source_url: https://memgraph.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:memgraph: versions.tracked_majors (source: https://github.com/memgraph/memgraph/releases).'
    source_url: https://github.com/memgraph/memgraph/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact memory-per-node ratios vary significantly depending on property cardinality and enabled indexes.
spec:
  data_model: labeled property graph
  query_languages:
    - Cypher
  acid_support: true
  deployment_modes:
    - self_hosted
    - managed
  wire_protocol: Bolt
  replication_modes:
    - Main-replica replication and HA coordination (Enterprise)
---

# Memgraph

## Overview
Memgraph is an in-memory C++ property graph database built for real-time graph analytics and streaming ingestion. It speaks the Bolt protocol and Cypher query language, allowing teams to reuse standard Neo4j drivers while avoiding JVM garbage collection pauses.

## When to use
- Real-time fraud scoring, network topology monitoring, and dynamic GraphRAG pipelines consuming live event streams.
- Workloads where predictable sub-10ms graph traversals and native C++/Python/Rust query modules (MAGE) matter.

## When to avoid
- Multi-terabyte archival graphs that do not fit economically in RAM.
- Organizations requiring OSI-approved open-source licensing (Memgraph uses BSL-1.1, which converts to Apache-2.0 after its change date).

## Installation and setup
```bash
docker run -p 7687:7687 -p 7444:7444 --name memgraph memgraph/memgraph-mage:latest
```

## Configuration and usage
```cypher
CREATE INDEX ON :Service(name);
MATCH path = (a:Service {name: $origin})-[:CALLS*1..4]->(b:Service)
RETURN path;
```

## Limitations and trade-offs
- Primary storage mode holds the graph in RAM with WAL and periodic snapshots for durability; capacity planning must track memory growth.
- Enterprise HA, RBAC, and audit logging require commercial licensing.

## Security and trust
- Parameterize all Cypher queries through the Bolt driver and avoid unauthenticated default containers on public networks.
- Vet custom MAGE Python/C++ modules before loading because they execute inside the database process.

## Version notes
- `v3.14.0` (verified 2026-12-01 via GitHub Releases on `memgraph/memgraph`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Memgraph v3.14.0 C++ engine, Cypher/Bolt, BSL-1.1 | GitHub Releases / docs | 2026-12-01 |
| `ev-002` | Community, Enterprise, and Cloud tiers | Memgraph pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official documentation | Official docs | 2026-12-11 |
| `ev-005` | Memgraph Community and Enterprise database edition pricing | Memgraph pricing | 2026-12-11 |

**Unknowns:** Exact memory-per-node ratios vary significantly depending on property cardinality and enabled indexes.
