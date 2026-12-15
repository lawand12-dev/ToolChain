---
schema_version: "2.0.0"
id: tech:ignite
record_revision: 2
kind: database_engine
name: "Apache Ignite"
aliases: ["Ignite"]
summary: "Distributed in-memory database and cache combining key-value access, SQL tables, transactions, and compute colocation across a cluster."
primary_category: data-systems
subcategory: caching-kv
tags: ["caching", "distributed-systems", "sql", "acid", "open-source", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://ignite.apache.org"
external_ids:
  github_repo: apache/ignite
links:
  official_site: "https://ignite.apache.org/"
  documentation: "https://ignite.apache.org/docs/latest/"
  repository: "https://github.com/apache/ignite"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Ignite is Apache-2.0 open source; managed offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "SQL", "Python"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.1.0
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Applications need distributed caching with SQL tables and transactions colocated with data in one cluster.", evidence_ids: ["ev-002"]}
    - {statement: "Hot data must fit an in-memory working set replicated across nodes in a self-hosted cluster.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is a simple cache-only deployment that does not need SQL, transactions, or compute colocation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ignite adds server nodes, persistence options, and affinity configuration beyond a cache process; sizing memory per node is critical.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hazelcast, relation: alternative_to, status: conditional, conditions: "Both are distributed in-memory data grids; Ignite emphasizes SQL and persistence while Hazelcast centers on IMDG features.", evidence_ids: ["ev-002"]}
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both serve cached data over a network; Ignite adds SQL tables and distributed transactions colocated with compute.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:geode", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Ignite and Geode are both distributed in-memory data grids; Ignite emphasizes SQL tables and persistence.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable Ignite authentication, TLS, and authorization for non-local clusters; unauthenticated nodes can join by discovery."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but cache modes, affinity functions, and SQL schema conventions are Ignite-specific shapes."
evidence:
  - {id: ev-001, claim: "Apache Ignite GitHub repository publishes Ignite under the Apache License 2.0.", source_url: "https://github.com/apache/ignite", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Ignite documentation describes caches, SQL tables, persistence, transactions, and cluster deployment.", source_url: "https://ignite.apache.org/docs/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Apache archive directory for Ignite 3.1.0 lists the ignite-3.1.0 distribution artifacts."
    source_url: "https://archive.apache.org/dist/ignite/3.1.0/"
    source_tier: "tier1_official_primary"
    version_scope: "3.1.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Ignite 2.x versus 3.x deployment and API differences should be confirmed against the pinned release."
spec:
  data_model: "distributed_in_memory_key_value_and_sql"
  query_languages: ["SQL", "Key-Value API", "Java API"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# Apache Ignite

## Overview
Apache Ignite is a distributed data grid that keeps data in memory across server nodes. It exposes key-value caches and SQL tables with transactions, optional disk persistence, and affinity routing that colocates compute with the data it processes.

## When to use
- Applications need distributed caching with SQL tables and transactions colocated with data in one cluster.
- Hot data must fit an in-memory working set replicated across nodes in a self-hosted cluster.

## When to avoid
- Your workload is a simple cache-only deployment that does not need SQL, transactions, or compute colocation.

## Installation and setup
```bash
docker run -d --name ignite -p 10800:10800 -p 11211:11211 apacheignite/ignite:latest
```

## Configuration and usage
```sql
CREATE TABLE orders (
  id LONG PRIMARY KEY,
  customer VARCHAR,
  total DOUBLE
) WITH "AFFINITY_KEY=id";
INSERT INTO orders (id, customer, total) VALUES (1, 'ada', 42.50);
```

## Limitations and trade-offs
- Ignite adds server nodes, persistence options, and affinity configuration beyond a cache process; sizing memory per node is critical.
- Cache and atomicity modes change consistency guarantees; choose transactional caches deliberately per table.

## Security and trust
- Enable Ignite authentication, TLS, and authorization for non-local clusters; unauthenticated nodes can join by discovery.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Ignite 2.x versus 3.x deployment and API differences should be confirmed against the pinned release.
