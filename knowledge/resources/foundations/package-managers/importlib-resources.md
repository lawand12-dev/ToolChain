---
schema_version: "2.0.0"
id: "tech:importlib-resources"
record_revision: 3
kind: "library"
name: "importlib-resources"
aliases: []
summary: importlib-resources is a backport of the Python standard library importlib.resources module for older Pythons, making reading resources included in packages easier.
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {pypi_package: "importlib-resources", github_repo: "python/importlib_resources"}
links:
  official_site: null
  documentation: "https://github.com/python/importlib_resources/blob/HEAD/README.rst"
  repository: "https://github.com/python/importlib_resources"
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
  note: "Listed on the PyPI registry at version 7.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-12-07"},{"major":"1","status":"eol","released_at":"2018-06-28","snapshot_path":"knowledge/versions/tech-importlib-resources/1.md","migration_url":"https://pypi.org/pypi/importlib-resources/json"},{"major":"2","status":"eol","released_at":"2020-06-08","snapshot_path":"knowledge/versions/tech-importlib-resources/2.md","migration_url":"https://pypi.org/pypi/importlib-resources/json"},{"major":"3","status":"eol","released_at":"2020-06-30","snapshot_path":"knowledge/versions/tech-importlib-resources/3.md","migration_url":"https://pypi.org/pypi/importlib-resources/json"},{"major":"4","status":"eol","released_at":"2020-12-23","snapshot_path":"knowledge/versions/tech-importlib-resources/4.md","migration_url":"https://pypi.org/pypi/importlib-resources/json"},{"major":"5","status":"eol","released_at":"2021-01-10","snapshot_path":"knowledge/versions/tech-importlib-resources/5.md","migration_url":"https://pypi.org/pypi/importlib-resources/json"},{"major":"6","status":"unknown","released_at":"2023-07-07"},{"major":"7","status":"current","released_at":"2026-04-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Read resources from Python packages."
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
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python/importlib_resources pyproject.toml manifest at HEAD declares the Apache-2.0 license.", source_url: "https://raw.githubusercontent.com/python/importlib_resources/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python/importlib_resources repository is the project repository presenting the importlib-resources source.", source_url: "https://github.com/python/importlib_resources", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python/importlib_resources release v7.1.0 publishes version 7.1.0 of the project.", source_url: "https://github.com/python/importlib_resources/releases/tag/v7.1.0", source_tier: "tier1_official_primary", version_scope: "7.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python/importlib_resources releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/python/importlib_resources/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python/importlib_resources repository presents the importlib-resources project maintained in that repository."
    source_url: "https://github.com/python/importlib_resources"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python/importlib_resources pyproject.toml manifest at HEAD lists pytest in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python/importlib_resources/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python/importlib_resources pyproject.toml manifest at HEAD lists sphinx in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python/importlib_resources/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python/importlib_resources pyproject.toml manifest at HEAD lists pytest-cov in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python/importlib_resources/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python/importlib_resources releases page lists versioned releases of the importlib-resources project."
    source_url: "https://github.com/python/importlib_resources/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python/importlib_resources). README.rst: ''importlib_resources is a backport of Python standard library module for older Pythons.'' and ''making reading resources included…'
    source_url: https://github.com/python/importlib_resources
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "importlib-resources"
  install_command: "pip install importlib-resources"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python
  type: company
  url: https://github.com/python
---

# importlib-resources

## Overview
Read resources from Python packages.

## When to use
- You are working on a pypi project and need: Read resources from Python packages.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install importlib-resources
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
- Latest stable recorded at creation: 7.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists importlib-resources version 7.1.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/importlib-resources/json | 2026-12-12 |
| `ev-002` | Demand evidence: 63,446,824 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/importlib-resources | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
