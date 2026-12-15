---
schema_version: "2.0.0"
id: tech:arrow
record_revision: 2
kind: library
name: "Apache Arrow"
aliases: ["Arrow"]
summary: "Cross-language in-memory columnar format and compute libraries exchanging analytical data between systems without serialization cost."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-source", "open-standard", "analytics", "self-hosted", "cross-platform"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://arrow.apache.org"
external_ids:
  context7_id: "/apache/arrow"
  github_repo: apache/arrow
links:
  official_site: "https://arrow.apache.org/"
  documentation: "https://arrow.apache.org/docs/"
  repository: "https://github.com/apache/arrow"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Arrow is Apache-2.0 open source with libraries for many languages."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Rust", "Python", "Java"]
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
  latest_stable: 26.0.1
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-03-16'
    - major: '1'
      status: eol
      released_at: '2020-07-24'
      snapshot_path: "knowledge/versions/tech-arrow/1.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '2'
      status: eol
      released_at: '2020-10-19'
      snapshot_path: "knowledge/versions/tech-arrow/2.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '3'
      status: eol
      released_at: '2021-01-26'
      snapshot_path: "knowledge/versions/tech-arrow/3.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '4'
      status: eol
      released_at: '2021-04-26'
      snapshot_path: "knowledge/versions/tech-arrow/4.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '5'
      status: eol
      released_at: '2021-07-28'
      snapshot_path: "knowledge/versions/tech-arrow/5.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '6'
      status: eol
      released_at: '2021-10-26'
      snapshot_path: "knowledge/versions/tech-arrow/6.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '7'
      status: eol
      released_at: '2022-02-03'
      snapshot_path: "knowledge/versions/tech-arrow/7.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '8'
      status: eol
      released_at: '2022-05-06'
      snapshot_path: "knowledge/versions/tech-arrow/8.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '9'
      status: eol
      released_at: '2022-08-03'
      snapshot_path: "knowledge/versions/tech-arrow/9.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '10'
      status: eol
      released_at: '2022-10-27'
      snapshot_path: "knowledge/versions/tech-arrow/10.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '11'
      status: eol
      released_at: '2023-01-27'
      snapshot_path: "knowledge/versions/tech-arrow/11.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '12'
      status: eol
      released_at: '2023-05-02'
      snapshot_path: "knowledge/versions/tech-arrow/12.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '13'
      status: eol
      released_at: '2023-08-23'
      snapshot_path: "knowledge/versions/tech-arrow/13.md"
      migration_url: "https://pypi.org/pypi/pyarrow/json"
    - major: '14'
      status: unknown
      released_at: '2023-11-01'
    - major: '15'
      status: unknown
      released_at: '2024-01-21'
    - major: '16'
      status: unknown
      released_at: '2024-04-20'
    - major: '17'
      status: unknown
      released_at: '2024-07-16'
    - major: '18'
      status: unknown
      released_at: '2024-10-28'
    - major: '19'
      status: unknown
      released_at: '2025-01-16'
    - major: '20'
      status: unknown
      released_at: '2025-04-27'
    - major: '21'
      status: unknown
      released_at: '2025-07-18'
    - major: '22'
      status: unknown
      released_at: '2025-10-24'
    - major: '23'
      status: unknown
      released_at: '2026-01-18'
    - major: '24'
      status: unknown
      released_at: '2026-04-21'
    - major: '25'
      status: unknown
      released_at: '2026-07-10'
    - major: '26'
      status: current
      released_at: '2026-10-09'
fit:
  use_when:
    - {statement: "Systems must exchange columnar analytical batches between languages without serializing rows through JSON or row objects.", evidence_ids: ["ev-002"]}
    - {statement: "Engines and libraries need a shared memory layout for zero-copy reads, IPC files, and Parquet interoperability.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your data is small human-edited JSON, or you need a database server rather than an in-memory format and libraries.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Arrow optimizes columnar analytics in memory, so row-oriented transactional shapes need conversion at boundaries.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "DuckDB exchanges Arrow tables with host applications for zero-copy analytical results.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: alternative_to, status: conditional, conditions: "Both store structured data locally; Arrow is an in-memory columnar format while SQLite is a transactional row database.", evidence_ids: ["ev-002"]}
  - target_id: "tech:parquet"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Arrow libraries provide readers and writers for Parquet files, and Arrow Python docs cover reading and writing Parquet."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Arrow IPC and Parquet readers parse files your code names; treat untrusted files as parser attack surface and pin library versions."
lock_in:
  level: low
  notes: "Apache-2.0 open standard with implementations in many languages; schema and IPC layout are portable by design."
evidence:
  - {id: ev-001, claim: "Apache Arrow GitHub repository publishes Arrow under the Apache License 2.0.", source_url: "https://github.com/apache/arrow", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Arrow documentation describes the columnar format, IPC, compute kernels, and language libraries.", source_url: "https://arrow.apache.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official apache/arrow release apache-arrow-26.0.1 confirms latest stable version 26.0.1."
    source_url: "https://github.com/apache/arrow/releases/tag/apache-arrow-26.0.1"
    source_tier: "tier1_official_primary"
    version_scope: "26.0.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official apache/arrow releases page publishes the 26.x release history used for tracked majors."
    source_url: "https://github.com/apache/arrow/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Arrow Python documentation covers reading and writing the Apache Parquet format."
    source_url: "https://arrow.apache.org/docs/python/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Feature parity across Arrow language implementations was not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyarrow"
  install_command: "pip install pyarrow"
  module_formats: ["library"]
  typescript_types: "none"
---

# Apache Arrow

## Overview
Apache Arrow is an open standard for columnar in-memory data plus libraries in multiple languages. Systems exchange batches sharing one memory layout for zero-copy reads, and the same format underlies IPC files and interoperability with Parquet-based storage.

## When to use
- Systems must exchange columnar analytical batches between languages without serializing rows through JSON or row objects.
- Engines and libraries need a shared memory layout for zero-copy reads, IPC files, and Parquet interoperability.

## When to avoid
- Your data is small human-edited JSON, or you need a database server rather than an in-memory format and libraries.

## Installation and setup
```bash
pip install pyarrow
```

## Configuration and usage
```python
import pyarrow as pa
import pyarrow.compute as pc

table = pa.table({"customer": ["ada", "grace"], "total": [10.0, 20.0]})
result = pc.call_function("sum", [table["total"]])
print(result, sum(table["total"].to_pylist()))
```

## Limitations and trade-offs
- Arrow optimizes columnar analytics in memory, so row-oriented transactional shapes need conversion at boundaries.
- Language implementations differ in feature coverage; verify Feather, IPC streaming, and compute support per binding.

## Security and trust
- Arrow IPC and Parquet readers parse files your code names; treat untrusted files as parser attack surface and pin library versions.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Feature parity across Arrow language implementations was not verified in this record.
