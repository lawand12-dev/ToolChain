---
schema_version: "2.0.0"
id: "tech:dgraph"
record_revision: 3
kind: "database_engine"
name: "Dgraph"
aliases: ["dgraph", "Dgraph GraphQL Database"]
summary: "Dgraph is a distributed, horizontally scalable graph database with a native GraphQL API layer, DQL queries, ACID transactions, and real-time analytics."
primary_category: "data-systems"
subcategory: "graph-databases"
tags: ["open-source", "graph-database", "distributed-systems", "graphql", "acid", "self-hosted"]
maintainer:
  name: "Hypermode / Dgraph Community"
  type: "company"
  url: "https://dgraph.io"
external_ids:
  github_repo: "dgraph-io/dgraph"
  purl: "pkg:github/dgraph-io/dgraph"
  context7_id: "/dgraph-io/dgraph"
links:
  official_site: "https://dgraph.io"
  documentation: "https://docs.dgraph.io/"
  repository: "https://github.com/dgraph-io/dgraph"
  changelog: "https://github.com/dgraph-io/dgraph/releases"
  security_advisories: "https://github.com/dgraph-io/dgraph/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 open-source core for self-hosting; Dgraph Cloud and enterprise support are separate paid offerings."
  status: "verified"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Dgraph (open-source)
      price_usd_month: 0
      summary: Open-source graph database.
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained distributed graph database; v25.5.1 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "25.5.1"
  lts: null
  tracked_majors:
    - major: "25"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need distributed graph storage with horizontally scalable queries beyond a single node, serving GraphQL directly from the database layer."
      evidence_ids: ["ev-002"]
    - statement: "Your data is highly relational (social graphs, knowledge graphs, recommendation inputs) and traversals dominate over tabular scans."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need the broad Cypher ecosystem and tooling centered on Neo4j-compatible single-server deployments."
      evidence_ids: ["ev-002"]
    - statement: "Your workload is simple key-value access or OLAP aggregation where a relational or columnar engine is simpler and cheaper."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Distributed ACID graph queries scale out with Raft-backed groups, at the cost of operating alpha/zero clusters and learning DQL alongside GraphQL."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:neo4j"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are graph databases; Dgraph is distributed-first with native GraphQL/DQL, Neo4j centers on Cypher and its single-server/cluster ecosystem."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:memgraph"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both store property graphs; Memgraph emphasizes in-memory Cypher speed on a single node, Dgraph emphasizes distributed GraphQL serving."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:graphql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dgraph documentation describes generating a GraphQL API and graph backend from a GraphQL schema."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: 6.3
  permissions_required: ["network_bind", "persistent_storage", "cluster_peering"]
  trust_notes: "GraphQL/DQL endpoints are query-and-mutation surfaces: put Dgraph behind authenticated services, enable ACL/TLS for multi-node deployments, and never expose alpha ports publicly unauthenticated."
evidence:
  - id: "ev-001"
    claim: "Dgraph v25.5.1 is published by the Dgraph project on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/dgraph-io/dgraph/releases/tag/v25.5.1"
    source_tier: "tier1_official_primary"
    version_scope: "25.5.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Dgraph documentation describes a distributed graph database with GraphQL and DQL interfaces, horizontal scaling, and ACID transactions."
    source_url: "https://docs.dgraph.io/"
    source_tier: "tier1_official_primary"
    version_scope: "25.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: context draft applied to tech:dgraph: pricing.tiers (source: https://docs.dgraph.io/).'
    source_url: https://docs.dgraph.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-004"
    claim: "Official Dgraph documentation describes using Dgraph as a property graph database or leveraging the GraphQL API to generate a GraphQL API and graph backend from a GraphQL schema."
    source_url: "https://docs.dgraph.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Enterprise feature gating versus Apache-2.0 core capabilities should be confirmed against current install licensing docs before production clustering."
spec:
  data_model: "distributed labeled property graph"
  query_languages:
    - "GraphQL"
    - "DQL (Dgraph Query Language)"
  acid_support: true
  deployment_modes:
    - "self_hosted"
    - "managed"
    - "distributed"
  indexing_engines:
    - "reverse indexes"
    - "tokenized full-text indexes"
    - "geo indexes"
  replication_modes:
    - "Raft-based group replication"
  wire_protocol: "HTTP (GraphQL/DQL) and gRPC"
  extension_ecosystem: "GraphQL schema-driven APIs, Dgraph clients, Dgraph Cloud managed offering"
  backup_pitr: true
---

# Dgraph

## Overview
Dgraph is an Apache-2.0-core distributed graph database designed for production graph workloads. Data is sharded into Raft-replicated groups served by alpha nodes coordinated by a zero, giving horizontal scaling with ACID transactions. It exposes two interfaces: a native GraphQL API generated from your schema, and DQL, its graph query language for traversals, aggregations, and mutations.

## When to use
- Distributed, serving-grade graph data (social graphs, knowledge graphs, fraud/relationship networks) with GraphQL as the primary API.
- Real-time relationship queries that must scale beyond one node's memory.

## When to avoid
- Cypher-centric stacks and analyst tooling built around Neo4j/Memgraph ecosystems.
- Tiny single-purpose stores where operating a cluster adds more cost than value; use the standalone mode or a simpler engine.

## Installation and setup
Run the standalone image for local development, pinned to the verified release series:

```bash
docker pull dgraph/standalone:v25.5.1
docker run -d --name dgraph \
  -p 8000:8000 -p 8080:8080 -p 9080:9080 \
  dgraph/standalone:v25.5.1
```

Production clusters run multiple alpha nodes plus a zero (see the clustering docs for the v25 series).

## Configuration and usage
Push a GraphQL schema and query it:

```graphql
# schema.graphql
type Todo {
  id: ID!
  text: String! @search(by: [hash])
  completed: Boolean! @index
}
```

```graphql
# query.graphql (against http://localhost:8080/graphql)
query {
  queryTodo(filter: { completed: { eq: false } }) {
    id
    text
    completed
  }
}
```

## Limitations and trade-offs
- Operating alpha/zero groups, rebalancing shards, and upgrades is more machinery than single-node graph databases.
- GraphQL auto-APIs are productive but DQL is still required for advanced traversals and aggregations; teams must learn both surfaces.
- Verify which features are Apache-2.0 core versus enterprise/cloud in current docs before committing to cluster features.

## Security and trust
- Alpha HTTP/gRPC ports accept queries and mutations; bind them privately and front them with authenticated application services.
- Enable TLS and ACLs for multi-node deployments, and protect backup exports which contain the full graph.

## Version notes
- `v25.5.1` is the latest verified stable GitHub release as of 2026-12-11 (2026-10-22).
- Version numbers use a year-major scheme (`25.x`); plan upgrades by major with the release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v25.5.1` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | Distributed GraphQL/DQL graph database with ACID transactions | docs.dgraph.io | 2026-12-11 |

**Unknowns:** Core-versus-enterprise feature boundaries in the current licensing docs should be confirmed for cluster deployments.
