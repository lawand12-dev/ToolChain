---
schema_version: "2.0.0"
id: tech:leveldb
record_revision: 2
kind: database_engine
name: "LevelDB"
aliases: []
summary: "Lightweight embeddable key-value store using an LSM tree with ordered iteration, snapshots, and atomic batches on local disk."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "embedded", "open-source", "self-hosted"]
maintainer:
  name: "LevelDB contributors"
  type: community
  url: "https://github.com/google/leveldb"
external_ids:
  github_repo: google/leveldb
links:
  official_site: null
  documentation: "https://github.com/google/leveldb/blob/main/doc/index.md"
  repository: "https://github.com/google/leveldb"
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "LevelDB is BSD-3-Clause open source; you operate the process embedding the library."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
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
  latest_stable: "1.23"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2014-09-15"
fit:
  use_when:
    - {statement: "A small application needs an embeddable ordered key-value store with minimal dependencies and predictable behaviour.", evidence_ids: ["ev-002"]}
    - {statement: "Prototypes and tools need snapshots and range iteration over locally persisted records.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need column families, advanced compaction tuning, or a maintained feature-rich engine; consider RocksDB instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Simplicity and small footprint come with fewer features and no built-in transactions beyond atomic WriteBatch updates.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:rocksdb, relation: alternative_to, status: conditional, conditions: "Both are embeddable LSM key-value stores; RocksDB extends the LevelDB design with column families and richer operational controls.", evidence_ids: ["ev-002"]}
  - {target_id: tech:lmdb, relation: alternative_to, status: conditional, conditions: "Both embed key-value storage in-process; LevelDB writes an LSM log while LMDB memory-maps a B-tree.", evidence_ids: ["ev-002"]}
  - target_id: "tech:cpp"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Applications use LevelDB through its C++ API (leveldb/db.h)."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "LevelDB runs in-process; treat database files as trusted local state and validate on-disk data before opening untrusted databases."
lock_in:
  level: low
  notes: "BSD-3-Clause embedded library with a simple API; data files are application-owned and rebuildable from source records."
evidence:
  - {id: ev-001, claim: "LevelDB GitHub repository publishes LevelDB under the BSD 3-Clause license.", source_url: "https://github.com/google/leveldb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official LevelDB documentation covers the LSM design, snapshots, WriteBatch atomicity, and the C++ API.", source_url: "https://github.com/google/leveldb/blob/main/doc/index.md", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official google/leveldb release 1.23 confirms latest stable version 1.23.", source_url: "https://github.com/google/leveldb/releases/tag/1.23", source_tier: "tier1_official_primary", version_scope: "1.23", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official google/leveldb releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/google/leveldb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official LevelDB documentation shows the C++ API, opening a database by including leveldb/db.h and calling leveldb::DB::Open."
    source_url: "https://github.com/google/leveldb/blob/main/doc/index.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "LevelDB maintenance cadence and any successor guidance were not verified in this record."
spec:
  data_model: "ordered_key_value_lsm"
  query_languages: ["Key-Value API"]
  acid_support: false
  deployment_modes: ["embedded"]
---

# LevelDB

## Overview
LevelDB is a small embeddable key-value database from Google. It organizes records in a log-structured merge tree on local disk, offers ordered iteration and snapshots, and keeps the API deliberately minimal for single-process use.

## When to use
- A small application needs an embeddable ordered key-value store with minimal dependencies and predictable behaviour.
- Prototypes and tools need snapshots and range iteration over locally persisted records.

## When to avoid
- You need column families, advanced compaction tuning, or a maintained feature-rich engine; consider RocksDB instead.

## Installation and setup
```bash
git clone https://github.com/google/leveldb.git && cd leveldb && mkdir build && cd build && cmake . && make -j4
```

## Configuration and usage
```cpp
#include <leveldb/db.h>
leveldb::DB* db;
leveldb::Options options; options.create_if_missing = true;
leveldb::DB::Open(options, "/tmp/leveldb", &db);
db->Put(leveldb::WriteOptions(), "k1", "v1");
```

## Limitations and trade-offs
- Simplicity and small footprint come with fewer features and no built-in transactions beyond atomic WriteBatch updates.
- LevelDB offers atomic batches but no multi-operation transactions, column families, or server mode; larger systems use RocksDB.

## Security and trust
- LevelDB runs in-process; treat database files as trusted local state and validate on-disk data before opening untrusted databases.
- Run database files as trusted local data; keep embedded stores out of untrusted multi-tenant processes.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. LevelDB maintenance cadence and any successor guidance were not verified in this record.
