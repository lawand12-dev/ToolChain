---
schema_version: "2.0.0"
id: tech:foundationdb
record_revision: 2
kind: database_engine
name: "FoundationDB"
aliases: []
summary: "Distributed ordered key-value store providing ACID transactions on which higher-level document, relational, and graph data models are layered."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "acid", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "FoundationDB contributors"
  type: community
  url: "https://www.foundationdb.org"
external_ids:
  github_repo: apple/foundationdb
links:
  official_site: "https://www.foundationdb.org/"
  documentation: "https://apple.github.io/foundationdb/"
  repository: "https://github.com/apple/foundationdb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "FoundationDB is Apache-2.0 open source; hosted deployments are operated by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Python", "Java", "Go"]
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
  latest_stable: "7.4.8"
  lts: null
  tracked_majors:
    - major: '6'
      status: eol
      released_at: '2018-08-02'
      eol_at: '2022-11-02'
    - major: '7'
      status: current
      released_at: '2021-12-07'
    - major: '8'
      status: unknown
      released_at: '2026-10-02'
fit:
  use_when:
    - {statement: "Your system needs a distributed ACID key-value foundation to build a custom data model on top of.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads need strict serializable transactions over sharded ordered keys at scale.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a ready-made document or relational database with built-in query engines and secondary indexes.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "FoundationDB supplies ordered keys and transactions only; indexes, queries, and schema layers are yours to build or adopt.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:etcd, relation: alternative_to, status: conditional, conditions: "Both are distributed key-value stores; FoundationDB offers general ACID transactions while etcd focuses on coordination metadata.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cassandra, relation: alternative_to, status: conditional, conditions: "Both scale across nodes; FoundationDB gives ordered ACID keys while Cassandra gives wide-column eventual consistency.", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FoundationDB README recommends the official foundationdb/build Docker image for building FDB."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable cluster-file TLS and authentication for production; storage processes must not accept unauthenticated clients."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but application data modeled directly on FoundationDB keys makes migration a schema redesign."
evidence:
  - {id: ev-001, claim: "FoundationDB GitHub repository publishes the distributed database under the Apache License 2.0.", source_url: "https://github.com/apple/foundationdb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official FoundationDB documentation describes the ordered key-value API, ACID transactions, and layer design.", source_url: "https://apple.github.io/foundationdb/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apple/foundationdb release 7.4.8 confirms version 7.4.8 exists as a published GitHub release.", source_url: "https://github.com/apple/foundationdb/releases/tag/7.4.8", source_tier: "tier1_official_primary", version_scope: "7.4.8", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apple/foundationdb releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/apple/foundationdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official apple/foundationdb releases page lists versioned releases used to classify tracked majors."
    source_url: "https://github.com/apple/foundationdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official FoundationDB README states the foundationdb/build Docker container tracks the build dependencies and is the recommended method of building FDB."
    source_url: "https://raw.githubusercontent.com/apple/foundationdb/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Managed FoundationDB cloud offerings and support terms were not verified in this record."
spec:
  data_model: "distributed_ordered_key_value"
  query_languages: ["Key-Value API"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# FoundationDB

## Overview
FoundationDB is a distributed ordered key-value store that provides ACID transactions with strict serializability. It is designed as a foundation layer: document, relational, and graph databases are built on top of its key-value API rather than shipped inside it.

## When to use
- Your system needs a distributed ACID key-value foundation to build a custom data model on top of.
- Workloads need strict serializable transactions over sharded ordered keys at scale.

## When to avoid
- You want a ready-made document or relational database with built-in query engines and secondary indexes.

## Installation and setup
```bash
docker run -d --name fdb -p 4501:4501 foundationdb/foundationdb:latest
```

## Configuration and usage
```python
import foundationdb as fdb

fdb.open()
@fdb.transactional
def increment(tr, key):
    tr[key] = str(int(tr[key]) + 1) if key in tr else "1"

increment(b"counter")
```

## Limitations and trade-offs
- FoundationDB supplies ordered keys and transactions only; indexes, queries, and schema layers are yours to build or adopt.
- Transactions have size and duration limits; large read-modify-write sets need key design that keeps conflicts rare.

## Security and trust
- Enable cluster-file TLS and authentication for production; storage processes must not accept unauthenticated clients.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Managed FoundationDB cloud offerings and support terms were not verified in this record.
