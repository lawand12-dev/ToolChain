---
schema_version: "2.0.0"
id: "tech:importlib-metadata"
record_revision: 2
kind: "library"
name: "importlib-metadata"
aliases: []
summary: importlib-metadata is a library to access metadata for a Python package, supplying third-party access to functionality including improvements added to subsequent Python versions.
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {pypi_package: "importlib-metadata", github_repo: "python/importlib_metadata"}
links:
  official_site: null
  documentation: https://importlib-metadata.readthedocs.io
  repository: "https://github.com/python/importlib_metadata"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 10.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-05-17"},{"major":"1","status":"eol","released_at":"2019-11-30","snapshot_path":"knowledge/versions/tech-importlib-metadata/1.md","migration_url":"https://pypi.org/pypi/importlib-metadata/json"},{"major":"2","status":"eol","released_at":"2020-09-22","snapshot_path":"knowledge/versions/tech-importlib-metadata/2.md","migration_url":"https://pypi.org/pypi/importlib-metadata/json"},{"major":"3","status":"eol","released_at":"2020-11-22","snapshot_path":"knowledge/versions/tech-importlib-metadata/3.md","migration_url":"https://pypi.org/pypi/importlib-metadata/json"},{"major":"4","status":"eol","released_at":"2021-04-18","snapshot_path":"knowledge/versions/tech-importlib-metadata/4.md","migration_url":"https://pypi.org/pypi/importlib-metadata/json"},{"major":"5","status":"eol","released_at":"2022-10-02","snapshot_path":"knowledge/versions/tech-importlib-metadata/5.md","migration_url":"https://pypi.org/pypi/importlib-metadata/json"},{"major":"6","status":"eol","released_at":"2023-01-01","snapshot_path":"knowledge/versions/tech-importlib-metadata/6.md","migration_url":"https://pypi.org/pypi/importlib-metadata/json"},{"major":"7","status":"unknown","released_at":"2023-12-03"},{"major":"8","status":"unknown","released_at":"2024-06-25"},{"major":"9","status":"unknown","released_at":"2026-03-20"},{"major":"10","status":"current","released_at":"2026-10-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Read metadata from Python packages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists importlib-metadata version 10.2.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/importlib-metadata/json", "source_tier": "tier2_registry_advisory", "version_scope": "10.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 392,083,261 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/importlib-metadata", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms importlib-metadata module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/importlib-metadata/json","source_tier":"tier2_registry_advisory","version_scope":"10.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:importlib-metadata: versions.tracked_majors (source: https://pypi.org/pypi/importlib-metadata/json).'
    source_url: https://pypi.org/pypi/importlib-metadata/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:importlib-metadata: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/python/importlib_metadata).'
    source_url: https://github.com/python/importlib_metadata
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:importlib-metadata: PyPI requires_dist of importlib-metadata@10.2.0: pytest!=8.1.*,>=6; extra == "test" (source: https://pypi.org/pypi/importlib-metadata/json).'
    source_url: https://pypi.org/pypi/importlib-metadata/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:importlib-metadata: PyPI requires_dist of importlib-metadata@10.2.0: packaging; extra == "test" (source: https://pypi.org/pypi/importlib-metadata/json).'
    source_url: https://pypi.org/pypi/importlib-metadata/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:importlib-metadata: PyPI requires_dist of importlib-metadata@10.2.0: sphinx>=3.5; extra == "doc" (source: https://pypi.org/pypi/importlib-metadata/json).'
    source_url: https://pypi.org/pypi/importlib-metadata/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:importlib-metadata: PyPI requires_dist of importlib-metadata@10.2.0: ipython; extra == "perf" (source: https://pypi.org/pypi/importlib-metadata/json).'
    source_url: https://pypi.org/pypi/importlib-metadata/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:importlib-metadata: PyPI requires_dist of importlib-metadata@10.2.0: pytest-cov; extra == "cover" (source: https://pypi.org/pypi/importlib-metadata/json).'
    source_url: https://pypi.org/pypi/importlib-metadata/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/importlib-metadata/json). pypi releases: major 0 last published 2019-09-16; major 2 first published 2020-09-22; zero publishes since || pypi releases:…'
    source_url: https://pypi.org/pypi/importlib-metadata/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python/importlib_metadata). README.rst: ''Library to access the metadata for a Python package.'' and ''This package supplies third-party access to the functionality of [imp…'
    source_url: https://github.com/python/importlib_metadata
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "importlib-metadata"
  install_command: "pip install importlib-metadata"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python
  type: company
  url: https://github.com/python
---

# importlib-metadata

## Overview
Read metadata from Python packages.

## When to use
- You are working on a pypi project and need: Read metadata from Python packages.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install importlib-metadata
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
- Latest stable recorded at creation: 10.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists importlib-metadata version 10.2.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/importlib-metadata/json | 2026-12-12 |
| `ev-002` | Demand evidence: 392,083,261 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/importlib-metadata | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
