---
schema_version: "2.0.0"
id: tech:orientdb
record_revision: 2
kind: database_engine
name: "OrientDB"
aliases: []
summary: "Multi-model database combining document and graph storage with SQL and Gremlin querying, maintained in a slower maintenance mode."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "graph-database", "open-source", "self-hosted", "sql"]
maintainer:
  name: "OrientDB contributors"
  type: community
  url: "https://orientdb.com"
external_ids:
  github_repo: orientechnologies/orientdb
links:
  official_site: "https://orientdb.com/"
  documentation: "https://orientdb.com/docs/"
  repository: "https://github.com/orientechnologies/orientdb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "OrientDB community edition is Apache-2.0 open source; enterprise support is offered under separate terms not verified here."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "SQL", "Gremlin"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Community development proceeds at maintenance pace with patch releases; verify the roadmap before new adoption."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.2.58"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2013-07-02'
    - major: '2'
      status: unknown
      released_at: '2015-01-20'
    - major: '3'
      status: current
      released_at: '2018-04-13'
fit:
  use_when:
    - {statement: "One database must hold linked records as both documents and traversable graph edges.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads query relationships with SQL or Gremlin rather than application-side joins.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new system and need a fast-moving roadmap, large community, or managed cloud offering.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Maintenance-mode development means slower feature delivery; adopt for its multi-model fit, not for rapid upstream evolution.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both traverse connected data; OrientDB is multi-model document plus graph while Neo4j is a property graph database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both store documents; OrientDB adds first-class graph edges and traversal that MongoDB models only with application joins.", evidence_ids: ["ev-002"]}
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "OrientDB is written in Java, so its server requires a Java runtime."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Require authentication and TLS for remote connections and do not expose the binary or HTTP ports without access controls."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but multi-model schemas mixing documents and edges require redesign to move to a single-model store."
evidence:
  - {id: ev-001, claim: "OrientDB GitHub repository publishes OrientDB under the Apache License 2.0 and continues patch releases on the 3.2.x line.", source_url: "https://github.com/orientechnologies/orientdb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official OrientDB documentation covers the multi-model engine, SQL dialect, and Gremlin support.", source_url: "https://orientdb.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official orientechnologies/orientdb release 3.2.58 confirms latest stable version 3.2.58.", source_url: "https://github.com/orientechnologies/orientdb/releases/tag/3.2.58", source_tier: "tier1_official_primary", version_scope: "3.2.58", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official orientechnologies/orientdb releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/orientechnologies/orientdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official orientechnologies/orientdb releases page lists versioned OrientDB releases."
    source_url: "https://github.com/orientechnologies/orientdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OrientDB repository README states OrientDB is written in Java."
    source_url: "https://raw.githubusercontent.com/orientechnologies/orientdb/develop/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "OrientDB maintenance cadence, enterprise edition terms, and long-term roadmap were not verified in this record."
spec:
  data_model: "multi_model_document_graph"
  query_languages: ["SQL", "Gremlin", "Cypher"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# OrientDB

## Overview
OrientDB is a multi-model NoSQL database that stores documents and graph vertices and edges in one engine. Records can be queried with an SQL dialect or traversed as a graph with Gremlin, and clusters replicate data across nodes. Development is in maintenance mode, with patch releases rather than rapid feature evolution.

## When to use
- One database must hold linked records as both documents and traversable graph edges.
- Workloads query relationships with SQL or Gremlin rather than application-side joins.

## When to avoid
- You are starting a new system and need a fast-moving roadmap, large community, or managed cloud offering.

## Installation and setup
```bash
docker run -d --name orientdb -p 2424:2424 -p 2480:2480 -e ORIENTDB_ROOT_PASSWORD=root orientdb/orientdb:latest
```

## Configuration and usage
```sql
CREATE CLASS Customer EXTENDS V;
CREATE CLASS Order EXTENDS V;
CREATE CLASS Placed EXTENDS E;
SELECT FROM (SELECT EXPAND(out('Placed')) FROM Customer WHERE name = 'Ada');
```

## Limitations and trade-offs
- Maintenance-mode development means slower feature delivery; adopt for its multi-model fit, not for rapid upstream evolution.
- Maintenance pace limits new features and integrations; budget evaluation effort for support and upgrade risk before standardizing on it.

## Security and trust
- Require authentication and TLS for remote connections and do not expose the binary or HTTP ports without access controls.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Software status is `maintenance` in this record; factor the maintenance pace into adoption decisions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. OrientDB maintenance cadence, enterprise edition terms, and long-term roadmap were not verified in this record.
