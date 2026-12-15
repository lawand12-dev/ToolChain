---
schema_version: "2.0.0"
id: tech:ducklake
record_revision: 2
kind: engineering_resource
name: "DuckLake"
aliases: []
summary: "Open lakehouse table format storing Parquet data files with metadata in a SQL catalog database for transactional table features."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-standard", "analytics", "sql"]
maintainer:
  name: "DuckLake project"
  type: community
  url: "https://ducklake.select"
links:
  official_site: "https://ducklake.select/"
  documentation: "https://ducklake.select/docs/stable/"
  repository: "https://github.com/duckdb/ducklake"
license:
  spdx: MIT
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "DuckLake format specification is published openly; engine and storage offerings around it were not verified in this record."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL"]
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
  latest_stable: '1.1'
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Analytical tables on object storage need ACID transactions, schema evolution, and time travel through a SQL catalog.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want a lightweight lakehouse format without a separate catalog service beyond a SQL database.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your estate already standardized on Iceberg or Delta Lake tooling, or you need format features beyond the current specification.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A SQL-database catalog keeps DuckLake simple, at the cost of a younger ecosystem than Iceberg and Delta Lake.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "The DuckLake DuckDB extension implements the format, so DuckDB reads and writes DuckLake tables through its catalog.", evidence_ids: ["ev-002"]}
  - {target_id: tech:iceberg, relation: alternative_to, status: conditional, conditions: "Both are open lakehouse table formats; DuckLake stores metadata in a SQL catalog database while Iceberg uses its own metadata files and catalogs.", evidence_ids: ["ev-002"]}
  - {target_id: tech:delta-lake, relation: alternative_to, status: conditional, conditions: "Both provide transactional lakehouse tables over Parquet; DuckLake centers on SQL catalogs while Delta Lake centers on its transaction log.", evidence_ids: ["ev-002"]}
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "Catalog database and object-store credentials control table metadata and data files; scope them per lakehouse and enable bucket versioning."
lock_in:
  level: low
  notes: "Open specification with Parquet data files and SQL catalog tables; metadata remains inspectable with standard SQL."
evidence:
  - {id: ev-001, claim: "DuckLake official site publishes the DuckLake specification and documentation for the SQL-powered lakehouse format.", source_url: "https://ducklake.select/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official DuckLake documentation describes specification version 1.0, catalog tables, file pruning, and time travel.", source_url: "https://ducklake.select/docs/stable/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official FAQ states the DuckLake specification and ducklake DuckDB extension are released under the MIT license, per official site page. (accessed 2026-12-12).", "source_url": "https://ducklake.select/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "DuckLake official site publishes the DuckLake specification and documentation for the SQL-powered lakehouse format."
    source_url: "https://ducklake.select/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable format version beyond the published specification was not verified; versions.latest_stable is intentionally null."
  - "License terms for DuckLake specification artifacts and extension implementations were not verified in this record."
spec:
  resource_subtype: "open_standard"
  format: "open table format specification storing Parquet data files with SQL catalog tables"
  intended_audience: "Data engineers building lakehouse storage on object stores"
  standard_body: "DuckLake project (DuckDB ecosystem)"
  spec_version: null
---

# DuckLake

## Overview
DuckLake is an open lakehouse format that stores columnar data files, typically Parquet, on object storage while keeping table metadata in a conventional SQL database catalog. The DuckDB extension implements the specification, giving ACID transactions, schema evolution, partitioning, and time travel without a bespoke catalog service.

## When to use
- Analytical tables on object storage need ACID transactions, schema evolution, and time travel through a SQL catalog.
- Teams want a lightweight lakehouse format without a separate catalog service beyond a SQL database.

## When to avoid
- Your estate already standardized on Iceberg or Delta Lake tooling, or you need format features beyond the current specification.

## Installation and setup
```bash
duckdb -c "INSTALL ducklake; LOAD ducklake;"
```

## Configuration and usage
```sql
ATTACH 'ducklake:metadata.sqlite' AS dl (TYPE ducklake, DATA_PATH 'data/');
USE dl;
CREATE TABLE orders (id BIGINT, amount DOUBLE);
INSERT INTO orders VALUES (1, 19.99);
SELECT * FROM orders;
```

## Limitations and trade-offs
- A SQL-database catalog keeps DuckLake simple, at the cost of a younger ecosystem than Iceberg and Delta Lake.
- Catalog database availability bounds table operations, and implementer support is narrower than mature Iceberg ecosystems.

## Security and trust
- Catalog database and object-store credentials control table metadata and data files; scope them per lakehouse and enable bucket versioning.
- Restrict catalog and object-store network access and apply least-privilege credentials per lakehouse.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable format version beyond the published specification was not verified; versions.latest_stable is intentionally null. License terms for DuckLake specification artifacts and extension implementations were not verified in this record.
