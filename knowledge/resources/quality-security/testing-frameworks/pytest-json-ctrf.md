---
schema_version: "2.0.0"
id: "tech:pytest-json-ctrf"
record_revision: 2
kind: "developer_tool"
name: "pytest-json-ctrf"
aliases: []
summary: "Pytest plugin to generate json report in CTRF (Common Test Report Format)."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pytest-json-ctrf", github_repo: "infopulse/pytest-common-test-report-json"}
links:
  official_site: null
  documentation: "https://github.com/infopulse/pytest-common-test-report-json/blob/HEAD/README.md"
  repository: "https://github.com/infopulse/pytest-common-test-report-json"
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
  note: "Listed on the PyPI registry at version 0.6.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.5", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2024-05-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pytest plugin to generate json report in CTRF (Common Test Report Format)."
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
    evidence_ids: ["ev-004"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytest-json-ctrf is a Python pytest plugin whose pyproject requires Python 3.9 or newer."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CTRF JSON reports produced by pytest-json-ctrf are consumed by reporting steps in GitHub Actions workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pyproject.toml in infopulse/pytest-common-test-report-json at HEAD classifies pytest-json-ctrf under the MIT License.", source_url: "https://github.com/infopulse/pytest-common-test-report-json/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.md in infopulse/pytest-common-test-report-json is titled CTRF for pytest and documents the pytest plugin.", source_url: "https://github.com/infopulse/pytest-common-test-report-json/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official infopulse/pytest-common-test-report-json releases page lists the upstream releases of pytest-json-ctrf."
    source_url: "https://github.com/infopulse/pytest-common-test-report-json/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pyproject.toml in infopulse/pytest-common-test-report-json at HEAD declares dependencies including pytest, so pytest-json-ctrf requires pytest."
    source_url: "https://github.com/infopulse/pytest-common-test-report-json/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/infopulse/pytest-common-test-report-json). README for infopulse/pytest-common-test-report-json describes “Pytest plugin to generate json report in CTRF (Common Tes…'
    source_url: https://github.com/infopulse/pytest-common-test-report-json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Oleksii Ostapov
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - ctrf_json_test_reporting
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# pytest-json-ctrf

## Overview
Pytest plugin to generate json report in CTRF (Common Test Report Format).

## When to use
- You are working on a pypi project and need: Pytest plugin to generate json report in CTRF (Common Test Report Format).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytest-json-ctrf
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.6.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytest-json-ctrf version 0.6.5 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pytest-json-ctrf/json | 2026-12-12 |
| `ev-002` | Demand evidence: 109,857,471 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytest-json-ctrf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
