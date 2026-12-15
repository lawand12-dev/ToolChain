---
schema_version: "2.0.0"
id: "tech:filelock"
record_revision: 3
kind: "library"
name: "filelock"
aliases: []
summary: filelock is a platform-independent file locking library for Python, providing inter-process synchronization.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "filelock", github_repo: "tox-dev/filelock"}
links:
  official_site: "https://py-filelock.readthedocs.io"
  documentation: "https://py-filelock.readthedocs.io/en/stable/tutorials.html"
  repository: "https://github.com/tox-dev/filelock"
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
  note: "Listed on the PyPI registry at version 4.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-07-06"},{"major":"1","status":"eol","released_at":"2015-04-07","snapshot_path":"knowledge/versions/tech-filelock/1.md","migration_url":"https://pypi.org/pypi/filelock/json"},{"major":"2","status":"eol","released_at":"2015-05-29","snapshot_path":"knowledge/versions/tech-filelock/2.md","migration_url":"https://pypi.org/pypi/filelock/json"},{"major":"3","status":"unknown","released_at":"2018-01-05"},{"major":"4","status":"current","released_at":"2026-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A platform independent file lock."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:virtualenv
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "filelock is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "filelock can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tox-dev/filelock LICENSE states MIT license terms for filelock.", source_url: "https://raw.githubusercontent.com/tox-dev/filelock/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tox-dev/filelock README describes filelock and its usage.", source_url: "https://raw.githubusercontent.com/tox-dev/filelock/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tox-dev/filelock pyproject.toml declares the filelock package metadata.", source_url: "https://raw.githubusercontent.com/tox-dev/filelock/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tox-dev/filelock releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/tox-dev/filelock/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tox-dev/filelock repository contains the filelock source code."
    source_url: "https://github.com/tox-dev/filelock"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tox-dev/filelock release 4.5.1 publishes filelock version 4.5.1."
    source_url: "https://github.com/tox-dev/filelock/releases/tag/4.5.1"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.1"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://py-filelock.readthedocs.io/en/latest/). Official docs: ''A platform-independent file locking library for Python, providing inter-process synchronization:'''
    source_url: https://py-filelock.readthedocs.io/en/latest/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official filelock tutorials discuss virtualenv probing Python interpreters while filelock provides file locking."
    source_url: "https://py-filelock.readthedocs.io/en/stable/tutorials.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "filelock"
  install_command: "pip install filelock"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tox-dev
  type: company
  url: https://github.com/tox-dev
---

# filelock

## Overview
A platform independent file lock.

## When to use
- You are working on a pypi project and need: A platform independent file lock.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install filelock
```

## Configuration and usage
See the upstream documentation at https://py-filelock.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists filelock version 4.5.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/filelock/json | 2026-12-12 |
| `ev-002` | Demand evidence: 656,659,557 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/filelock | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
