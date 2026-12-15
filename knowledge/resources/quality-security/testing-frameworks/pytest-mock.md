---
schema_version: "2.0.0"
id: "tech:pytest-mock"
record_revision: 2
kind: "developer_tool"
name: "pytest-mock"
aliases: []
summary: "Thin-wrapper around the mock package for easier use with pytest."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pytest-mock", github_repo: "pytest-dev/pytest-mock"}
links:
  official_site: "https://pytest-mock.readthedocs.io/en/latest/"
  documentation: "https://github.com/pytest-dev/pytest-mock/blob/HEAD/README.rst"
  repository: "https://github.com/pytest-dev/pytest-mock"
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
  note: "Listed on the PyPI registry at version 3.17.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.17.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-07-17"},{"major":"1","status":"unknown","released_at":"2016-05-19"},{"major":"2","status":"unknown","released_at":"2020-01-04"},{"major":"3","status":"current","released_at":"2020-03-31"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Thin-wrapper around the mock package for easier use with pytest."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytest-mock is a Python pytest plugin that provides a mocker fixture."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:pytest-asyncio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytest-mock and pytest-asyncio are both pytest plugins that extend pytest fixtures for tests."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pytest-dev/pytest-mock LICENSE file is the license text for pytest-mock (MIT).", source_url: "https://github.com/pytest-dev/pytest-mock/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pytest-dev/pytest-mock release v3.17.0 confirms version 3.17.0 of pytest-mock.", source_url: "https://github.com/pytest-dev/pytest-mock/releases/tag/v3.17.0", source_tier: "tier1_official_primary", version_scope: "3.17.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official pytest-dev/pytest-mock release v3.17.0 is part of the published release history for pytest-mock."
    source_url: "https://github.com/pytest-dev/pytest-mock/releases/tag/v3.17.0"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official GitHub repository pytest-dev/pytest-mock is the upstream source repository for pytest-mock."
    source_url: "https://github.com/pytest-dev/pytest-mock"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml at HEAD lists pytest among pytest-mock's dependency fields."
    source_url: "https://github.com/pytest-dev/pytest-mock/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pytest-dev/pytest-mock). README for pytest-dev/pytest-mock describes “Thin-wrapper around the mock package for easier use with pytest.”; install tokens seen: pip.'
    source_url: https://github.com/pytest-dev/pytest-mock
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official README at HEAD presents pytest-mock as a plugin providing a mocker fixture for pytest."
    source_url: "https://github.com/pytest-dev/pytest-mock/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pytest-dev
  type: company
  url: https://github.com/pytest-dev
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - pytest_mock_fixtures
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# pytest-mock

## Overview
Thin-wrapper around the mock package for easier use with pytest.

## When to use
- You are working on a pypi project and need: Thin-wrapper around the mock package for easier use with pytest.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytest-mock
```

## Configuration and usage
See the upstream documentation at https://pytest-mock.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.17.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytest-mock version 3.17.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pytest-mock/json | 2026-12-12 |
| `ev-002` | Demand evidence: 92,990,792 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytest-mock | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
