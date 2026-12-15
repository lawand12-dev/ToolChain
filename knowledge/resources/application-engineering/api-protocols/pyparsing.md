---
schema_version: "2.0.0"
id: "tech:pyparsing"
record_revision: 3
kind: "library"
name: "pyparsing"
aliases: []
summary: "pyparsing - Classes and methods to define and execute parsing grammars."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "pyparsing", github_repo: "pyparsing/pyparsing"}
links:
  official_site: "https://pyparsing-docs.readthedocs.io/en/latest/"
  documentation: "https://github.com/pyparsing/pyparsing/blob/HEAD/README.rst"
  repository: "https://github.com/pyparsing/pyparsing"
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
  note: "Listed on the PyPI registry at version 3.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.3","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2007-06-30"},{"major":"2","status":"unknown","released_at":"2013-02-27"},{"major":"3","status":"current","released_at":"2021-10-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: pyparsing - Classes and methods to define and execute parsing grammars."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jinja2
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "pyparsing is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pyparsing can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pyparsing/pyparsing LICENSE states MIT license terms for pyparsing.", source_url: "https://raw.githubusercontent.com/pyparsing/pyparsing/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pyparsing/pyparsing README describes pyparsing and its usage.", source_url: "https://raw.githubusercontent.com/pyparsing/pyparsing/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyparsing/pyparsing pyproject.toml declares the pyparsing package metadata.", source_url: "https://raw.githubusercontent.com/pyparsing/pyparsing/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pyparsing/pyparsing releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/pyparsing/pyparsing/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyparsing/pyparsing repository contains the pyparsing source code."
    source_url: "https://github.com/pyparsing/pyparsing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyparsing/pyparsing pyproject.toml declares jinja2 in the diagrams optional dependencies for pyparsing."
    source_url: "https://raw.githubusercontent.com/pyparsing/pyparsing/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyparsing/pyparsing release 3.3.3 publishes pyparsing version 3.3.3."
    source_url: "https://github.com/pyparsing/pyparsing/releases/tag/3.3.3"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.3"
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
  package_name: "pyparsing"
  install_command: "pip install pyparsing"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyparsing
  type: company
  url: https://github.com/pyparsing
---

# pyparsing

## Overview
pyparsing - Classes and methods to define and execute parsing grammars.

## When to use
- You are working on a pypi project and need: pyparsing - Classes and methods to define and execute parsing grammars.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyparsing
```

## Configuration and usage
See the upstream documentation at https://pyparsing-docs.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyparsing version 3.3.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pyparsing/json | 2026-12-12 |
| `ev-002` | Demand evidence: 433,165,988 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pyparsing | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
