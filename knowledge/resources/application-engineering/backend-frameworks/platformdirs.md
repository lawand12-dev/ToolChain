---
schema_version: "2.0.0"
id: "tech:platformdirs"
record_revision: 3
kind: "library"
name: "platformdirs"
aliases: []
summary: "A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "platformdirs", github_repo: "tox-dev/platformdirs"}
links:
  official_site: "https://platformdirs.readthedocs.io"
  documentation: "https://platformdirs.readthedocs.io/en/stable/"
  repository: "https://github.com/tox-dev/platformdirs"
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
  note: "Listed on the PyPI registry at version 4.14.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.14.10", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: "2021-07-12"}, {major: "3", status: "unknown", released_at: "2023-02-06"}, {major: "4", status: "current", released_at: "2023-11-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`."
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
    evidence_ids: ["ev-006"]
  - target_id: "tech:tox"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "platformdirs comes from the tox project and supports tox environments."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "platformdirs is used by Python tools and test suites to locate user directories."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the platformdirs repository states MIT terms.", source_url: "https://github.com/tox-dev/platformdirs/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official platformdirs repository README describes platformdirs and its usage.", source_url: "https://github.com/tox-dev/platformdirs/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the platformdirs repository declares the platformdirs package.", source_url: "https://github.com/tox-dev/platformdirs/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tox-dev/platformdirs release 4.14.10 confirms platformdirs version 4.14.10 published."
    source_url: "https://github.com/tox-dev/platformdirs/releases/tag/4.14.10"
    source_tier: "tier1_official_primary"
    version_scope: "4.14.10"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official platformdirs repository tag 4.14.10 tree contains the platformdirs 4.14.10 source snapshot."
    source_url: "https://github.com/tox-dev/platformdirs/tree/4.14.10"
    source_tier: "tier1_official_primary"
    version_scope: "4.14.10"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official platformdirs documentation describes using platformdirs."
    source_url: "https://platformdirs.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "platformdirs"
  install_command: "pip install platformdirs"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tox-dev
  type: company
  url: https://github.com/tox-dev
---

# platformdirs

## Overview
A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`.

## When to use
- You are working on a pypi project and need: A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install platformdirs
```

## Configuration and usage
See the upstream documentation at https://platformdirs.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.14.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists platformdirs version 4.14.10 under license MIT (accessed 2026-12-12). | pypi.org/pypi/platformdirs/json | 2026-12-12 |
| `ev-002` | Demand evidence: 718,939,343 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/platformdirs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
