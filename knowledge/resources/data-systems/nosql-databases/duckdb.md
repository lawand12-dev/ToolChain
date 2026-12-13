---
schema_version: "2.0.0"
id: "tech:duckdb"
record_revision: 2
kind: "database_engine"
name: "DuckDB"
aliases:
  - "duckdb"
  - "DuckDB CLI"
summary: "In-process columnar analytical SQL database engine for fast local OLAP queries over Parquet, CSV, JSON, Arrow, and remote object storage."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags:
  - "open-source"
  - "sql"
  - "analytics"
  - "embedded"
  - "local-first"
  - "acid"
  - "extensible"
  - "python"
  - "webassembly"
maintainer:
  name: "DuckDB Foundation"
  type: "foundation"
  url: "https://duckdb.org/foundation/"
external_ids:
  context7_id: "/duckdb/duckdb"
  purl: "pkg:pypi/duckdb"
  github_repo: "duckdb/duckdb"
  pypi_package: "duckdb"
links:
  official_site: "https://duckdb.org"
  documentation: "https://duckdb.org/docs/"
  repository: "https://github.com/duckdb/duckdb"
  changelog: "https://github.com/duckdb/duckdb/releases"
  security_advisories: "https://github.com/duckdb/duckdb/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed embedded database engine; free to embed or run locally. Third-party cloud services such as MotherDuck are billed separately."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "browser"
  - "wasm"
languages:
  - "SQL"
  - "C++"
  - "Python"
  - "R"
  - "TypeScript"
  - "Rust"
  - "Go"
software_status:
  state: "active"
  replaced_by: null
  note: "v2.0.0 stable release with backward-compatible storage format guarantees and vectorized parallel execution."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.0"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need fast local or single-node analytical SQL aggregations, joins, and window functions over Parquet, CSV, JSON, or Arrow datasets without operating a cluster."
      evidence_ids:
        - "ev-002"
    - statement: "You want an embedded OLAP engine inside Python data pipelines, CLI utilities, CI checks, or browser WebAssembly apps."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your workload is high-concurrency multi-writer OLTP with thousands of small point updates per second."
      evidence_ids:
        - "ev-002"
    - statement: "You require a continuously running multi-tenant distributed cluster serving concurrent external dashboards over petabytes."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Single-process write locking prevents concurrent multi-process writes to the same database file, though multiple read-only connections are supported."
      evidence_ids:
        - "ev-002"
    - statement: "Out-of-core spilling handles datasets larger than RAM, but sustained multi-terabyte queries remain bounded by single-node memory and NVMe throughput."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:sqlite"
    relation: "alternative_to"
    source_version_range: ">=1.0"
    target_version_range: ">=3.0"
    conditions: "DuckDB targets columnar OLAP analytics whereas SQLite targets row-oriented embedded OLTP."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:clickhouse"
    relation: "alternative_to"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "DuckDB runs embedded on a single node; ClickHouse runs as a networked or distributed OLAP server."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=3.9"
    conditions: "Zero-copy integration with pandas, Polars, and PyArrow DataFrames via the duckdb Python package."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "local_filesystem_read_write"
    - "optional_http_s3_network"
  trust_notes: "When querying untrusted SQL or files, set enable_external_access = false and lock_configuration = true so queries cannot read arbitrary host paths or install extensions."
lock_in:
  level: "low"
evidence:
  - id: "ev-001"
    claim: "DuckDB is MIT licensed and version 2.0.0 is the verified stable release."
    source_url: "https://github.com/duckdb/duckdb"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official DuckDB documentation confirms columnar vectorized execution, ACID transactions, embedded single-file storage, and direct Parquet/CSV/JSON querying."
    source_url: "https://duckdb.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Python API docs document zero-copy querying over PyArrow, Polars, and pandas DataFrames."
    source_url: "https://duckdb.org/docs/api/python/overview.html"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official changelog or releases page for DuckDB lists versioned releases and changes."
    source_url: "https://github.com/duckdb/duckdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:duckdb: PyPI requires_dist of duckdb@2.0.1: ipython; extra == "all" (source: https://pypi.org/pypi/duckdb/json).'
    source_url: https://pypi.org/pypi/duckdb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:duckdb: PyPI requires_dist of duckdb@2.0.1: fsspec; extra == "all" (source: https://pypi.org/pypi/duckdb/json).'
    source_url: https://pypi.org/pypi/duckdb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:duckdb: PyPI requires_dist of duckdb@2.0.1: numpy; extra == "all" (source: https://pypi.org/pypi/duckdb/json).'
    source_url: https://pypi.org/pypi/duckdb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:duckdb: PyPI requires_dist of duckdb@2.0.1: pandas; extra == "all" (source: https://pypi.org/pypi/duckdb/json).'
    source_url: https://pypi.org/pypi/duckdb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:duckdb: PyPI requires_dist of duckdb@2.0.1: pyarrow; extra == "all" (source: https://pypi.org/pypi/duckdb/json).'
    source_url: https://pypi.org/pypi/duckdb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Storage file compatibility across future 2.x minor versions should be verified against DuckDB release notes before upgrading shared persistent files."
spec:
  data_model: "columnar_relational_olap"
  query_languages:
    - "SQL"
  acid_support: true
  deployment_modes:
    - "embedded"
  indexing_engines:
    - "Zone Maps (Min-Max)"
    - "ART (Adaptive Radix Tree)"
  replication_modes: []
  wire_protocol: null
  extension_ecosystem: "official and community extensions (httpfs, parquet, iceberg, spatial, vss, json)"
  backup_pitr: false
---

# DuckDB

## Overview
DuckDB is an MIT-licensed, in-process analytical SQL database designed around a columnar storage layout and a vectorized, parallel query execution engine. Like SQLite for transactional workloads, DuckDB runs directly inside the host process with no server daemon, while optimizing for full-column scans, aggregations, hash joins, and direct querying of Parquet, CSV, JSON, Iceberg, and Apache Arrow data.

## When to use
- Local data engineering, ETL scripts, and exploratory analytics over gigabytes of Parquet or CSV files on a laptop or single CI runner.
- Replacing heavyweight Spark or data-warehouse clusters for single-node batch jobs that fit comfortably on one machine with NVMe disk.
- Embedded analytics inside Python notebooks, Go/Rust/Node.js services, or client-side browser apps via DuckDB-Wasm.

## When to avoid
- Transactional web application backends requiring high-concurrency multi-user row updates, foreign-key OLTP throughput, or networked replication (use PostgreSQL or SQLite).
- Multi-tenant, high-QPS real-time analytical serving across terabytes to petabytes where a dedicated distributed server like ClickHouse is required.

## Installation and setup
```bash
# Python client (includes embedded DuckDB engine)
pip install duckdb

# macOS CLI binary
brew install duckdb

# Node.js / TypeScript official Neo client
npm install @duckdb/node-api
```

## Configuration and usage
Query remote or local Parquet files directly and export aggregated results without staging into an intermediate table:

```sql
-- Run via `duckdb analytics.duckdb`
INSTALL httpfs;
LOAD httpfs;

SET threads = 8;
SET memory_limit = '8GB';

CREATE TABLE daily_events AS
SELECT
  date_trunc('day', event_ts) AS day,
  event_type,
  count(*) AS event_count,
  approx_count_distinct(user_id) AS unique_users
FROM read_parquet('data/events/2026-*.parquet')
GROUP BY ALL;

COPY daily_events TO 'out/daily_events.parquet' (FORMAT PARQUET, COMPRESSION ZSTD);
```

Zero-copy querying in Python over Arrow/Parquet:

```python
import duckdb

with duckdb.connect("analytics.duckdb") as con:
    con.execute("SET memory_limit = '4GB'")
    rel = con.sql("""
        SELECT event_type, sum(event_count) AS total
        FROM daily_events
        GROUP BY event_type
        ORDER BY total DESC
    """)
    arrow_table = rel.to_arrow_table()
    print(arrow_table)
```

## Limitations and trade-offs
- **Single-writer file lock:** Only one process can open a persistent `.duckdb` file in read-write mode at a time; concurrent multi-process writes require an external coordinator or writing separate Parquet partitions.
- **OLAP-oriented storage:** Frequent single-row `INSERT` or `UPDATE` statements are far slower than batched appends or `COPY` loads.
- **No built-in network server or replication:** Exposing DuckDB across machines requires wrapping it in an application API or using an external catalog/lakehouse format (Iceberg, DuckLake) on object storage.

## Security and trust
- Treat untrusted SQL strings as dangerous: DuckDB can read local files (`read_csv`, `read_parquet`) and download extensions unless restricted.
- Lock down multi-tenant or untrusted query environments immediately after opening a connection:
  ```sql
  SET enable_external_access = false;
  SET allow_community_extensions = false;
  SET lock_configuration = true;
  ```
- Track security advisories at `https://github.com/duckdb/duckdb/security/advisories`.

## Version notes
- **v2.0.0 (verified 2026-12-01):** Current stable major series continuing DuckDB's vectorized SQL dialect, extension ecosystem, and backwards-compatible storage format evolution.
- Pin the `duckdb` version across pipeline workers when sharing persistent `.duckdb` files to avoid unexpected storage format upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `2.0.0` release | DuckDB GitHub | 2026-12-01 |
| `ev-002` | Columnar OLAP engine, ACID, Parquet/CSV support | DuckDB official docs | 2026-12-01 |
| `ev-003` | Python zero-copy Arrow/Polars/pandas API | DuckDB Python API docs | 2026-12-01 |
| `ev-004` | Releases and changelog | GitHub releases | 2026-12-11 |

**Unknowns:** Future storage format changes across subsequent 2.x releases should be confirmed in release notes before upgrading shared persistent database files.
