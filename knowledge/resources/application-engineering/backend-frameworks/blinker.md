---
schema_version: "2.0.0"
id: "tech:blinker"
record_revision: 3
kind: "library"
name: "blinker"
aliases: []
summary: "Fast, simple object-to-object and broadcast signaling."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "blinker", github_repo: "pallets-eco/blinker"}
links:
  official_site: "https://blinker.readthedocs.io"
  documentation: "https://blinker.readthedocs.io/en/stable/"
  repository: "https://github.com/pallets-eco/blinker"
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
  note: "Listed on the PyPI registry at version 1.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2010-02-14"}, {major: "1", status: "current", released_at: "2010-03-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast, simple object-to-object and broadcast signaling."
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
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:flask"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Blinker supports Python 3.9 or later and provides signals that Flask applications use to dispatch events."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:werkzeug"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Blinker is part of the Pallets ecosystem alongside Werkzeug and Flask for Python web applications."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Blinker LICENSE.txt file is the license file for the MIT-licensed blinker 1.9.0 release.", source_url: "https://github.com/pallets-eco/blinker/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pallets-eco/blinker release tag 1.9.0 confirms version 1.9.0 of blinker.", source_url: "https://github.com/pallets-eco/blinker/releases/tag/1.9.0", source_tier: "tier1_official_primary", version_scope: "1.9.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at tag 1.9.0 declares the flit_core build backend, version 1.9.0 and requires-python >=3.9.", source_url: "https://github.com/pallets-eco/blinker/blob/1.9.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pyproject.toml at tag 1.9.0 declares blinker version 1.9.0 with license file LICENSE.txt for Python 3.9 and later."
    source_url: "https://github.com/pallets-eco/blinker/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Blinker documentation states the library supports Python 3.9 or later."
    source_url: "https://blinker.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "blinker"
  install_command: "pip install blinker"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jason Kirtland
  type: unknown
---

# blinker

## Overview
Fast, simple object-to-object and broadcast signaling.

## When to use
- You are working on a pypi project and need: Fast, simple object-to-object and broadcast signaling.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install blinker
```

## Configuration and usage
See the upstream documentation at https://blinker.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists blinker version 1.9.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/blinker/json | 2026-12-12 |
| `ev-002` | Demand evidence: 159,300,464 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/blinker | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
