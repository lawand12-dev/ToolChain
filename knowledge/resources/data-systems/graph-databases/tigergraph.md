---
schema_version: "2.0.0"
id: tech:tigergraph
record_revision: 2
kind: database_engine
name: "TigerGraph"
summary: "Distributed property-graph database and analytics platform for deep-link queries, fraud detection, and graph analytics workloads."
primary_category: data-systems
subcategory: graph-databases
tags: ["graph-database", "distributed-systems", "analytics", "self-hosted"]
maintainer:
  name: "TigerGraph"
  type: company
  url: "https://www.tigergraph.com"
links:
  official_site: "https://www.tigergraph.com"
  documentation: "https://docs.tigergraph.com/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "TigerGraph is a proprietary subscription platform; pricing tiers and node limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Savanna Free Trial
      price_usd_month: 0
      summary: $0 per GB/month for 24-7 service, US/Tier 1; up to 32 vCPUs and 256GB RAM per workspace, with 1 R/W workspace and 2 read-only workspaces.
    - name: Savanna
      price_usd_month: null
      summary: $45 per GB/month for 24-7 service, US/Tier 1; up to 512 vCPUs and 4 TB RAM per workspace. Price is usage-based per GB, not a fixed monthly plan price.
    - name: Savanna Business Critical
      price_usd_month: null
      summary: $126 per GB/month for 24-7 service, US/Tier 1; includes multi-zone availability and performance and 99.95% uptime. Price is usage-based per GB, not a fixed monthly plan price.
    - name: TigerGraph Community
      price_usd_month: 0
      summary: Free; single server with up to 300 GB graph and vector storage.
    - name: TigerGraph Enterprise
      price_usd_month: null
      summary: Business Critical; contact sales for pricing.
platforms: ["linux", "cloud"]
languages: ["GSQL", "Cypher"]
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
  latest_stable: "4.2.7"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Workloads need multi-hop traversals and pattern queries over large connected datasets.", evidence_ids: ["ev-002"]}
    - {statement: "Fraud or recommendation features depend on link analysis across entities.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your data is tabular or document-shaped and graph traversal is shallow or incidental.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Graph schema and distributed partitioning must be designed for traversal locality; poor partitioning makes deep queries cross nodes expensively.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both are property-graph databases; TigerGraph emphasizes distributed MPP graph analytics and GSQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:arangodb, relation: alternative_to, status: conditional, conditions: "Both model graphs; TigerGraph is a dedicated distributed graph engine while ArangoDB is multi-model.", evidence_ids: ["ev-002"]}
  - target_id: "tech:janusgraph"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "JanusGraph is an open-source distributed property graph database while TigerGraph is a commercial distributed graph platform."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Graph admin endpoints can mutate schema and data; protect REST and GraphStudio interfaces with authentication and network restrictions."
lock_in:
  level: high
  notes: "GSQL, graph schema, and proprietary engine create significant lock-in despite Cypher support."
evidence:
  - {id: ev-001, claim: "TigerGraph describes its platform as a scalable graph database and analytics platform for connected data.", source_url: "https://www.tigergraph.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official TigerGraph documentation covers GSQL, graph schema, Cypher queries, and distributed deployment.", source_url: "https://docs.tigergraph.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.2.7 confirmed via Official TigerGraph DB 4.2 release notes: newest release section is for 4.2.7 ('Fixed and Improved in 4.2.7'); the 4.3 release-notes page lists only 4.3.0-rc1/rc2 Preview releases, so 4.2.7 is the latest stable.…", "source_url": "https://www.tigergraph.com/docs/tigergraph-server/4.2/release-notes/", "source_tier": "tier1_official_primary", "version_scope": "4.2.7", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official TigerGraph site presents its scalable graph database and analytics platform for connected data."
    source_url: "https://www.tigergraph.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:tigergraph: pricing.tiers (source: https://www.tigergraph.com/pricing/).'
    source_url: https://www.tigergraph.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "TigerGraph subscription pricing and feature tiers were not verified in this record."
spec:
  data_model: "property_graph"
  query_languages: ["GSQL", "Cypher"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# TigerGraph

## Overview
TigerGraph is a distributed property-graph database designed for deep-link queries and graph analytics at scale. It stores vertices and typed edges with a Massively Parallel Processing engine and exposes GSQL and Cypher for traversal and analytics workloads.

## When to use
- Workloads need multi-hop traversals and pattern queries over large connected datasets.
- Fraud or recommendation features depend on link analysis across entities.

## When to avoid
- Your data is tabular or document-shaped and graph traversal is shallow or incidental.

## Installation and setup
```bash
docker run -d --name tigergraph -p 9000:9000 tigergraph/tigergraph:latest
```

## Configuration and usage
```cypher
CREATE (:Person {name: "Ada"})
RETURN ["Ada"] AS names;
```

## Limitations and trade-offs
- Graph schema and distributed partitioning must be designed for traversal locality; poor partitioning makes deep queries cross nodes expensively.
- Licensing is subscription-based; verify node, core, and cloud limits before designing production clusters.

## Security and trust
- Graph admin endpoints can mutate schema and data; protect REST and GraphStudio interfaces with authentication and network restrictions.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. TigerGraph subscription pricing and feature tiers were not verified in this record.
