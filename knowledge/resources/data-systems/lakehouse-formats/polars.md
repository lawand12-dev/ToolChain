---
schema_version: "2.0.0"
id: tech:polars
record_revision: 1
kind: library
name: "Polars"
aliases: []
summary: "Fast dataframe library in Rust with Python bindings applying lazy query plans and Arrow memory format to large in-memory datasets."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["analytics", "open-source", "self-hosted", "python", "rust"]
maintainer:
  name: "Polars contributors"
  type: community
  url: "https://pola.rs"
external_ids:
  context7_id: "/pola-rs/polars"
  github_repo: pola-rs/polars
links:
  official_site: "https://pola.rs/"
  documentation: "https://docs.pola.rs/"
  repository: "https://github.com/pola-rs/polars"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Polars is MIT-licensed open source and runs in-process."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "Rust"]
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
  latest_stable: "2.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-03-15"
    - major: '1'
      status: unknown
      released_at: "2024-07-01"
    - major: '2'
      status: current
      released_at: "2026-10-06"
fit:
  use_when:
    - {statement: "Python data work needs dataframe operations faster than row-wise processing over data that fits in memory.", evidence_ids: ["ev-002"]}
    - {statement: "ETL jobs must scan Parquet and CSV lazily with predicate and projection pushdown before collecting results.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Datasets exceed single-machine memory, or you need a SQL database server shared across services.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polars is a single-node in-process library; scaling past RAM requires moving compute to a distributed engine.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: alternative_to, status: conditional, conditions: "Both process analytical data in-process; Polars is a dataframe library while DuckDB is an embedded SQL database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: alternative_to, status: conditional, conditions: "Both run embedded on one machine; Polars targets columnar analytics while SQLite targets transactional row storage.", evidence_ids: ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:openpyxl
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:xlsxwriter
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:deltalake
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pyiceberg
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:gevent
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Polars reads files named by your code; keep paths and queries out of untrusted input and pin versions in lockfiles."
lock_in:
  level: low
  notes: "MIT-licensed library over the Arrow memory format; dataframe code is portable in spirit across Arrow-based tools."
evidence:
  - {id: ev-001, claim: "Polars GitHub repository publishes Polars under the MIT License.", source_url: "https://github.com/pola-rs/polars", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Polars documentation describes lazy frames, expressions, and Parquet and CSV scanning.", source_url: "https://docs.pola.rs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.2.0 confirmed via PyPI JSON API: polars info.version = 2.2.0 (GitHub py-2.2.0 Latest release agrees). (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/polars/json", "source_tier": "tier1_official_primary", "version_scope": "2.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 2.2.0 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12).", "source_url": "https://pypi.org/project/polars/", "source_tier": "tier1_official_primary", "version_scope": "2.2.0", "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:polars: versions.tracked_majors (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:polars: PyPI requires_dist of polars@2.2.0: numpy>=1.16.0; extra == "numpy" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:polars: PyPI requires_dist of polars@2.2.0: pandas; extra == "pandas" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:polars: PyPI requires_dist of polars@2.2.0: pyarrow>=7.0.0; extra == "pyarrow" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:polars: PyPI requires_dist of polars@2.2.0: pydantic; extra == "pydantic" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:openpyxl for tech:polars: PyPI requires_dist of polars@2.2.0: openpyxl>=3.0.0; extra == "openpyxl" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:xlsxwriter for tech:polars: PyPI requires_dist of polars@2.2.0: xlsxwriter; extra == "xlsxwriter" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:polars: PyPI requires_dist of polars@2.2.0: sqlalchemy; extra == "sqlalchemy" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:polars: PyPI requires_dist of polars@2.2.0: fsspec; extra == "fsspec" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:deltalake for tech:polars: PyPI requires_dist of polars@2.2.0: deltalake!=1.5.*,>=1.2.0; extra == "deltalake" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pyiceberg for tech:polars: PyPI requires_dist of polars@2.2.0: pyiceberg>=0.12.0; extra == "iceberg" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:gevent for tech:polars: PyPI requires_dist of polars@2.2.0: gevent; extra == "async" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:polars: PyPI requires_dist of polars@2.2.0: cloudpickle; extra == "cloudpickle" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:polars: PyPI requires_dist of polars@2.2.0: matplotlib; extra == "graph" (source: https://pypi.org/pypi/polars/json).'
    source_url: https://pypi.org/pypi/polars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Polars API differences between Python and Rust bindings were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "polars"
  install_command: "pip install polars"
  module_formats: ["library"]
  typescript_types: "none"
---

# Polars

## Overview
Polars is a dataframe library written in Rust with bindings including Python. It executes lazy query plans over the Arrow memory format with multithreaded scans, predicate and projection pushdown, and expressions for joins, windows, and aggregations.

## When to use
- Python data work needs dataframe operations faster than row-wise processing over data that fits in memory.
- ETL jobs must scan Parquet and CSV lazily with predicate and projection pushdown before collecting results.

## When to avoid
- Datasets exceed single-machine memory, or you need a SQL database server shared across services.

## Installation and setup
```bash
pip install polars
```

## Configuration and usage
```python
import polars as pl

result = (
    pl.scan_parquet("orders.parquet")
    .filter(pl.col("status") == "shipped")
    .group_by("customer_id")
    .agg(pl.col("amount").sum().alias("total"))
    .collect()
)
print(result)
```

## Limitations and trade-offs
- Polars is a single-node in-process library; scaling past RAM requires moving compute to a distributed engine.
- Lazy plans hide errors until collect time; schema mismatches in files surface late in pipeline debugging.

## Security and trust
- Polars reads files named by your code; keep paths and queries out of untrusted input and pin versions in lockfiles.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: "2.2.0"`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Polars API differences between Python and Rust bindings were not verified in this record.
