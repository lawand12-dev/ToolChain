---
schema_version: "2.0.0"
id: tech:lmdb
record_revision: 2
kind: database_engine
name: "LMDB"
aliases: []
summary: "Memory-mapped embeddable key-value database providing ACID transactions, ordered cursors, and copy-on-write B-tree storage in-process."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "embedded", "acid", "self-hosted"]
maintainer:
  name: "LMDB contributors"
  type: community
  url: "https://lmdb.tech"
external_ids:
  github_repo: LMDB/lmdb
links:
  official_site: "https://lmdb.tech/"
  documentation: "https://lmdb.tech/doc/"
  repository: "https://github.com/LMDB/lmdb"
license:
  spdx: LicenseRef-OpenLDAP-Public-License-2.8
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LMDB is distributed under the OpenLDAP Public License; this record leaves SPDX null pending exact identifier verification."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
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
  latest_stable: "1.0.1"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "An application needs an embeddable key-value store with ACID transactions and memory-mapped read performance.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads need ordered iteration, multiple named databases, and crash-safe updates without a server process.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need LSM write-optimized ingestion at very high write rates, or an SPDX identifier confirmed for your license policy.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Memory-mapped B-tree reads are fast and transactional, but write scaling and exact license identifier need checks before adoption.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:rocksdb, relation: alternative_to, status: conditional, conditions: "Both embed key-value storage in-process; LMDB uses copy-on-write B-tree pages while RocksDB uses LSM-tree writes.", evidence_ids: ["ev-002"]}
  - {target_id: tech:leveldb, relation: alternative_to, status: conditional, conditions: "Both embed key-value storage in-process; LMDB provides full ACID transactions while LevelDB provides atomic batches only.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "LMDB and SQLite are both embedded databases; LMDB is a key-value store while SQLite is a relational SQL database.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "LMDB runs in-process and memory-maps its data file; treat database files as trusted local state and protect mapping permissions."
lock_in:
  level: low
  notes: "Single-file embedded database with a C API; data can be exported by iteration and rebuilt by other stores."
evidence:
  - {id: ev-001, claim: "LMDB project site publishes the memory-mapped key-value database and its documentation.", source_url: "https://lmdb.tech/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official LMDB documentation covers transactions, named databases, cursors, and memory-mapped operation.", source_url: "https://lmdb.tech/doc/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.0.1 confirmed via Official LMDB GitHub tags page: newest tag LMDB_1.0.1 listed first, above LMDB_1.0.0 and the 0.9.x maintenance line (0.9.36). (accessed 2026-12-12).", "source_url": "https://github.com/LMDB/lmdb/tags", "source_tier": "tier1_official_primary", "version_scope": "1.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: LMDB LICENSE file is the OpenLDAP Foundation licence document with redistribution conditions; no price is charged for the library under those terms (exact SPDX identifier still pending in record). (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/LMDB/lmdb/mdb.master3/libraries/liblmdb/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official LMDB/lmdb liblmdb LICENSE file is the OpenLDAP Public License version 2.8 text."
    source_url: "https://raw.githubusercontent.com/LMDB/lmdb/HEAD/libraries/liblmdb/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact SPDX identifier for the OpenLDAP Public License was not verified; license.spdx is intentionally null."
  - "LMDB maintenance status and commercial support offerings were not verified in this record."
spec:
  data_model: "ordered_key_value_map"
  query_languages: ["Key-Value API"]
  acid_support: true
  deployment_modes: ["embedded"]
---

# LMDB

## Overview
LMDB is an embeddable key-value database that memory-maps a copy-on-write B-tree into the application address space. Readers never block writers, every update is an ACID transaction, and cursors provide ordered range access without a separate server.

## When to use
- An application needs an embeddable key-value store with ACID transactions and memory-mapped read performance.
- Workloads need ordered iteration, multiple named databases, and crash-safe updates without a server process.

## When to avoid
- You need LSM write-optimized ingestion at very high write rates, or an SPDX identifier confirmed for your license policy.

## Installation and setup
```bash
git clone https://github.com/LMDB/lmdb.git && cd lmdb/libraries/liblmdb && make -j4
```

## Configuration and usage
```c
MDB_env *env; mdb_env_open(&env, "/tmp/lmdb", 0, 0664);
MDB_txn *txn; mdb_txn_begin(env, NULL, 0, &txn);
MDB_dbi dbi; mdb_dbi_open(txn, NULL, 0, &dbi);
MDB_val key = {3, "k1"}, data = {2, "v1"};
mdb_put(txn, dbi, &key, &data, 0); mdb_txn_commit(txn);
```

## Limitations and trade-offs
- Memory-mapped B-tree reads are fast and transactional, but write scaling and exact license identifier need checks before adoption.
- A single writer at a time and map-size limits suit embedded use; distributed replication is left to the embedding application.

## Security and trust
- LMDB runs in-process and memory-maps its data file; treat database files as trusted local state and protect mapping permissions.
- Run database files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact SPDX identifier for the OpenLDAP Public License was not verified; license.spdx is intentionally null. LMDB maintenance status and commercial support offerings were not verified in this record.
