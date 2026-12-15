---
schema_version: "2.0.0"
id: "tech:coverage"
record_revision: 2
kind: "developer_tool"
name: "coverage.py"
aliases: []
summary: "Code coverage measurement for Python showing lines executed and missed by tests."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: [open-source]
external_ids: {pypi_package: "coverage", github_repo: "coveragepy/coveragepy"}
links:
  official_site: "https://coverage.readthedocs.io/en/7.18.0"
  documentation: https://coverage.readthedocs.io
  repository: "https://github.com/coveragepy/coveragepy"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 7.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.18.0","lts":null,"tracked_majors":[{"major":"2","status":"unknown","released_at":null},{"major":"3","status":"eol","released_at":"2009-06-14","snapshot_path":"knowledge/versions/tech-coverage/3.md","migration_url":"https://pypi.org/pypi/coverage/json"},{"major":"4","status":"eol","released_at":"2015-09-20","snapshot_path":"knowledge/versions/tech-coverage/4.md","migration_url":"https://pypi.org/pypi/coverage/json"},{"major":"5","status":"eol","released_at":"2019-12-14","snapshot_path":"knowledge/versions/tech-coverage/5.md","migration_url":"https://pypi.org/pypi/coverage/json"},{"major":"6","status":"unknown","released_at":"2021-10-03"},{"major":"7","status":"current","released_at":"2022-12-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Code coverage measurement for Python showing lines executed and missed by tests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest
    relation: works_with
    conditions: "Coverage.py measures lines executed by Python tests, including pytest test suites, and reports missed lines."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
  - target_id: tech:github-actions
    relation: works_with
    conditions: "Coverage.py runs in CI pipelines to measure and report test coverage for Python projects."
    status: conditional
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official coveragepy/coveragepy LICENSE.txt file states the Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/coveragepy/coveragepy/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official coveragepy/coveragepy release 7.18.0 confirms version 7.18.0 of coverage is published.", source_url: "https://github.com/coveragepy/coveragepy/releases/tag/7.18.0", source_tier: "tier1_official_primary", version_scope: "7.18.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official coveragepy/coveragepy README presents Coverage.py, code coverage measurement for Python showing lines executed and missed by tests."
    source_url: "https://raw.githubusercontent.com/coveragepy/coveragepy/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Coverage.py documentation for version 7.18.0 describes measuring Python code coverage."
    source_url: "https://coverage.readthedocs.io/en/7.18.0"
    source_tier: "tier1_official_primary"
    version_scope: "7.18.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official coveragepy/coveragepy releases page publishes the 7.x release history for coverage."
    source_url: "https://github.com/coveragepy/coveragepy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/coveragepy/coveragepy). README for coveragepy/coveragepy describes “Code coverage measurement for Python showing lines executed and missed by tests.”; install toke…'
    source_url: https://github.com/coveragepy/coveragepy
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official coveragepy/coveragepy tags page lists the 7.18.0 tag for coverage."
    source_url: "https://github.com/coveragepy/coveragepy/tags"
    source_tier: "tier1_official_primary"
    version_scope: "7.18.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pytest-dev/pytest repository presents pytest as the Python testing framework for writing and running tests."
    source_url: "https://github.com/pytest-dev/pytest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Ned Batchelder and many others
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - code_coverage_measurement
    - coverage_reporting
  config_files:
    - .coveragerc
    - pyproject.toml [tool.coverage]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# coverage.py

## Overview
Code coverage measurement for Python showing lines executed and missed by tests.

## When to use
- You are working on a pypi project and need: Code coverage measurement for Python showing lines executed and missed by tests.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install coverage
```

## Configuration and usage
See the upstream documentation at https://coverage.readthedocs.io/en/7.18.0; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists coverage version 7.18.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/coverage/json | 2026-12-12 |
| `ev-002` | Demand evidence: 365,919,629 PyPI downloads last month (pypistats.org). | pypistats.org/packages/coverage | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
