---
schema_version: "2.0.0"
id: "tech:dask"
record_revision: 3
kind: "library"
name: "dask"
aliases: []
summary: Dask is a flexible parallel computing library for analytics, with documentation at dask.org.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "dask", github_repo: "dask/dask"}
links:
  official_site: null
  documentation: https://dask.org
  repository: "https://github.com/dask/dask"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2026.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2026.11.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-01-29"},{"major":"1","status":"eol","released_at":"2018-11-28","snapshot_path":"knowledge/versions/tech-dask/1.md","migration_url":"https://pypi.org/pypi/dask/json"},{"major":"2","status":"eol","released_at":"2019-06-25","snapshot_path":"knowledge/versions/tech-dask/2.md","migration_url":"https://pypi.org/pypi/dask/json"},{"major":"2020","status":"eol","released_at":"2020-12-11","snapshot_path":"knowledge/versions/tech-dask/2020.md","migration_url":"https://pypi.org/pypi/dask/json"},{"major":"2021","status":"eol","released_at":"2021-01-15","snapshot_path":"knowledge/versions/tech-dask/2021.md","migration_url":"https://pypi.org/pypi/dask/json"},{"major":"2022","status":"eol","released_at":"2022-01-14","snapshot_path":"knowledge/versions/tech-dask/2022.md","migration_url":"https://pypi.org/pypi/dask/json"},{"major":"2023","status":"unknown","released_at":"2023-01-13"},{"major":"2024","status":"unknown","released_at":"2024-01-12"},{"major":"2025","status":"unknown","released_at":"2025-01-17"},{"major":"2026","status":"current","released_at":"2026-01-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Parallel PyData with Task Scheduling."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:toolz
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:lz4
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official dask/dask LICENSE.txt is the BSD 3-Clause License text.", source_url: "https://raw.githubusercontent.com/dask/dask/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "2026.11.0", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 39,068,215 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/dask", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official dask/dask release 2026.11.0 confirms version 2026.11.0.", source_url: "https://github.com/dask/dask/releases/tag/2026.11.0", source_tier: "tier1_official_primary", version_scope: "2026.11.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dask/dask releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/dask/dask/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dask/dask repository is maintained by dask."
    source_url: "https://github.com/dask/dask"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dask package manifest lists click >= 8.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official dask package manifest lists cloudpickle >= 3.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official dask package manifest lists fsspec >= 2021.09.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official dask package manifest lists packaging >= 20.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official dask package manifest lists pyyaml >= 5.4.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official dask package manifest lists toolz >= 0.12.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official dask package manifest lists importlib_metadata >= 4.13.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official dask package manifest lists numpy >= 1.24 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official dask package manifest lists pandas >= 2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official dask package manifest lists pyarrow >= 16.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official dask package manifest lists jinja2 >= 2.10.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official dask package manifest lists lz4 >= 4.3.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official dask package manifest lists pytest as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official dask package manifest lists pytest-cov as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official dask package manifest lists pytest-mock as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official dask package manifest lists pytest-timeout as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official dask package manifest lists pytest-xdist as a dependency."
    source_url: "https://raw.githubusercontent.com/dask/dask/2026.11.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.0"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official dask/dask releases page lists dask releases with their publication dates."
    source_url: "https://github.com/dask/dask/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-024
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/dask/dask). README.rst: ''Dask is a flexible parallel computing library for analytics.'' documentation link https://dask.org'
    source_url: https://github.com/dask/dask
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "dask"
  install_command: "pip install dask"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: dask
  type: company
  url: https://github.com/dask
---

# dask

## Overview
Parallel PyData with Task Scheduling.

## When to use
- You are working on a pypi project and need: Parallel PyData with Task Scheduling.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install dask
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2026.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists dask version 2026.11.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/dask/json | 2026-12-12 |
| `ev-002` | Demand evidence: 39,068,215 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/dask | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
