---
schema_version: "2.0.0"
id: "tech:berkeley-db"
record_revision: 2
kind: "database_engine"
name: "Berkeley DB"
aliases: ["Oracle Berkeley DB", "BDB"]
summary: "Embeddable key-value database library (Oracle Berkeley DB) providing BTree, Hash, Queue, and Recno access methods with cursors, secondary indexes, locking, transactions, and replication in-process."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["nosql", "embedded", "acid", "self-hosted"]
maintainer: {name: "Oracle Corporation", type: "company", url: "https://docs.oracle.com/database/bdb181/html/index.html"}
links: {official_site: "https://docs.oracle.com/database/bdb181/html/index.html", documentation: "https://docs.oracle.com/database/bdb181/html/gsg/C/index.html", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Sleepycat
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Licensing varies by package source and release: from 18.1, Oracle Technology Network packages are AGPL v3 while Oracle Software Data Cloud packages use the Oracle Master Agreement. SPDX left null."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: AGPL v3 (OTN packages)
      price_usd_month: 0
      summary: Licensed under GNU AGPL version 3; approved by the Open Source Initiative.
    - name: Oracle Master Agreement (OSDC packages)
      price_usd_month: null
      summary: Licensed under the Oracle Master Agreement; commercial terms, no monthly price stated.
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++", "Java"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Mature legacy embedded library: fetched Oracle docs are the 18.1 line (Library 18.1.32, Feb 2019); treat as maintenance-mode, not a fast-moving release train."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "18.1"
  lts: null
  tracked_majors: [{"major": "18", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "An existing or new embedded application needs in-process BTree/Hash/Queue/Recno key-value storage with cursors and secondary indexes under application control.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain a legacy system already embedding Berkeley DB and need transactional, locking, or replicated behaviour documented for the 18.1 line.", evidence_ids: ["ev-002", "ev-003"]}
  avoid_when:
    - {statement: "You need a network database server with SQL, multi-client access, and managed operations out of the box; Berkeley DB is an embedded library.", evidence_ids: ["ev-003"]}
    - {statement: "You cannot accept the applicable Oracle package terms (AGPL v3 for OTN 18.1 packages, or Oracle Master Agreement for OSDC packages).", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Proven embedded key-value engine with transactions and replication options, traded against legacy maintenance status and source-dependent licensing.", evidence_ids: ["ev-001", "ev-002", "ev-003"]}
relationships:
  - {target_id: "tech:rocksdb", relation: "alternative_to", status: "conditional", conditions: "Both embed key-value storage in-process; RocksDB is an actively developed LSM engine while Berkeley DB offers BTree/Hash/Queue/Recno access methods.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:lmdb", relation: "alternative_to", status: "conditional", conditions: "Both embed key-value storage in-process; LMDB uses memory-mapped B-tree pages while Berkeley DB uses file-based access methods with locking/transactions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "alternative_to", status: "conditional", conditions: "Both embed storage in applications; SQLite provides a relational SQL database file while Berkeley DB provides key-value access methods.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Runs in-process with the privileges of the host app: protect database files as trusted state, validate data before opening untrusted databases, and confirm package license terms."
evidence:
  - {id: "ev-001", claim: "Oracle 18.1 license-change page states OTN packages are licensed under AGPL version 3 from 18.1, OSDC packages under the Oracle Master Agreement, and example code under UPL.", source_url: "https://docs.oracle.com/database/bdb181/html/installation/license_change.html", source_tier: "tier1_official_primary", version_scope: "18.1", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Oracle C Getting Started contents cover BTree, Hash, Queue, and Recno access methods, cursors, secondary databases/indexes, and locking configuration.", source_url: "https://docs.oracle.com/database/bdb181/html/gsg/C/index.html", source_tier: "tier1_official_primary", version_scope: "18.1.32", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Oracle Berkeley DB 18.1 index lists Library 18.1.32 (February 19, 2019) with C/C++/Java APIs plus transaction-processing and replication guides.", source_url: "https://docs.oracle.com/database/bdb181/html/index.html", source_tier: "tier1_official_primary", version_scope: "18.1.32", observed_at: "2026-12-11"}
  - {"id": "ev-004", "claim": "Latest stable version 18.1 confirmed via Oracle Berkeley DB downloads page lists the current product download as 'Berkeley DB 18.1' (V997917-01.zip); the record's docs link is the bdb181 (18.1) manual set. (accessed 2026-12-12).", "source_url": "https://www.oracle.com/database/technologies/related/berkeleydb-downloads.html", "source_tier": "tier1_official_primary", "version_scope": "18.1", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Oracle dual licensing: open source license permits use at no charge under redistribution/source conditions; otherwise purchase a license, pricing by contacting Oracle (no amount on page). (accessed 2026-12-12).", "source_url": "https://www.oracle.com/database/technologies/related/berkeleydb/berkeleydb-licensing.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Oracle Berkeley DB 18.1 license-change page states OTN packages are licensed under AGPL version 3 from 18.1, OSDC packages under the Oracle Master Agreement, and example code under UPL."
    source_url: "https://docs.oracle.com/database/bdb181/html/installation/license_change.html"
    source_tier: "tier1_official_primary"
    version_scope: "18.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Oracle Berkeley DB 18.1 license-change page distinguishes OTN AGPL packages, OSDC Oracle Master Agreement packages, and UPL example code."
    source_url: "https://docs.oracle.com/database/bdb181/html/installation/license_change.html"
    source_tier: "tier1_official_primary"
    version_scope: "18.1"
    observed_at: "2026-12-15"
unknowns:
  - "SPDX is null: from 18.1, OTN packages are AGPL v3 but OSDC packages use the Oracle Master Agreement, and pre-18.1 releases used older terms; confirm exact package terms."
  - "Latest release and support status are not pinned here; fetched docs are 18.1.32 (Feb 2019). Check Oracle downloads/support before new adoption."
spec:
  data_model: "key_value (Btree/Hash/Queue/Recno access methods)"
  query_languages: ["Key-Value API"]
  acid_support: true
  deployment_modes: ["embedded"]
  indexing_engines: ["secondary databases/indexes"]
  replication_modes: ["replication guides for C/C++/Java in 18.1 docs"]
  wire_protocol: null
  extension_ecosystem: null
  backup_pitr: null
---

# Berkeley DB
## Overview
Oracle Berkeley DB is a mature embeddable key-value database library. Applications link it in-process and choose BTree, Hash, Queue, or Recno access methods, using cursors, secondary indexes, locking, and (in transactional environments) transactions and replication. The fetched Oracle document line is 18.1.32 from February 2019, so treat it as maintenance-mode legacy infrastructure rather than a fast-moving platform.
## When to use
- An embedded application needs in-process BTree/Hash/Queue/Recno storage with cursors and secondary indexes.
- You maintain a legacy system already embedding Berkeley DB and need its documented transactional or locking behaviour.
## When to avoid
- You need a network database server with SQL and managed operations; Berkeley DB is a library.
- You cannot accept the applicable Oracle package terms for your download source and release (ev-001).
## Installation and setup
There is no single package-manager install: download the Oracle Berkeley DB package for your platform from Oracle, following the 18.1 Build/Installation guide, and confirm which license applies to that package source before linking it:
```bash
# download the Berkeley DB 18.1 package for your platform from Oracle (see Build/Installation guide)
# then build/link the C library into your application per the C API reference
ls /path/to/berkeley-db/lib
```
## Configuration and usage
Minimal C shape; confirm flags and error handling in the 18.1 C API reference for your pinned package:
```c
#include <db.h>
DB *db = NULL;
db_create(&db, NULL, 0);
db->open(db, NULL, "orders.db", NULL, DB_BTREE, DB_CREATE, 0644);
DBT key = {0}, val = {0};
key.data = "orders:1"; key.size = sizeof("orders:1");
val.data = "paid"; val.size = sizeof("paid");
db->put(db, NULL, &key, &val, 0);
db->close(db, 0);
```
## Limitations and trade-offs
- Legacy maintenance status: the fetched 18.1 docs date to 2019, so verify Oracle support before new adoption.
- Licensing depends on package source and release (ev-001), which complicates redistribution.
- Replication and transactions are library features you operate yourself, not a managed service.
## Security and trust
- Berkeley DB runs in-process; database files are trusted local state — validate before opening untrusted databases.
- Record which Oracle package terms (AGPL v3 or Oracle Master Agreement) govern the exact artifact you ship.
## Version notes
- Fetched docs are Library 18.1.32 (February 19, 2019); latest stable is not pinned here (null per policy).
- Pre-18.1 applications used older license terms; the 18.1 license change (ev-001) must be reviewed before upgrading.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | From 18.1: OTN=AGPL v3, OSDC=Oracle Master Agreement, examples=UPL | docs.oracle.com | 2026-12-11 |
| `ev-002` | BTree/Hash/Queue/Recno, cursors, secondary indexes, locking | docs.oracle.com | 2026-12-11 |
| `ev-003` | 18.1.32 (Feb 2019); C/C++/Java APIs, transaction/replication guides | docs.oracle.com | 2026-12-11 |

**Unknowns:** SPDX is null: from 18.1, OTN packages are AGPL v3 but OSDC packages use the Oracle Master Agreement, and pre-18.1 releases used older terms; confirm exact package terms. Latest release and support status are not pinned here; fetched docs are 18.1.32 (Feb 2019). Check Oracle downloads/support before new adoption.
