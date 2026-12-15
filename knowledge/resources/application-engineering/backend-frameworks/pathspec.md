---
schema_version: "2.0.0"
id: "tech:pathspec"
record_revision: 3
kind: "library"
name: "pathspec"
aliases: []
summary: "Utility library for gitignore style pattern matching of file paths."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pathspec", github_repo: "cpburnz/python-pathspec"}
links:
  official_site: "https://python-path-specification.readthedocs.io/en/latest/index.html"
  documentation: "https://python-path-specification.readthedocs.io/en/latest/api.html"
  repository: "https://github.com/cpburnz/python-pathspec"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MPL-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MPL-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-12-17"},{"major":"1","status":"current","released_at":"2026-01-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Utility library for gitignore style pattern matching of file paths."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MPL-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:git
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "pathspec is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pathspec can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official cpburnz/python-pathspec LICENSE-MPL-2.0 states MPL-2.0 license terms for pathspec.", source_url: "https://raw.githubusercontent.com/cpburnz/python-pathspec/HEAD/LICENSE-MPL-2.0", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cpburnz/python-pathspec README describes pathspec and its usage.", source_url: "https://raw.githubusercontent.com/cpburnz/python-pathspec/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official cpburnz/python-pathspec pyproject.toml declares the pathspec package metadata.", source_url: "https://raw.githubusercontent.com/cpburnz/python-pathspec/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official cpburnz/python-pathspec releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/cpburnz/python-pathspec/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official cpburnz/python-pathspec repository contains the pathspec source code."
    source_url: "https://github.com/cpburnz/python-pathspec"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official cpburnz/python-pathspec release v1.1.1 publishes pathspec version 1.1.1."
    source_url: "https://github.com/cpburnz/python-pathspec/releases/tag/v1.1.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pathspec README describes pathspec as a utility for Git gitignore pattern matching."
    source_url: "https://raw.githubusercontent.com/cpburnz/python-pathspec/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pathspec"
  install_command: "pip install pathspec"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: cpburnz
  type: unknown
  url: https://github.com/cpburnz
---

# pathspec

## Overview
Utility library for gitignore style pattern matching of file paths.

## When to use
- You are working on a pypi project and need: Utility library for gitignore style pattern matching of file paths.

## When to avoid
- Your license policy cannot accept MPL-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pathspec
```

## Configuration and usage
See the upstream documentation at https://python-path-specification.readthedocs.io/en/latest/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pathspec version 1.1.1 under license MPL-2.0 (accessed 2026-12-12). | pypi.org/pypi/pathspec/json | 2026-12-12 |
| `ev-002` | Demand evidence: 658,492,177 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pathspec | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
