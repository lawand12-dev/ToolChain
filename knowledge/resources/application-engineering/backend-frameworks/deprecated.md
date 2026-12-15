---
schema_version: "2.0.0"
id: "tech:deprecated"
record_revision: 3
kind: "library"
name: "Deprecated"
aliases: []
summary: "Python @deprecated decorator to deprecate old python classes, functions or methods."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "deprecated", github_repo: "laurent-laporte-pro/deprecated"}
links:
  official_site: "https://deprecated.readthedocs.io/en/latest/"
  documentation: "https://github.com/laurent-laporte-pro/deprecated/blob/HEAD/README.md"
  repository: "https://github.com/laurent-laporte-pro/deprecated"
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
  note: "Listed on the PyPI registry at version 3.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2017-11-20"}, {major: "3", status: "current", released_at: "2026-09-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python @deprecated decorator to deprecate old python classes, functions or methods."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sphinx
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:deprecation"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Deprecated and deprecation both provide Python decorators for marking APIs as deprecated."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Deprecated provides its @deprecated decorator for Python code."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.md file in laurent-laporte-pro/deprecated states MIT license terms for deprecated.", source_url: "https://raw.githubusercontent.com/laurent-laporte-pro/deprecated/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "3.0.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in laurent-laporte-pro/deprecated describes Deprecated as a Python @deprecated decorator for classes, functions and methods.", source_url: "https://raw.githubusercontent.com/laurent-laporte-pro/deprecated/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml in laurent-laporte-pro/deprecated at HEAD lists the Deprecated package metadata.", source_url: "https://raw.githubusercontent.com/laurent-laporte-pro/deprecated/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "3.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official laurent-laporte-pro/deprecated releases page publishes the version release history for deprecated."
    source_url: "https://github.com/laurent-laporte-pro/deprecated/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official laurent-laporte-pro/deprecated repository is the project home of deprecated."
    source_url: "https://github.com/laurent-laporte-pro/deprecated"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml in laurent-laporte-pro/deprecated at HEAD lists Sphinx among its pyproject dependencies."
    source_url: "https://raw.githubusercontent.com/laurent-laporte-pro/deprecated/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official deprecation documentation is the project home of the deprecation library."
    source_url: "https://deprecation.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python site is the project home of Python."
    source_url: "https://www.python.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "deprecated"
  install_command: "pip install deprecated"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: laurent-laporte-pro
  type: unknown
  url: https://github.com/laurent-laporte-pro
---

# Deprecated

## Overview
Python @deprecated decorator to deprecate old python classes, functions or methods.

## When to use
- You are working on a pypi project and need: Python @deprecated decorator to deprecate old python classes, functions or methods.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install deprecated
```

## Configuration and usage
See the upstream documentation at https://deprecated.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists deprecated version 3.0.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/deprecated/json | 2026-12-12 |
| `ev-002` | Demand evidence: 147,912,866 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/deprecated | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
