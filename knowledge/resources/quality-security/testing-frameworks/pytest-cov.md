---
schema_version: "2.0.0"
id: "tech:pytest-cov"
record_revision: 1
kind: "developer_tool"
name: "pytest-cov"
aliases: []
summary: pytest-cov provides coverage functionality as a pytest plugin, with extras over `coverage run` such as automatic erasing and combination of .coverage files.
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pytest-cov", github_repo: "pytest-dev/pytest-cov"}
links:
  official_site: "https://pytest-cov.readthedocs.io/"
  documentation: null
  repository: "https://github.com/pytest-dev/pytest-cov"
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
  note: "Listed on the PyPI registry at version 7.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-04-25"},{"major":"1","status":"eol","released_at":"2010-08-02","snapshot_path":"knowledge/versions/tech-pytest-cov/1.md","migration_url":"https://pypi.org/pypi/pytest-cov/json"},{"major":"2","status":"eol","released_at":"2015-07-28","snapshot_path":"knowledge/versions/tech-pytest-cov/2.md","migration_url":"https://pypi.org/pypi/pytest-cov/json"},{"major":"3","status":"eol","released_at":"2021-10-04","snapshot_path":"knowledge/versions/tech-pytest-cov/3.md","migration_url":"https://pypi.org/pypi/pytest-cov/json"},{"major":"4","status":"eol","released_at":"2022-09-28","snapshot_path":"knowledge/versions/tech-pytest-cov/4.md","migration_url":"https://pypi.org/pypi/pytest-cov/json"},{"major":"5","status":"unknown","released_at":"2024-03-24"},{"major":"6","status":"unknown","released_at":"2024-10-29"},{"major":"7","status":"current","released_at":"2025-09-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pytest plugin for measuring coverage."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:coverage
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pytest-cov version 7.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pytest-cov/json", "source_tier": "tier2_registry_advisory", "version_scope": "7.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 273,721,537 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pytest-cov", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:pytest-cov: versions.tracked_majors (source: https://pypi.org/pypi/pytest-cov/json).'
    source_url: https://pypi.org/pypi/pytest-cov/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pytest-cov: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pytest-dev/pytest-cov).'
    source_url: https://github.com/pytest-dev/pytest-cov
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:pytest-cov: PyPI requires_dist of pytest-cov@7.1.0: coverage[toml]>=7.10.6 (source: https://pypi.org/pypi/pytest-cov/json).'
    source_url: https://pypi.org/pypi/pytest-cov/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:pytest-cov: PyPI requires_dist of pytest-cov@7.1.0: pytest>=7 (source: https://pypi.org/pypi/pytest-cov/json).'
    source_url: https://pypi.org/pypi/pytest-cov/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pytest-dev/pytest-cov). README for pytest-dev/pytest-cov describes “Pytest plugin for measuring coverage.”; install tokens seen: pip; config files named in README:…'
    source_url: https://github.com/pytest-dev/pytest-cov
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/pytest-cov/json). pypi releases: major 0 last published 2010-07-05; major 2 first published 2015-07-28; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/pytest-cov/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pytest-dev/pytest-cov). README.rst: ''This plugin provides coverage functionality as a pytest plugin. Compared to just using coverage run this plugin does some extras: Au…'
    source_url: https://github.com/pytest-dev/pytest-cov
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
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
    - pytest_coverage_reporting
  config_files:
    - pyproject.toml [tool.coverage]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# pytest-cov

## Overview
Pytest plugin for measuring coverage.

## When to use
- You are working on a pypi project and need: Pytest plugin for measuring coverage.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytest-cov
```

## Configuration and usage
See the upstream documentation at https://pytest-cov.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytest-cov version 7.1.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pytest-cov/json | 2026-12-12 |
| `ev-002` | Demand evidence: 273,721,537 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytest-cov | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
