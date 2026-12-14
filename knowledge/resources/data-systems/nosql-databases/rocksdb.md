---
schema_version: "2.0.0"
id: tech:rocksdb
record_revision: 1
kind: database_engine
name: "RocksDB"
aliases: []
summary: "Embeddable LSM-tree key-value storage engine providing ordered keys, snapshots, and fast writes inside applications and database systems."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "embedded", "open-source", "self-hosted", "performance"]
maintainer:
  name: "RocksDB contributors"
  type: community
  url: "https://rocksdb.org"
external_ids:
  github_repo: facebook/rocksdb
links:
  official_site: "https://rocksdb.org/"
  documentation: "https://rocksdb.org/docs/"
  repository: "https://github.com/facebook/rocksdb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "RocksDB is dual-licensed under Apache-2.0 and GPLv2; this record records the Apache-2.0 SPDX identifier."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "C"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "11.14.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2015-04-03'
    - major: '4'
      status: eol
      released_at: '2015-10-21'
      snapshot_path: "knowledge/versions/tech-rocksdb/4.md"
      migration_url: "https://api.github.com/repos/facebook/rocksdb/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2017-01-06'
      snapshot_path: "knowledge/versions/tech-rocksdb/5.md"
      migration_url: "https://api.github.com/repos/facebook/rocksdb/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2019-04-16'
      snapshot_path: "knowledge/versions/tech-rocksdb/6.md"
      migration_url: "https://api.github.com/repos/facebook/rocksdb/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2022-03-12'
      snapshot_path: "knowledge/versions/tech-rocksdb/7.md"
      migration_url: "https://api.github.com/repos/facebook/rocksdb/releases?per_page=100&page=1"
    - major: '8'
      status: unknown
      released_at: '2023-03-18'
    - major: '9'
      status: unknown
      released_at: '2024-03-19'
    - major: '10'
      status: unknown
      released_at: '2025-03-31'
    - major: '11'
      status: current
      released_at: '2026-04-07'
fit:
  use_when:
    - {statement: "An application or database engine needs an embeddable ordered key-value store with high write throughput on local disk.", evidence_ids: ["ev-002"]}
    - {statement: "Storage engines need compaction tuning, snapshots, checkpoints, and column families under application control.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a network database server with its own query language, replication, and multi-client transactions out of the box.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "LSM performance and embeddability come with application-owned compaction, backup, and durability tuning.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:leveldb, relation: alternative_to, status: conditional, conditions: "Both are embeddable ordered key-value stores; RocksDB adds column families, richer compaction, and broader features beyond LevelDB.", evidence_ids: ["ev-002"]}
  - {target_id: tech:lmdb, relation: alternative_to, status: conditional, conditions: "Both embed key-value storage in-process; RocksDB uses LSM-tree writes while LMDB uses memory-mapped B-tree pages.", evidence_ids: ["ev-002"]}
  - {target_id: tech:foundationdb, relation: works_with, status: conditional, conditions: "FoundationDB-style and other distributed layers can build ordered key-value APIs on embeddable storage designs like RocksDB.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "RocksDB runs in-process; treat database files as trusted local state and validate on-disk data before opening untrusted databases."
lock_in:
  level: low
  notes: "Open-source embedded engine with application-defined schemas; data remains in standard files you can reopen with other LSM tools."
evidence:
  - {id: ev-001, claim: "RocksDB GitHub repository states RocksDB is available under both Apache License 2.0 and GPLv2 terms.", source_url: "https://github.com/facebook/rocksdb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official RocksDB documentation covers LSM trees, column families, compaction, snapshots, and transactions.", source_url: "https://rocksdb.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms facebook/rocksdb latest stable version 11.14.0 (accessed 2026-12-12).","source_url":"https://github.com/facebook/rocksdb/releases/tag/v11.14.0","source_tier":"tier2_registry_advisory","version_scope":"11.14.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rocksdb: versions.tracked_majors (source: https://github.com/facebook/rocksdb/releases).'
    source_url: https://github.com/facebook/rocksdb/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/facebook/rocksdb/releases?per_page=100&page=1). github releases facebook/rocksdb: major 3 last tag v3.10 published 2015-04-03; major 5 first ta…'
    source_url: https://api.github.com/repos/facebook/rocksdb/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "RocksDB dual-license selection for a specific distribution was not verified in this record."
spec:
  data_model: "ordered_key_value_lsm"
  query_languages: ["Key-Value API"]
  acid_support: true
  deployment_modes: ["embedded", "self_hosted"]
---

# RocksDB

## Overview
RocksDB is an embeddable key-value storage engine built on a log-structured merge tree. Applications link it directly, organize data into column families, and control compaction, snapshots, and checkpoints to sustain high write rates on local storage.

## When to use
- An application or database engine needs an embeddable ordered key-value store with high write throughput on local disk.
- Storage engines need compaction tuning, snapshots, checkpoints, and column families under application control.

## When to avoid
- You need a network database server with its own query language, replication, and multi-client transactions out of the box.

## Installation and setup
```bash
git clone https://github.com/facebook/rocksdb.git && cd rocksdb && make -j4 shared_lib
```

## Configuration and usage
```cpp
#include <rocksdb/db.h>
rocksdb::DB* db;
rocksdb::DB::Open(rocksdb::Options(), "/tmp/rocksdb", &db);
db->Put(rocksdb::WriteOptions(), "orders:1", "paid");
std::string v; db->Get(rocksdb::ReadOptions(), "orders:1", &v);
```

## Limitations and trade-offs
- LSM performance and embeddability come with application-owned compaction, backup, and durability tuning.
- Single-process embedding leaves replication, failover, and multi-node coordination to the embedding system.

## Security and trust
- RocksDB runs in-process; treat database files as trusted local state and validate on-disk data before opening untrusted databases.
- Run database files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. RocksDB dual-license selection for a specific distribution was not verified in this record.
