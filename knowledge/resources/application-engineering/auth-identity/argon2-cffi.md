---
schema_version: "2.0.0"
id: "tech:argon2-cffi"
record_revision: 4
kind: "library"
name: "argon2-cffi"
aliases: []
summary: argon2-cffi is the simplest way to use Argon2, winner of the Password Hashing Competition, in Python.
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "argon2-cffi", github_repo: "hynek/argon2-cffi"}
links:
  official_site: "https://argon2-cffi.readthedocs.io/"
  documentation: "https://argon2-cffi.readthedocs.io/en/stable/installation.html"
  repository: "https://github.com/hynek/argon2-cffi"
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
  note: "Listed on the PyPI registry at version 25.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "25.1.0", lts: null, tracked_majors: [{"major": "25", "status": "current", "released_at": "2025-06-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Argon2 for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:argon2", relation: "alternative_to", status: "conditional", conditions: "Argon2-cffi provides Argon2 for Python, while Argon2 provides Argon2 password hashing for Node.js.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:python", relation: "works_with", status: "verified", conditions: "argon2-cffi is the simplest way to use Argon2 in Python.", evidence_ids: ["ev-006"]}
  - {target_id: "tech:django", relation: "works_with", status: "verified", conditions: "argon2-cffi provides Argon2 password hashing for Python applications including Django projects that need password hashers.", evidence_ids: ["ev-006"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official hynek/argon2-cffi LICENSE file is the MIT license text for argon2-cffi.", source_url: "https://github.com/hynek/argon2-cffi/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official hynek/argon2-cffi release tag 25.1.0 confirms version 25.1.0 of argon2-cffi.", source_url: "https://github.com/hynek/argon2-cffi/releases/tag/25.1.0", source_tier: "tier1_official_primary", version_scope: "25.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at tag 25.1.0 declares argon2-cffi under the MIT license for Python 3.8 and later, described as Argon2 for Python.", source_url: "https://github.com/hynek/argon2-cffi/blob/25.1.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "25.1.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official pyproject.toml at tag 25.1.0 declares the hatchling build backend and requires-python >=3.8.", source_url: "https://github.com/hynek/argon2-cffi/blob/25.1.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official argon2-cffi documentation provides installation guidance for the Python package."
    source_url: "https://argon2-cffi.readthedocs.io/en/stable/installation.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/hynek/argon2-cffi). README: ''Argon2 won the Password Hashing Competition and argon2-cffi is the simplest way to use it in Python:'''
    source_url: https://github.com/hynek/argon2-cffi
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "argon2-cffi"
  install_command: "pip install argon2-cffi"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: hynek
  type: unknown
  url: https://github.com/hynek
---

# argon2-cffi

## Overview
Argon2 for Python.

## When to use
- You are working on a pypi project and need: Argon2 for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install argon2-cffi
```

## Configuration and usage
See the upstream documentation at https://argon2-cffi.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 25.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists argon2-cffi version 25.1.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/argon2-cffi/json | 2026-12-12 |
| `ev-002` | Demand evidence: 85,235,652 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/argon2-cffi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
