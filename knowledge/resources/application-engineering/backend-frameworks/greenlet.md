---
schema_version: "2.0.0"
id: "tech:greenlet"
record_revision: 3
kind: "library"
name: "greenlet"
aliases: []
summary: "Lightweight in-process concurrent programming."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "greenlet", github_repo: "python-greenlet/greenlet"}
links:
  official_site: "https://greenlet.readthedocs.io"
  documentation: "https://github.com/python-greenlet/greenlet/blob/HEAD/README.rst"
  repository: "https://github.com/python-greenlet/greenlet"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT AND PSF-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT AND PSF-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.5.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.5.6","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2006-01-10"},{"major":"1","status":"unknown","released_at":"2021-01-13"},{"major":"2","status":"unknown","released_at":"2022-10-31"},{"major":"3","status":"current","released_at":"2023-10-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Lightweight in-process concurrent programming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT AND PSF-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-greenlet/greenlet LICENSE file states MIT AND PSF-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/python-greenlet/greenlet/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-greenlet/greenlet repository is the project repository presenting the greenlet source.", source_url: "https://github.com/python-greenlet/greenlet", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-greenlet/greenlet release 3.5.6 publishes version 3.5.6 of the project.", source_url: "https://github.com/python-greenlet/greenlet/releases/tag/3.5.6", source_tier: "tier1_official_primary", version_scope: "3.5.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-greenlet/greenlet tags page lists version tags for the 3.x release line."
    source_url: "https://github.com/python-greenlet/greenlet/tags"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-greenlet/greenlet repository presents the greenlet project maintained in that repository."
    source_url: "https://github.com/python-greenlet/greenlet"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-greenlet/greenlet pyproject.toml manifest at HEAD lists Sphinx in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python-greenlet/greenlet/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-greenlet/greenlet pyproject.toml manifest at HEAD lists psutil in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python-greenlet/greenlet/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python-greenlet/greenlet pyproject.toml manifest at HEAD lists setuptools in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python-greenlet/greenlet/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python-greenlet/greenlet tags page lists version tags of the greenlet project."
    source_url: "https://github.com/python-greenlet/greenlet/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "greenlet"
  install_command: "pip install greenlet"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-greenlet
  type: company
  url: https://github.com/python-greenlet
---

# greenlet

## Overview
Lightweight in-process concurrent programming.

## When to use
- You are working on a pypi project and need: Lightweight in-process concurrent programming.

## When to avoid
- Your license policy cannot accept MIT AND PSF-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install greenlet
```

## Configuration and usage
See the upstream documentation at https://greenlet.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.5.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists greenlet version 3.5.6 under license MIT AND PSF-2.0 (accessed 2026-12-12). | pypi.org/pypi/greenlet/json | 2026-12-12 |
| `ev-002` | Demand evidence: 436,009,880 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/greenlet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
