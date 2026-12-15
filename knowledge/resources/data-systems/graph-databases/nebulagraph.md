---
schema_version: "2.0.0"
id: tech:nebulagraph
record_revision: 2
kind: database_engine
name: "NebulaGraph"
aliases: []
summary: "Distributed property graph database providing nGQL querying, schema tags and edges, and horizontally scalable graph storage."
primary_category: data-systems
subcategory: graph-databases
tags: ["graph-database", "distributed-systems", "open-source", "self-hosted", "sql"]
maintainer:
  name: "NebulaGraph"
  type: company
  url: "https://www.nebulagraph.io"
external_ids:
  github_repo: vesoft-inc/nebula
links:
  official_site: "https://www.nebulagraph.io/"
  documentation: "https://docs.nebulagraph.io/"
  repository: "https://github.com/vesoft-inc/nebula"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "NebulaGraph is Apache-2.0 open source; enterprise features and managed offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["nGQL", "C++"]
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
  latest_stable: "3.8.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-05-14'
    - major: '1'
      status: unknown
      released_at: '2020-06-10'
    - major: '2'
      status: unknown
      released_at: '2021-10-25'
    - major: '3'
      status: current
      released_at: '2022-02-16'
fit:
  use_when:
    - {statement: "Graph workloads need distributed storage and traversal across many nodes with a defined schema of tags and edge types.", evidence_ids: ["ev-002"]}
    - {statement: "Fraud, recommendation, and knowledge-graph applications must scale graph queries beyond one server.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your graph is small enough for a single-node engine, or you require Cypher compatibility with existing Neo4j queries.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Distributed graph storage scales traversal, at the cost of learning nGQL and operating storage, meta, and query services.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both are property graph databases; NebulaGraph is distributed-first with nGQL while Neo4j centers on single-server Cypher ecosystems.", evidence_ids: ["ev-002"]}
  - {target_id: tech:janusgraph, relation: alternative_to, status: conditional, conditions: "Both are distributed property graph databases; NebulaGraph ships its own storage engine while JanusGraph runs on pluggable backends.", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Deploy NebulaGraph with Docker per the official quick-start workflow."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable authentication on graphd, restrict storage ports to the cluster network, and enable TLS where supported."
lock_in:
  level: low
  notes: "Apache-2.0 distributed engine with nGQL-specific schema and queries; graph data exports remain portable records."
evidence:
  - {id: ev-001, claim: "NebulaGraph GitHub repository publishes NebulaGraph under the Apache License 2.0.", source_url: "https://github.com/vesoft-inc/nebula", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official NebulaGraph documentation covers spaces, tags and edge types, nGQL, and cluster deployment.", source_url: "https://docs.nebulagraph.io/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vesoft-inc/nebula release v3.8.0 confirms latest stable version 3.8.0.", source_url: "https://github.com/vesoft-inc/nebula/releases/tag/v3.8.0", source_tier: "tier1_official_primary", version_scope: "3.8.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vesoft-inc/nebula releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/vesoft-inc/nebula/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vesoft-inc/nebula releases page lists versioned releases with publication dates."
    source_url: "https://github.com/vesoft-inc/nebula/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official NebulaGraph manual provides a Deploy NebulaGraph using Docker quick-start workflow."
    source_url: "https://docs.nebula-graph.io/3.8.0/2.quick-start/1.quick-start-workflow/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "NebulaGraph enterprise and managed service feature boundaries were not verified in this record."
spec:
  data_model: "property_graph"
  query_languages: ["nGQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed", "managed"]
---

# NebulaGraph

## Overview
NebulaGraph is a distributed property graph database built for large-scale graph storage and querying. A space defines schema tags and edge types, storage nodes hold partitions of the graph, and graphd answers nGQL traversals across the cluster.

## When to use
- Graph workloads need distributed storage and traversal across many nodes with a defined schema of tags and edge types.
- Fraud, recommendation, and knowledge-graph applications must scale graph queries beyond one server.

## When to avoid
- Your graph is small enough for a single-node engine, or you require Cypher compatibility with existing Neo4j queries.

## Installation and setup
```bash
docker run -d --name nebulagraph -p 9669:9669 vesoft/nebula-graphd:latest --host=0.0.0.0
```

## Configuration and usage
```ngql
CREATE SPACE demo (vid_type = FIXED_STRING(20));
USE demo;
CREATE TAG person (name string);
INSERT VERTEX person(name) VALUES "ada":("Ada");
GO FROM "ada" OVER knows;
```

## Limitations and trade-offs
- Distributed graph storage scales traversal, at the cost of learning nGQL and operating storage, meta, and query services.
- Operating graphd, storaged, and metad as a cluster is real platform work; schema changes and balancing need planning.

## Security and trust
- Enable authentication on graphd, restrict storage ports to the cluster network, and enable TLS where supported.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. NebulaGraph enterprise and managed service feature boundaries were not verified in this record.
