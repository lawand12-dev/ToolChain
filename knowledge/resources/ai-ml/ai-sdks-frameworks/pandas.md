---
schema_version: "2.0.0"
id: "tech:pandas"
record_revision: 1
kind: "library"
name: "pandas"
aliases: ["pandas-dev"]
summary: "BSD-3-Clause Python data-analysis library providing DataFrame/Series structures for cleaning, reshaping, joining, and aggregating tabular data."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "cross-platform", "analytics"]
maintainer:
  name: "Pandas Developers"
  type: "community"
  url: "https://pandas.pydata.org"
external_ids:
  github_repo: "pandas-dev/pandas"
  pypi_package: "pandas"
  purl: "pkg:pypi/pandas"
  context7_id: "/pandas-dev/pandas"
links:
  official_site: "https://pandas.pydata.org"
  documentation: "https://pandas.pydata.org/docs/"
  repository: "https://github.com/pandas-dev/pandas"
  changelog: "https://github.com/pandas-dev/pandas/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library; infrastructure and storage are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Default tabular wrangling layer feeding ML features, reports, and ETL in Python services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.2"
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-01-21"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need to clean, join, reshape, window, and aggregate tabular data before modelling or reporting.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are building feature pipelines, eval datasets, or CSV/Parquet ingestion jobs in Python.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need out-of-core/big-data processing beyond RAM; use a distributed engine or warehouse.", "evidence_ids": ["ev-001"]}
    - {"statement": "You only need raw numeric arrays; NumPy without DataFrame label overhead fits better.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Expressive labelled dataframes trade against in-memory execution and copy-on-write behaviour changes across major versions.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:numpy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pandas is built on NumPy arrays and exchanges data through the array interface.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scipy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pandas feeds NumPy/SciPy numeric and statistical routines in analysis pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "scikit-learn consumes pandas DataFrames directly as estimator inputs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:openpyxl
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:xlrd
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:xlsxwriter
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pyiceberg
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:tables
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pymysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin pandas with NumPy in lockfiles; treat parsed CSV/Excel as untrusted input and constrain read paths to approved files."
evidence:
  - {"id": "ev-001", "claim": "The pandas-dev/pandas repository is BSD-3-Clause licensed and describes pandas as a data analysis and manipulation library.", "source_url": "https://github.com/pandas-dev/pandas", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Pandas documentation covers DataFrame operations, IO formats, groupby/window functions, and indexing.", "source_url": "https://pandas.pydata.org/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms pandas latest stable version 3.1.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pandas/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.2","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/pandas/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/pandas/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:pandas: PyPI requires_dist of pandas@3.1.2: numpy>=2.0.2; python_version < "3.14" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:pandas: PyPI requires_dist of pandas@3.1.2: python-dateutil>=2.9.0 (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:pandas: PyPI requires_dist of pandas@3.1.2: pytest>=8.3.4; extra == "test" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:pandas: PyPI requires_dist of pandas@3.1.2: pytest-xdist>=3.6.1; extra == "test" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:pandas: PyPI requires_dist of pandas@3.1.2: pyarrow>=16.0.0; extra == "pyarrow" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:pandas: PyPI requires_dist of pandas@3.1.2: numba>=0.61.2; extra == "performance" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:pandas: PyPI requires_dist of pandas@3.1.2: scipy>=1.16.1; extra == "computation" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:xarray for tech:pandas: PyPI requires_dist of pandas@3.1.2: xarray>=2025.7.1; extra == "computation" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:pandas: PyPI requires_dist of pandas@3.1.2: fsspec>=2025.7.0; extra == "fss" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:pandas: PyPI requires_dist of pandas@3.1.2: s3fs>=2025.7.0; extra == "aws" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:openpyxl for tech:pandas: PyPI requires_dist of pandas@3.1.2: openpyxl>=3.1.5; extra == "excel" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:xlrd for tech:pandas: PyPI requires_dist of pandas@3.1.2: xlrd>=2.0.2; extra == "excel" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:xlsxwriter for tech:pandas: PyPI requires_dist of pandas@3.1.2: xlsxwriter>=3.2.5; extra == "excel" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pyiceberg for tech:pandas: PyPI requires_dist of pandas@3.1.2: pyiceberg>=0.9.1; extra == "iceberg" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:tables for tech:pandas: PyPI requires_dist of pandas@3.1.2: tables>=3.10.2; extra == "hdf5" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:pandas: PyPI requires_dist of pandas@3.1.2: SQLAlchemy>=2.0.42; extra == "postgresql" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pymysql for tech:pandas: PyPI requires_dist of pandas@3.1.2: pymysql>=1.1.1; extra == "mysql" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for tech:pandas: PyPI requires_dist of pandas@3.1.2: beautifulsoup4>=4.13.4; extra == "html" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:pandas: PyPI requires_dist of pandas@3.1.2: lxml>=6.0.0; extra == "html" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:pandas: PyPI requires_dist of pandas@3.1.2: matplotlib>=3.10.5; extra == "plot" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:pandas: PyPI requires_dist of pandas@3.1.2: jinja2>=3.1.6; extra == "output-formatting" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:pandas: PyPI requires_dist of pandas@3.1.2: tabulate>=0.9.0; extra == "output-formatting" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:pandas: PyPI requires_dist of pandas@3.1.2: zstandard>=0.23.0; extra == "compression" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:pandas: PyPI requires_dist of pandas@3.1.2: pytz>=2020.1; extra == "timezone" (source: https://pypi.org/pypi/pandas/json).'
    source_url: https://pypi.org/pypi/pandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Copy-on-write and dtype (Arrow-backed) defaults differ across pandas majors; pin pandas with NumPy and your IO engines."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "pandas"
  install_command: "pip install pandas"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with NumPy; optional pyarrow for Arrow-backed dtypes and Parquet IO"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# pandas

## Overview
pandas is Python's standard tabular data library: DataFrame and Series structures with labelled indexing, plus cleaning, reshaping, joining, grouping, windowing, and IO for CSV, Parquet, JSON, Excel, and SQL sources. It is the usual bridge between raw datasets and NumPy/SciPy/scikit-learn modelling code.

## When to use
- You need to clean, join, reshape, window, and aggregate tabular data before modelling or reporting.
- You are building feature pipelines, eval datasets, or CSV/Parquet ingestion jobs in Python.

## When to avoid
- You need out-of-core/big-data processing beyond RAM; use a distributed engine or warehouse.
- You only need raw numeric arrays; NumPy without DataFrame label overhead fits better.

## Installation and setup
Install pandas (with pyarrow if you use Parquet or Arrow-backed dtypes):
```bash
pip install pandas
```

## Configuration and usage
Read, clean, and aggregate a tabular dataset:
```python
import pandas as pd

df = pd.read_csv("events.csv", parse_dates=["ts"])
daily = (
    df.dropna(subset=["user_id"])
    .groupby(df["ts"].dt.date)["revenue"]
    .sum()
    .rename_axis("day")
    .reset_index()
)
print(daily.head())
```

## Limitations and trade-offs
- Executes in memory; multi-GB working sets need chunking, dtypes discipline, or a query engine.
- Major-version behaviour (copy-on-write, string dtypes) changes silently if unpinned.

## Security and trust
- Constrain input paths and parsers; CSV/Excel files are untrusted data, not code, but can trigger parser bugs.
- Avoid sending raw frames with PII into logs or persisted artifacts without redaction.

## Version notes
- Releases are versioned on GitHub/PyPI; pin pandas with NumPy (and pyarrow if used) from the same lockfile set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pandas-dev/pandas repository is BSD-3-Clause licensed and | https://github.com/pandas-dev/pandas | 2026-12-11 |
| `ev-002` | Pandas documentation | https://pandas.pydata.org/docs/ | 2026-12-11 |

**Unknowns:** Copy-on-write and dtype (Arrow-backed) defaults differ across pandas majors; pin pandas with NumPy and your IO engines. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
