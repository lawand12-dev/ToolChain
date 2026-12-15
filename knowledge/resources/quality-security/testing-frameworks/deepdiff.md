---
schema_version: "2.0.0"
id: "tech:deepdiff"
record_revision: 3
kind: "library"
name: "deepdiff"
aliases: []
summary: "Deep Difference and Search of any Python object/data."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "deepdiff", github_repo: "qlustered/deepdiff"}
links:
  official_site: "https://zepworks.com/deepdiff/"
  documentation: "https://github.com/qlustered/deepdiff/blob/HEAD/README.md"
  repository: "https://github.com/qlustered/deepdiff"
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
  note: "Listed on the PyPI registry at version 9.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-09-27"},{"major":"1","status":"eol","released_at":"2016-02-27","snapshot_path":"knowledge/versions/tech-deepdiff/1.md","migration_url":"https://pypi.org/pypi/deepdiff/json"},{"major":"2","status":"eol","released_at":"2016-08-07","snapshot_path":"knowledge/versions/tech-deepdiff/2.md","migration_url":"https://pypi.org/pypi/deepdiff/json"},{"major":"3","status":"eol","released_at":"2017-01-27","snapshot_path":"knowledge/versions/tech-deepdiff/3.md","migration_url":"https://pypi.org/pypi/deepdiff/json"},{"major":"4","status":"eol","released_at":"2019-03-24","snapshot_path":"knowledge/versions/tech-deepdiff/4.md","migration_url":"https://pypi.org/pypi/deepdiff/json"},{"major":"5","status":"eol","released_at":"2020-06-23","snapshot_path":"knowledge/versions/tech-deepdiff/5.md","migration_url":"https://pypi.org/pypi/deepdiff/json"},{"major":"6","status":"eol","released_at":"2022-10-18","snapshot_path":"knowledge/versions/tech-deepdiff/6.md","migration_url":"https://pypi.org/pypi/deepdiff/json"},{"major":"7","status":"unknown","released_at":"2024-04-08"},{"major":"8","status":"unknown","released_at":"2024-08-27"},{"major":"9","status":"current","released_at":"2026-03-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Deep Difference and Search of any Python object/data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pydantic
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
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official qlustered/deepdiff LICENSE file sets out the license terms for deepdiff.", source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official qlustered/deepdiff repository contains the deepdiff source code and README documentation.", source_url: "https://github.com/qlustered/deepdiff", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official qlustered/deepdiff pyproject.toml describes the deepdiff package configuration.", source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official qlustered/deepdiff releases page publishes the deepdiff release history, including the 9.x line."
    source_url: "https://github.com/qlustered/deepdiff/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official qlustered/deepdiff pyproject.toml defines the deepdiff package configuration."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official qlustered/deepdiff pyproject.toml lists click in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official qlustered/deepdiff pyproject.toml lists pyyaml in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official qlustered/deepdiff pyproject.toml lists coverage in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official qlustered/deepdiff pyproject.toml lists numpy in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official qlustered/deepdiff pyproject.toml lists python-dateutil in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official qlustered/deepdiff pyproject.toml lists orjson in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official qlustered/deepdiff pyproject.toml lists tomli-w in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official qlustered/deepdiff pyproject.toml lists pandas in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official qlustered/deepdiff pyproject.toml lists polars in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official qlustered/deepdiff pyproject.toml lists pytz in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official qlustered/deepdiff pyproject.toml lists Sphinx in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official qlustered/deepdiff pyproject.toml lists pydantic in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official qlustered/deepdiff pyproject.toml lists pytest in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official qlustered/deepdiff pyproject.toml lists pytest-cov in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official qlustered/deepdiff pyproject.toml lists python-dotenv in its dependency declarations for deepdiff."
    source_url: "https://github.com/qlustered/deepdiff/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official qlustered/deepdiff releases page lists versioned deepdiff releases across its release history."
    source_url: "https://github.com/qlustered/deepdiff/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "deepdiff"
  install_command: "pip install deepdiff"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: qlustered
  type: company
  url: https://github.com/qlustered
---

# deepdiff

## Overview
Deep Difference and Search of any Python object/data.

## When to use
- You are working on a pypi project and need: Deep Difference and Search of any Python object/data.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install deepdiff
```

## Configuration and usage
See the upstream documentation at https://zepworks.com/deepdiff/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists deepdiff version 9.3.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/deepdiff/json | 2026-12-12 |
| `ev-002` | Demand evidence: 61,359,696 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/deepdiff | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
