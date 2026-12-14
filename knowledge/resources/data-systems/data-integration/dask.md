---
schema_version: "2.0.0"
id: "tech:dask"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists dask version 2026.11.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/dask/json", "source_tier": "tier2_registry_advisory", "version_scope": "2026.11.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 39,068,215 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/dask", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms dask module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/dask/json","source_tier":"tier2_registry_advisory","version_scope":"2026.11.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dask: versions.tracked_majors (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:dask: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/dask/dask).'
    source_url: https://github.com/dask/dask
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:dask: PyPI requires_dist of dask@2026.11.0: click>=8.1 (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:dask: PyPI requires_dist of dask@2026.11.0: cloudpickle>=3.0.0 (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:dask: PyPI requires_dist of dask@2026.11.0: fsspec>=2021.09.0 (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:dask: PyPI requires_dist of dask@2026.11.0: packaging>=20.0 (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:dask: PyPI requires_dist of dask@2026.11.0: pyyaml>=5.4.1 (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:toolz for tech:dask: PyPI requires_dist of dask@2026.11.0: toolz>=0.12.0 (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:dask: PyPI requires_dist of dask@2026.11.0: importlib_metadata>=4.13.0; python_version < "3.12" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:dask: PyPI requires_dist of dask@2026.11.0: numpy>=1.24; extra == "array" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:dask: PyPI requires_dist of dask@2026.11.0: pandas>=2.0; extra == "dataframe" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:dask: PyPI requires_dist of dask@2026.11.0: pyarrow>=16.0; extra == "dataframe" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:dask: PyPI requires_dist of dask@2026.11.0: jinja2>=2.10.3; extra == "diagnostics" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:lz4 for tech:dask: PyPI requires_dist of dask@2026.11.0: lz4>=4.3.2; extra == "complete" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:dask: PyPI requires_dist of dask@2026.11.0: pytest; extra == "test" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:dask: PyPI requires_dist of dask@2026.11.0: pytest-cov; extra == "test" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:dask: PyPI requires_dist of dask@2026.11.0: pytest-mock; extra == "test" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:dask: PyPI requires_dist of dask@2026.11.0: pytest-timeout; extra == "test" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:dask: PyPI requires_dist of dask@2026.11.0: pytest-xdist; extra == "test" (source: https://pypi.org/pypi/dask/json).'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/dask/json). pypi releases: major 0 last published 2018-11-15; major 2020 first published 2020-12-11; zero publishes since || pypi releases: major 1 la…'
    source_url: https://pypi.org/pypi/dask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
