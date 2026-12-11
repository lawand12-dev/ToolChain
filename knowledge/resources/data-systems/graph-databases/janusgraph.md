---
schema_version: 2.0.0
id: tech:janusgraph
record_revision: 1
kind: database_engine
name: JanusGraph
aliases:
- janusgraphdb
summary: Distributed graph database over pluggable storage backends (Cassandra, HBase, ScyllaDB) and index backends (Elasticsearch, Solr, Lucene) queried with Gremlin/TinkerPop.
primary_category: data-systems
subcategory: graph-databases
tags:
- open-source
- graph-database
- self-hosted
- analytics
maintainer:
  name: JanusGraph Contributors
  type: community
  url: https://janusgraph.org
external_ids:
  github_repo: janusgraph/janusgraph
  purl: pkg:github/janusgraph/janusgraph@v1.2.0
  context7_id: /janusgraph/janusgraph
links:
  official_site: https://janusgraph.org
  documentation: https://janusgraph.org/documentation/
  repository: https://github.com/janusgraph/janusgraph
  changelog: https://github.com/janusgraph/janusgraph/releases
  security_advisories: https://github.com/janusgraph/janusgraph/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Code is Apache-2.0; documentation is CC-BY-4.0 (dual-licensed LICENSE.txt, verified from raw file).
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Java
software_status:
  state: active
  replaced_by: null
  note: v1.2.0 verified on 2026-12-11; GitHub reports NOASSERTION because LICENSE.txt dual-licenses code (Apache-2.0) and docs (CC-BY-4.0) — raw file confirms Apache-2.0 for code.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.2.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You must query graphs too large for a single node and already operate Cassandra/ScyllaDB/HBase or Elasticsearch infrastructure JanusGraph can reuse.
    evidence_ids:
    - ev-002
  - statement: Your graph is relationship-centric over a distributed key-value store — fraud rings, network topology, identity graphs — with traversals mixed with full-text filters.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your graph fits comfortably on one node and team velocity matters more than horizontal scale; Neo4j/Memgraph/Dgraph reduce operational surface.
    evidence_ids:
    - ev-002
  - statement: You need strong transactional guarantees across multi-vertex writes; JanusGraph is eventually consistent at the storage layer by design.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Planet-scale graph storage on commodity backends, at the cost of operating two systems (graph + storage/index) and accepting backend consistency semantics.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:neo4j
  relation: alternative_to
  source_version_range: '>=1.0'
  target_version_range: null
  conditions: Neo4j is an integrated graph database with Cypher; JanusGraph trades integration for pluggable, massively distributed storage/index backends.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:dgraph
  relation: alternative_to
  source_version_range: '>=1.0'
  target_version_range: null
  conditions: Dgraph is a purpose-built distributed graph store; JanusGraph reuses existing Cassandra/Scylla/Elasticsearch clusters.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:opensearch
  relation: works_with
  source_version_range: '>=1.0'
  target_version_range: null
  conditions: OpenSearch/Elasticsearch-style index backends provide full-text and composite indexes over graph vertices.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: maven
  openssf_scorecard: null
  permissions_required:
  - network_listen_8182
  - storage_backend_access
  trust_notes: 'Gremlin traversal is code-like: restrict Gremlin Server scripts, disable traversal-eval endpoints for untrusted clients, and authenticate before exposing the REST/Gremlin endpoints.'
evidence:
- id: ev-001
  claim: JanusGraph v1.2.0 is published on GitHub; raw LICENSE.txt (NOASSERTION via API) states code is Apache-2.0 and documentation CC-BY-4.0.
  source_url: https://github.com/janusgraph/janusgraph/releases
  source_tier: tier1_official_primary
  version_scope: 1.2.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official JanusGraph site describes a distributed graph database optimized for storing and querying large graphs over pluggable backends.
  source_url: https://janusgraph.org/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official JanusGraph documentation covers storage backends (Cassandra, HBase, ScyllaDB) and index backends (Elasticsearch, Solr, Lucene).
  source_url: https://janusgraph.org/documentation/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official JanusGraph getting-started documentation provides the Docker image janusgraph/janusgraph for local runs.
  source_url: https://janusgraph.org/documentation/getting-started/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
unknowns:
- Backend-specific tuning (Cassandra compaction, Elasticsearch index settings) is deployment-specific; the exact production pairing matrix for 1.2.0 should be checked in the release notes.
spec:
  data_model: property_graph_distributed
  query_languages:
  - Gremlin (TinkerPop)
  - Gremlin Server REST
  acid_support: false
  deployment_modes:
  - self_hosted
  - distributed
  indexing_engines:
  - Elasticsearch
  - Solr
  - Lucene
  - OpenSearch-compatible
  replication_modes:
  - storage_backend_replication
  - multi_datacenter_via_backend
  wire_protocol: http_gremlin_server
  extension_ecosystem: TinkerPop OLAP (Spark)
  backup_pitr: false
---

# JanusGraph

## Overview
JanusGraph is the Apache TinkerPop property-graph database built for distribution: the graph layer (vertices, edges, indexes, transactions) runs over any of several storage backends — Apache Cassandra, ScyllaDB, HBase, or Bigtable-compatible stores — and any of several index backends for full-text and composite lookups. Queries are Gremlin traversals executed through Gremlin Server, with an OLAP mode over Spark for analytics. Its niche is graphs that have outgrown a single server but where the organization already runs the underlying distributed stores.

## When to use
- You must query graphs too large for a single node and already operate Cassandra/ScyllaDB/HBase or Elasticsearch infrastructure JanusGraph can reuse.
- Your graph is relationship-centric over a distributed key-value store — fraud rings, network topology, identity graphs — with traversals mixed with full-text filters.
- You are standardizing on Apache TinkerPop Gremlin across OLTP and OLAP (Spark) graph processing.

## When to avoid
- Your graph fits comfortably on one node and team velocity matters more than horizontal scale; Neo4j/Memgraph/Dgraph reduce operational surface.
- You need strong transactional guarantees across multi-vertex writes; JanusGraph is eventually consistent at the storage layer by design.

## Installation and setup
Start the all-in-one development image pinned to the verified release:

```bash
docker run -d --name janusgraph -p 8182:8182 janusgraph/janusgraph:1.2.0
```

## Configuration and usage
Create vertices and traverse them from the Gremlin Console bundled with the distribution:

```bash
gremlin> g = JanusGraphFactory.open('conf/gremlin-server/janusgraph-cql-es.properties')
gremlin> alice = g.addV('person').property('name', 'Alice').next()
gremlin> bob   = g.addV('person').property('name', 'Bob').next()
gremlin> g.addE('knows').from(alice).to(bob).property('since', 2024).iterate()
gremlin> g.V().has('name', 'Alice').out('knows').values('name')
```

## Limitations and trade-offs
- Two-system operations: storage backend (Cassandra/Scylla) and index backend each need their own tuning, backup, and upgrade care.
- Gremlin has a steep learning curve compared with Cypher's declarative style, and traversal performance depends heavily on index design.
- Eventual consistency from the storage layer surprises teams expecting single-node transactional semantics.

## Security and trust
- Never expose an unauthenticated Gremlin Server: traversals can read/write the whole graph and, with script evaluation enabled, worse — front it with auth/TLS and least-privilege credentials.
- Backend credentials (Cassandra/Elasticsearch) in `janusgraph.properties` are production secrets: manage them via your secrets store, not committed config.

## Version notes
`v1.2.0` (2026-10-25) is the latest verified stable release as of 2026-12-11.
Check the 1.2.x backend compatibility matrix (Cassandra/Scylla/ES versions) in the release notes before upgrading an existing cluster.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | JanusGraph v1.2.0 is published on GitHub; raw LICENSE.txt (NOASSERTION via API) states code is Apache-2.0 and documentation CC-BY-4.0. | github.com | 2026-12-11 |
| `ev-002` | Official JanusGraph site describes a distributed graph database optimized for storing and querying large graphs over pluggable backends. | janusgraph.org | 2026-12-11 |
| `ev-003` | Official JanusGraph documentation covers storage backends (Cassandra, HBase, ScyllaDB) and index backends (Elasticsearch, Solr, Lucene). | janusgraph.org | 2026-12-11 |
| `ev-004` | Official JanusGraph getting-started documentation provides the Docker image janusgraph/janusgraph for local runs. | janusgraph.org | 2026-12-11 |

**Unknowns:** Backend-specific tuning (Cassandra compaction, Elasticsearch index settings) is deployment-specific; the exact production pairing matrix for 1.2.0 should be checked in the release notes.
