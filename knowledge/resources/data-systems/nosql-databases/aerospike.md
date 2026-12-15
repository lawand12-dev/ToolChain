---
schema_version: "2.0.0"
id: tech:aerospike
record_revision: 2
kind: database_engine
name: "Aerospike"
aliases: []
summary: "Distributed key-value database providing low-latency reads and writes, hybrid storage indexes, and strong consistency options at scale."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "distributed-systems", "caching", "acid", "open-source", "self-hosted"]
maintainer:
  name: "Aerospike"
  type: company
  url: "https://aerospike.com"
external_ids:
  github_repo: aerospike/aerospike-server
links:
  official_site: "https://aerospike.com/"
  documentation: "https://aerospike.com/docs/"
  repository: "https://github.com/aerospike/aerospike-server"
license:
  spdx: "AGPL-3.0-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Aerospike Community Edition server is AGPL-3.0 open source; enterprise features and managed offerings are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "Java", "Python", "C"]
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
  latest_stable: "8.2.0.1"
  lts: null
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2022-04-05'
    - major: '5'
      status: eol
      released_at: '2022-03-31'
      snapshot_path: "knowledge/versions/tech-aerospike/5.md"
      migration_url: "https://api.github.com/repos/aerospike/aerospike-server/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2022-04-27'
    - major: '7'
      status: unknown
      released_at: '2023-11-15'
    - major: '8'
      status: current
      released_at: '2025-01-23'
fit:
  use_when:
    - {statement: "Applications need sub-millisecond key-value reads and writes replicated across a cluster with predictable latency.", evidence_ids: ["ev-002"]}
    - {statement: "Session, profile, and feature-store workloads need hybrid memory and flash indexes over large key spaces.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your access patterns need ad hoc relational queries and joins, or your license policy forbids AGPL-3.0 components.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Aerospike trades query flexibility for latency and scale; data modelling must be key-centric from the start.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both serve low-latency key-based access; Aerospike is a distributed persisted database while Redis is primarily an in-memory data structure server.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cassandra, relation: alternative_to, status: conditional, conditions: "Both distribute key-based data across nodes; Aerospike optimizes single-record latency while Cassandra optimizes linear write scaling.", evidence_ids: ["ev-002"]}
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Aerospike documents Kubernetes deployment options including Helm and kubectl."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable cluster authentication and TLS, scope client policies per application, and restrict administrative interfaces."
lock_in:
  level: medium
  notes: "AGPL-3.0 server with Aerospike-specific client APIs and data modelling; records remain exportable key-value data."
evidence:
  - {id: ev-001, claim: "Aerospike server GitHub repository publishes the server under the AGPL-3.0 license for the community edition.", source_url: "https://github.com/aerospike/aerospike-server", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Aerospike documentation covers clusters, namespaces, indexes, replication, and client APIs.", source_url: "https://aerospike.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official aerospike/aerospike-server release 8.2.0.1 confirms latest stable version 8.2.0.1.", source_url: "https://github.com/aerospike/aerospike-server/releases/tag/8.2.0.1", source_tier: "tier1_official_primary", version_scope: "8.2.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official aerospike/aerospike-server releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/aerospike/aerospike-server/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official aerospike/aerospike-server releases page lists versioned Aerospike Database server releases."
    source_url: "https://github.com/aerospike/aerospike-server/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Aerospike documentation covers installing and deploying Aerospike on Kubernetes, including Helm and kubectl deployment guides."
    source_url: "https://aerospike.com/docs/kubernetes/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Aerospike enterprise feature boundaries and managed pricing were not verified in this record."
spec:
  data_model: "distributed_key_value"
  query_languages: ["Key-Value API", "Aerospike SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed", "managed"]
---

# Aerospike

## Overview
Aerospike is a distributed key-value database designed for predictable low latency at scale. It replicates records across cluster nodes, indexes data in memory while storing records on flash or disk, and exposes bin-based records through client drivers.

## When to use
- Applications need sub-millisecond key-value reads and writes replicated across a cluster with predictable latency.
- Session, profile, and feature-store workloads need hybrid memory and flash indexes over large key spaces.

## When to avoid
- Your access patterns need ad hoc relational queries and joins, or your license policy forbids AGPL-3.0 components.

## Installation and setup
```bash
docker run -d --name aerospike -p 3000:3000 aerospike/aerospike-server-enterprise:latest
```

## Configuration and usage
```python
from aerospike import Client
client = Client({'hosts': [('127.0.0.1', 3000)]}).connect()
client.put(('test', 'users', 'user1'), {'name': 'Ada', 'plan': 'pro'})
key, meta, bins = client.get(('test', 'users', 'user1'))
print(bins)
```

## Limitations and trade-offs
- Aerospike trades query flexibility for latency and scale; data modelling must be key-centric from the start.
- Key-centric modelling is mandatory; secondary indexes and queries are intentionally narrower than a relational database.

## Security and trust
- Enable cluster authentication and TLS, scope client policies per application, and restrict administrative interfaces.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Aerospike enterprise feature boundaries and managed pricing were not verified in this record.
