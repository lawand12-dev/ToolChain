---
schema_version: "2.0.0"
id: "tech:pytest-timeout"
record_revision: 2
kind: "developer_tool"
name: "pytest-timeout"
aliases: []
summary: pytest-timeout times each test and terminates it when it takes too long, showing a stack dump of all threads running at the time.
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pytest-timeout", github_repo: "pytest-dev/pytest-timeout"}
links:
  official_site: null
  documentation: "https://github.com/pytest-dev/pytest-timeout/blob/HEAD/README.rst"
  repository: "https://github.com/pytest-dev/pytest-timeout"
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
  note: "Listed on the PyPI registry at version 2.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-02-27"},{"major":"1","status":"eol","released_at":"2015-11-15","snapshot_path":"knowledge/versions/tech-pytest-timeout/1.md","migration_url":"https://pypi.org/pypi/pytest-timeout/json"},{"major":"2","status":"current","released_at":"2021-10-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: pytest plugin to abort hanging tests."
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
  - target_id: "tech:pytest-xdist"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytest-timeout and pytest-xdist are both pytest plugins that can be enabled in the same pytest run."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytest-timeout setup.cfg declares python_requires >=3.10 and pytest>=8.4.0 at HEAD."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pytest-dev/pytest-timeout LICENSE states MIT license terms under Floris Bruynooghe copyright.", source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-timeout/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pytest-timeout README.rst describes a pytest plugin that times each test and terminates it when it takes too long.", source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-timeout/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official pytest-timeout setup.cfg declares name pytest-timeout and license MIT for the plugin."
    source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-timeout/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pytest-timeout setup.cfg declares install_requires pytest>=8.4.0 with python_requires >=3.10."
    source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-timeout/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pytest-dev/pytest-timeout). README for pytest-dev/pytest-timeout describes “pytest plugin to abort hanging tests.”; install tokens seen: pip; config files named in…'
    source_url: https://github.com/pytest-dev/pytest-timeout
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official pytest-dev/pytest-timeout releases page publishes the pytest-timeout release history used to track current majors."
    source_url: "https://github.com/pytest-dev/pytest-timeout/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pytest-dev/pytest-timeout). README (repository page excerpt): ''This plugin will time each test and terminate it when it takes too long.'' and ''when aborting it will show…'
    source_url: https://github.com/pytest-dev/pytest-timeout
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Floris Bruynooghe
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - hanging_test_timeouts
  config_files:
    - tox.ini
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# pytest-timeout

## Overview
pytest plugin to abort hanging tests.

## When to use
- You are working on a pypi project and need: pytest plugin to abort hanging tests.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytest-timeout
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
- Latest stable recorded at creation: 2.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytest-timeout version 2.4.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pytest-timeout/json | 2026-12-12 |
| `ev-002` | Demand evidence: 135,947,681 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytest-timeout | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
