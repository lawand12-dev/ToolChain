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
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-01-21"}]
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
