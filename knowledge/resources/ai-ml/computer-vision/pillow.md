---
schema_version: "2.0.0"
id: "tech:pillow"
record_revision: 4
kind: "library"
name: "Pillow"
aliases: []
summary: "Python Imaging Library fork for opening, manipulating and saving many image formats."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: [open-source]
external_ids: {pypi_package: "pillow", github_repo: "python-pillow/Pillow"}
links:
  official_site: "https://pillow.readthedocs.io"
  documentation: https://python-pillow.org
  repository: "https://github.com/python-pillow/Pillow"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT-CMU", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-CMU licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 13.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2010-07-31"},{"major":"2","status":"eol","released_at":"2013-03-15","snapshot_path":"knowledge/versions/tech-pillow/2.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"3","status":"eol","released_at":"2015-10-01","snapshot_path":"knowledge/versions/tech-pillow/3.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"4","status":"eol","released_at":"2017-01-02","snapshot_path":"knowledge/versions/tech-pillow/4.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"5","status":"eol","released_at":"2018-01-01","snapshot_path":"knowledge/versions/tech-pillow/5.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"6","status":"eol","released_at":"2019-04-02","snapshot_path":"knowledge/versions/tech-pillow/6.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"7","status":"eol","released_at":"2020-01-02","snapshot_path":"knowledge/versions/tech-pillow/7.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"8","status":"eol","released_at":"2020-10-14","snapshot_path":"knowledge/versions/tech-pillow/8.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"9","status":"eol","released_at":"2022-01-02","snapshot_path":"knowledge/versions/tech-pillow/9.md","migration_url":"https://pypi.org/pypi/pillow/json"},{"major":"10","status":"unknown","released_at":"2023-07-01"},{"major":"11","status":"unknown","released_at":"2024-10-15"},{"major":"12","status":"unknown","released_at":"2025-10-15"},{"major":"13","status":"current","released_at":"2026-10-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python Imaging Library fork for opening, manipulating and saving many image formats."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT-CMU terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:defusedxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-pillow/Pillow LICENSE at tag 13.0.0 states Pillow is distributed under MIT-CMU terms.", source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "13.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-pillow/Pillow README at 13.0.0 presents Pillow as the friendly PIL fork Python imaging library.", source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/README.md", source_tier: "tier1_official_primary", version_scope: "13.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-pillow/Pillow release 13.0.0 confirms latest stable version 13.0.0.", source_url: "https://github.com/python-pillow/Pillow/releases/tag/13.0.0", source_tier: "tier1_official_primary", version_scope: "13.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-pillow/Pillow releases page publishes the Pillow release history used for tracked majors, including the 13.x line."
    source_url: "https://github.com/python-pillow/Pillow/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-pillow/Pillow repository contains the Pillow source code."
    source_url: "https://github.com/python-pillow/Pillow"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares sphinx>=8.2 under extra \"docs\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares pyarrow under extra \"test-arrow\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares coverage>=7.4.2 under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares defusedxml under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares packaging under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares psutil; sys_platform=='linux' or sys_platform=='darwin' under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares pytest under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares pytest-cov under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares pytest-timeout under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares pytest-xdist under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official python-pillow/Pillow pyproject.toml at tag 13.0.0 declares setuptools under extra \"tests\"."
    source_url: "https://github.com/python-pillow/Pillow/blob/13.0.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official python-pillow/Pillow releases page lists Pillow releases with their publication dates."
    source_url: "https://github.com/python-pillow/Pillow/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pillow"
  install_command: "pip install pillow"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-pillow
  type: company
  url: https://github.com/python-pillow
---

# Pillow

## Overview
Python Imaging Library fork for opening, manipulating and saving many image formats.

## When to use
- You are working on a pypi project and need: Python Imaging Library fork for opening, manipulating and saving many image formats.

## When to avoid
- Your license policy cannot accept MIT-CMU terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pillow
```

## Configuration and usage
See the upstream documentation at https://pillow.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 13.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pillow version 13.0.0 under license MIT-CMU (accessed 2026-12-12). | pypi.org/pypi/pillow/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~715M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
