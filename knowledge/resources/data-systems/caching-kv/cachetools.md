---
schema_version: "2.0.0"
id: "tech:cachetools"
record_revision: 3
kind: "library"
name: "cachetools"
aliases: []
summary: "Extensible memoizing collections and decorators."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {pypi_package: "cachetools", github_repo: "tkem/cachetools"}
links:
  official_site: "https://cachetools.readthedocs.io/en/stable/"
  documentation: "https://github.com/tkem/cachetools/blob/HEAD/README.rst"
  repository: "https://github.com/tkem/cachetools"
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
  note: "Listed on the PyPI registry at version 8.0.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-03-22"},{"major":"1","status":"eol","released_at":"2014-12-19","snapshot_path":"knowledge/versions/tech-cachetools/1.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"2","status":"eol","released_at":"2016-10-03","snapshot_path":"knowledge/versions/tech-cachetools/2.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"3","status":"eol","released_at":"2018-11-04","snapshot_path":"knowledge/versions/tech-cachetools/3.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"4","status":"eol","released_at":"2019-12-15","snapshot_path":"knowledge/versions/tech-cachetools/4.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"5","status":"unknown","released_at":"2021-12-21"},{"major":"6","status":"unknown","released_at":"2025-05-23"},{"major":"7","status":"unknown","released_at":"2026-02-01"},{"major":"8","status":"current","released_at":"2026-11-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Extensible memoizing collections and decorators."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:joblib"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "cachetools memoizing collections provide in-process caching comparable to joblib caching for repeated Python calls."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:redis"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cachetools in-process memoization can front slower Redis lookups in Python services."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the cachetools repository states MIT terms.", source_url: "https://github.com/tkem/cachetools/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cachetools repository README describes cachetools and its usage.", source_url: "https://github.com/tkem/cachetools/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the cachetools repository declares the cachetools package.", source_url: "https://github.com/tkem/cachetools/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tkem/cachetools releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/tkem/cachetools/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tkem/cachetools releases page lists published cachetools releases."
    source_url: "https://github.com/tkem/cachetools/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tkem/cachetools release v8.0.5 confirms cachetools version 8.0.5 published."
    source_url: "https://github.com/tkem/cachetools/releases/tag/v8.0.5"
    source_tier: "tier1_official_primary"
    version_scope: "8.0.5"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the cachetools repository declares the cachetools package and its dependencies."
    source_url: "https://github.com/tkem/cachetools/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cachetools"
  install_command: "pip install cachetools"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tkem
  type: unknown
  url: https://github.com/tkem
---

# cachetools

## Overview
Extensible memoizing collections and decorators.

## When to use
- You are working on a pypi project and need: Extensible memoizing collections and decorators.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cachetools
```

## Configuration and usage
See the upstream documentation at https://cachetools.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.0.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cachetools version 8.0.5 under license MIT (accessed 2026-12-12). | pypi.org/pypi/cachetools/json | 2026-12-12 |
| `ev-002` | Demand evidence: 320,834,505 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cachetools | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
