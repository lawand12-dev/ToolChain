---
schema_version: "2.0.0"
id: "tech:typeguard"
record_revision: 3
kind: "library"
name: "typeguard"
aliases: []
summary: typeguard provides run-time type checking for Python functions defined with PEP 484 type annotations, usable with static type checkers as an additional layer of type safety.
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {pypi_package: "typeguard", github_repo: "agronholm/typeguard"}
links:
  official_site: "https://typeguard.readthedocs.io/en/latest/"
  documentation: "https://typeguard.readthedocs.io/en/latest/userguide.html"
  repository: "https://github.com/agronholm/typeguard"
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
  note: "Listed on the PyPI registry at version 4.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.7.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-12-29"},{"major":"2","status":"eol","released_at":"2016-12-10","snapshot_path":"knowledge/versions/tech-typeguard/2.md","migration_url":"https://pypi.org/pypi/typeguard/json"},{"major":"3","status":"unknown","released_at":"2023-03-14"},{"major":"4","status":"current","released_at":"2023-05-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Run-time type checker for Python."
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
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "typeguard official pyproject lists pytest in its test dependencies."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: tech:mypy
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: "typeguard complements static type checkers such as mypy with additional run-time type safety."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official typeguard LICENSE file is the MIT license, copyright Alex Gronholm.", source_url: "https://github.com/agronholm/typeguard/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.rst carries a ReadTheDocs badge linking the latest typeguard documentation.", source_url: "https://github.com/agronholm/typeguard/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml names the project typeguard, described as Run-time type checker for Python.", source_url: "https://github.com/agronholm/typeguard/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Typeguard 4.7.0 documentation publishes a user guide for using typeguard."
    source_url: "https://typeguard.readthedocs.io/en/latest/userguide.html"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists Alex Gronholm as author and Jason R. Coombs and Andre Theo Lauret as maintainers."
    source_url: "https://github.com/agronholm/typeguard/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official agronholm/typeguard GitHub release 4.7.0 exists for typeguard."
    source_url: "https://github.com/agronholm/typeguard/releases/tag/4.7.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README.rst describes run-time type checking for functions with PEP 484 type annotations."
    source_url: "https://github.com/agronholm/typeguard/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/agronholm/typeguard). README.rst: ''This library provides run-time type checking for functions defined with PEP 484 argument (and return) type annotations''; ''It can be us…'
    source_url: https://github.com/agronholm/typeguard
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "typeguard"
  install_command: "pip install typeguard"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: agronholm
  type: unknown
  url: https://github.com/agronholm
---

# typeguard

## Overview
Run-time type checker for Python.

## When to use
- You are working on a pypi project and need: Run-time type checker for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install typeguard
```

## Configuration and usage
See the upstream documentation at https://typeguard.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists typeguard version 4.7.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/typeguard/json | 2026-12-12 |
| `ev-002` | Demand evidence: 76,343,637 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/typeguard | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
