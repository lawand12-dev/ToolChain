---
schema_version: "2.0.0"
id: tech:parquet
record_revision: 2
kind: engineering_resource
name: "Apache Parquet"
aliases: ["Parquet"]
summary: "Open columnar file format for analytical data on object storage providing compression, encoding, and predicate pushdown for scans."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-standard", "open-source", "analytics", "sql", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://parquet.apache.org"
external_ids:
  github_repo: apache/parquet-format
links:
  official_site: "https://parquet.apache.org/"
  documentation: "https://parquet.apache.org/documentation/"
  repository: "https://github.com/apache/parquet-format"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Parquet is Apache-2.0 open source; storage and compute are billed by the platforms hosting the files."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Python", "C++", "Rust"]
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
  latest_stable: "2.14.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2026-09-11"}]
fit:
  use_when:
    - {statement: "Analytical datasets on object storage need a compact columnar file format readable by many engines.", evidence_ids: ["ev-002"]}
    - {statement: "Scans must skip row groups and columns using statistics, filters, and projection pushdown.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs ACID table transactions or row-level updates, which a table format layer must provide.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Parquet optimizes analytical scans, while small-file and write patterns need compaction and file-sizing discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:arrow, relation: works_with, status: conditional, conditions: "Arrow libraries read and write Parquet files and convert between Arrow tables and Parquet columns.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "DuckDB reads Parquet files directly for analytical queries over local files and object storage.", evidence_ids: ["ev-002"]}
  - {target_id: tech:iceberg, relation: works_with, status: conditional, conditions: "Iceberg tables commonly store their data files in Parquet format under Iceberg metadata.", evidence_ids: ["ev-002"]}
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "Parquet readers parse files your code names; treat untrusted files as parser attack surface, pin library versions, and scope object-store credentials."
lock_in:
  level: low
  notes: "Open Apache-2.0 format specification with implementations across engines; encoding choices still affect compatibility with older readers."
evidence:
  - {id: ev-001, claim: "Apache Parquet GitHub repository publishes the Parquet format specification under the Apache License 2.0.", source_url: "https://github.com/apache/parquet-format", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Parquet documentation describes the columnar format, encodings, compression, and FileMetaData.", source_url: "https://parquet.apache.org/documentation/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.14.0 confirmed via GitHub releases/latest redirects to tag apache-parquet-format-2.14.0 in official apache/parquet-format repo. (accessed 2026-12-12).", "source_url": "https://github.com/apache/parquet-format/releases/tag/apache-parquet-format-2.14.0", "source_tier": "tier1_official_primary", "version_scope": "2.14.0", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 2.14.0 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12).", "source_url": "https://github.com/apache/parquet-format/releases/tag/apache-parquet-format-2.14.0", "source_tier": "tier1_official_primary", "version_scope": "2.14.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Reader support for newer encodings and statistics features varies by engine and was not verified in this record."
spec:
  resource_subtype: "open_standard"
  format: "open columnar file format specification and implementations"
  intended_audience: "Data engineers storing analytical datasets as files on object stores"
  standard_body: "Apache Software Foundation"
---

# Apache Parquet

## Overview
Apache Parquet is an open columnar file format for analytical data. Columns are stored in row groups with encodings, compression, and statistics, so engines can read only needed columns and skip row groups that cannot match a filter.

## When to use
- Analytical datasets on object storage need a compact columnar file format readable by many engines.
- Scans must skip row groups and columns using statistics, filters, and projection pushdown.

## When to avoid
- Your workload needs ACID table transactions or row-level updates, which a table format layer must provide.

## Installation and setup
```bash
pip install pyarrow
```

## Configuration and usage
```python
import pyarrow as pa
import pyarrow.parquet as pq

table = pa.table({"customer": ["ada", "grace"], "total": [10.0, 20.0]})
pq.write_table(table, "orders.parquet", compression="snappy")
print(pq.read_table("orders.parquet").to_pylist())
```

## Limitations and trade-offs
- Parquet optimizes analytical scans, while small-file and write patterns need compaction and file-sizing discipline.
- Encodings and logical types must match reader support; unsupported features can silently degrade or fail reads.

## Security and trust
- Parquet readers parse files your code names; treat untrusted files as parser attack surface, pin library versions, and scope object-store credentials.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: "2.14.0"`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Reader support for newer encodings and statistics features varies by engine and was not verified in this record.
