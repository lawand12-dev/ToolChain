---
schema_version: "2.0.0"
id: "tech:plotly"
record_revision: 3
kind: "library"
name: "Plotly.py"
aliases: []
summary: "Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: [open-source]
external_ids: {pypi_package: "plotly", github_repo: "plotly/plotly.py"}
links:
  official_site: "https://plotly.com/python/"
  documentation: "https://plotly.com/python/getting-started/"
  repository: "https://github.com/plotly/plotly.py"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 7.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-06-12"},{"major":"1","status":"eol","released_at":"2014-05-03","snapshot_path":"knowledge/versions/tech-plotly/1.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"2","status":"eol","released_at":"2017-01-25","snapshot_path":"knowledge/versions/tech-plotly/2.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"3","status":"eol","released_at":"2018-07-05","snapshot_path":"knowledge/versions/tech-plotly/3.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"4","status":"eol","released_at":"2019-07-16","snapshot_path":"knowledge/versions/tech-plotly/4.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"5","status":"unknown","released_at":"2021-06-21"},{"major":"6","status":"unknown","released_at":"2025-01-28"},{"major":"7","status":"current","released_at":"2026-08-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:narwhals
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:geopandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:statsmodels
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the plotly/plotly.py repository states the license terms governing Plotly.py.", source_url: "https://github.com/plotly/plotly.py/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "7.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official plotly/plotly.py README documents Plotly.py installation, usage, and project features.", source_url: "https://github.com/plotly/plotly.py/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the plotly/plotly.py repository defines the Plotly.py package build and metadata for version 7.2.0.", source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "7.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official plotly/plotly.py releases page publishes the 7.x release history used for tracked majors of Plotly.py."
    source_url: "https://github.com/plotly/plotly.py/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official plotly/plotly.py repository presents the Plotly.py source code, documentation, and project history."
    source_url: "https://github.com/plotly/plotly.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists narwhals as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists packaging as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists build as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists geopandas as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists numpy as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists orjson as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists pandas as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists pillow as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists polars as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists pyarrow as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists pytest as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists pytz as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists requests as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists ruff as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists scipy as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists statsmodels as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists xarray as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists matplotlib as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the plotly/plotly.py repository lists setuptools as a Plotly.py dependency."
    source_url: "https://github.com/plotly/plotly.py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official plotly/plotly.py releases page publishes the 7.x release history used for tracked majors of Plotly.py."
    source_url: "https://github.com/plotly/plotly.py/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "plotly"
  install_command: "pip install plotly"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: plotly
  type: company
  url: https://github.com/plotly
---

# Plotly.py

## Overview
Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python.

## When to use
- You are working on a pypi project and need: Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install plotly
```

## Configuration and usage
See the upstream documentation at https://plotly.com/python/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists plotly version 7.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/plotly/json | 2026-12-12 |
| `ev-002` | Demand evidence: 63,722,234 PyPI downloads last month (pypistats.org). | pypistats.org/packages/plotly | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
