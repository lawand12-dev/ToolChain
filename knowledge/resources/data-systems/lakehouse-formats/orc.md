---
schema_version: "2.0.0"
id: tech:orc
record_revision: 2
kind: engineering_resource
name: "Apache ORC"
aliases: ["ORC"]
summary: "Open optimized row columnar file format for analytical data on object storage with compression, indexing, and stripe statistics."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-standard", "open-source", "analytics", "sql", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://orc.apache.org"
external_ids:
  github_repo: apache/orc
links:
  official_site: "https://orc.apache.org/"
  documentation: "https://orc.apache.org/docs/"
  repository: "https://github.com/apache/orc"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache ORC is Apache-2.0 open source; storage and compute are billed by the platforms hosting the files."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "C++", "Python"]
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
  latest_stable: "2.3.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2022-02-10"
    - major: '2'
      status: current
      released_at: "2024-03-08"
fit:
  use_when:
    - {statement: "Hadoop-ecosystem pipelines store analytical data as optimized columnar files with stripe-level statistics.", evidence_ids: ["ev-002"]}
    - {statement: "Engines must skip stripes and rows using ORC indexes and predicate pushdown during scans.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your engines standardize on Parquet files, or you need ACID table transactions from a table format layer.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ORC optimizes Hive-ecosystem scans, while reader and writer support is narrower outside that ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "DuckDB can read ORC files through its ORC extension for analytical queries over stored files.", evidence_ids: ["ev-002"]}
  - {target_id: tech:iceberg, relation: works_with, status: conditional, conditions: "Iceberg tables can store data files in ORC format under Iceberg metadata and catalogs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Apache ORC documents using ORC with Spark."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "ORC readers parse files your code names; treat untrusted files as parser attack surface, pin library versions, and scope object-store credentials."
lock_in:
  level: low
  notes: "Open Apache-2.0 format specification with reference implementations; engine feature coverage still varies by deployment."
evidence:
  - {id: ev-001, claim: "Apache ORC GitHub repository publishes ORC under the Apache License 2.0.", source_url: "https://github.com/apache/orc", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official ORC documentation describes the optimized row columnar format, stripes, indexes, and encodings.", source_url: "https://orc.apache.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apache/orc release v2.3.1 confirms latest stable version 2.3.1.", source_url: "https://github.com/apache/orc/releases/tag/v2.3.1", source_tier: "tier1_official_primary", version_scope: "2.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apache/orc releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/apache/orc/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache ORC site links a Using with Spark quickstart for ORC."
    source_url: "https://orc.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Reader and writer feature support for ORC encodings varies by engine and was not verified in this record."
spec:
  resource_subtype: "open_standard"
  format: "open columnar file format specification and implementations"
  intended_audience: "Data engineers storing analytical datasets as files on object stores"
  standard_body: "Apache Software Foundation"
---

# Apache ORC

## Overview
Apache ORC is an open optimized row columnar file format for analytical data. Files are organized into stripes with compression, indexes, and statistics, so engines can skip irrelevant stripes and rows while scanning large datasets on object storage.

## When to use
- Hadoop-ecosystem pipelines store analytical data as optimized columnar files with stripe-level statistics.
- Engines must skip stripes and rows using ORC indexes and predicate pushdown during scans.

## When to avoid
- Your engines standardize on Parquet files, or you need ACID table transactions from a table format layer.

## Installation and setup
```bash
pip install pyarrow
```

## Configuration and usage
```python
import pyarrow as pa
from pyarrow import orc

table = pa.table({"customer": ["ada", "grace"], "total": [10.0, 20.0]})
orc.write_table(table, "orders.orc", compression="snappy")
print(orc.read_table("orders.orc").to_pylist())
```

## Limitations and trade-offs
- ORC optimizes Hive-ecosystem scans, while reader and writer support is narrower outside that ecosystem.
- Stripe sizing and compression settings trade scan speed against file size and write cost.

## Security and trust
- ORC readers parse files your code names; treat untrusted files as parser attack surface, pin library versions, and scope object-store credentials.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Reader and writer feature support for ORC encodings varies by engine and was not verified in this record.
