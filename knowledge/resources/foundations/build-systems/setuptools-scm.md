---
schema_version: "2.0.0"
id: "tech:setuptools-scm"
record_revision: 2
kind: "developer_tool"
name: "setuptools-scm"
aliases: []
summary: "the blessed package to manage your versions by scm tags."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["python"]
external_ids: {pypi_package: "setuptools-scm", github_repo: "pypa/setuptools-scm"}
links:
  official_site: "https://setuptools-scm.readthedocs.io/"
  documentation: https://setuptools-scm.readthedocs.io/en/latest/
  repository: "https://github.com/pypa/setuptools-scm"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License section: both projects in the monorepo are distributed under the MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 10.3.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.3.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-02-23"},{"major":"2","status":"eol","released_at":"2018-04-10","snapshot_path":"knowledge/versions/tech-setuptools-scm/2.md","migration_url":"https://pypi.org/pypi/setuptools-scm/json"},{"major":"3","status":"eol","released_at":"2018-07-23","snapshot_path":"knowledge/versions/tech-setuptools-scm/3.md","migration_url":"https://pypi.org/pypi/setuptools-scm/json"},{"major":"4","status":"eol","released_at":"2020-05-24","snapshot_path":"knowledge/versions/tech-setuptools-scm/4.md","migration_url":"https://pypi.org/pypi/setuptools-scm/json"},{"major":"5","status":"eol","released_at":"2020-12-12","snapshot_path":"knowledge/versions/tech-setuptools-scm/5.md","migration_url":"https://pypi.org/pypi/setuptools-scm/json"},{"major":"6","status":"eol","released_at":"2021-03-17","snapshot_path":"knowledge/versions/tech-setuptools-scm/6.md","migration_url":"https://pypi.org/pypi/setuptools-scm/json"},{"major":"7","status":"eol","released_at":"2022-06-21","snapshot_path":"knowledge/versions/tech-setuptools-scm/7.md","migration_url":"https://pypi.org/pypi/setuptools-scm/json"},{"major":"8","status":"unknown","released_at":"2023-09-20"},{"major":"9","status":"unknown","released_at":"2025-08-04"},{"major":"10","status":"current","released_at":"2026-03-19"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: the blessed package to manage your versions by scm tags."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:setuptools
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:tomli
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:rich
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pypa/setuptools-scm release setuptools-scm-v10.3.4 confirms latest stable version 10.3.4.", source_url: "https://github.com/pypa/setuptools-scm/releases/tag/setuptools-scm-v10.3.4", source_tier: "tier1_official_primary", version_scope: "10.3.4", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pypa/setuptools-scm repository hosts the setuptools-scm project source and release history.", source_url: "https://github.com/pypa/setuptools-scm", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official LICENSE file in the pypa/setuptools-scm repository identifies MIT terms.", source_url: "https://raw.githubusercontent.com/pypa/setuptools-scm/HEAD/setuptools-scm/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: License section: both projects in the monorepo are distributed under the MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/pypa/setuptools-scm", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official pypa/setuptools-scm releases page publishes the 10.x release history used for tracked majors."
    source_url: "https://github.com/pypa/setuptools-scm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pypa/setuptools-scm repository is maintained under its pypa owner on GitHub."
    source_url: "https://github.com/pypa/setuptools-scm"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pypa/setuptools-scm setuptools-scm/pyproject.toml at tag setuptools-scm-v10.3.4 lists dependency packaging."
    source_url: "https://github.com/pypa/setuptools-scm/blob/setuptools-scm-v10.3.4/setuptools-scm/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "10.3.4"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pypa/setuptools-scm setuptools-scm/pyproject.toml at tag setuptools-scm-v10.3.4 lists dependency setuptools."
    source_url: "https://github.com/pypa/setuptools-scm/blob/setuptools-scm-v10.3.4/setuptools-scm/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "10.3.4"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pypa/setuptools-scm setuptools-scm/pyproject.toml at tag setuptools-scm-v10.3.4 lists dependency tomli."
    source_url: "https://github.com/pypa/setuptools-scm/blob/setuptools-scm-v10.3.4/setuptools-scm/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "10.3.4"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pypa/setuptools-scm setuptools-scm/pyproject.toml at tag setuptools-scm-v10.3.4 lists dependency rich."
    source_url: "https://github.com/pypa/setuptools-scm/blob/setuptools-scm-v10.3.4/setuptools-scm/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "10.3.4"
    observed_at: "2026-12-15"
  - id: ev-011
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pypa/setuptools-scm). README for pypa/setuptools-scm describes “the blessed package to manage your versions by scm tags.” (heading: setuptools-scm Monorepo); insta…'
    source_url: https://github.com/pypa/setuptools-scm
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-012"
    claim: "Official pypa/setuptools-scm releases page publishes the 10.x release history used for tracked majors."
    source_url: "https://github.com/pypa/setuptools-scm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
maintainer:
  name: pypa
  type: company
  url: https://github.com/pypa
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - scm_tag_version_derivation
    - package_version_management
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# setuptools-scm

## Overview
the blessed package to manage your versions by scm tags.

## When to use
- You are working on a pypi project and need: the blessed package to manage your versions by scm tags.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install setuptools-scm
```

## Configuration and usage
See the upstream documentation at https://setuptools-scm.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.3.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists setuptools-scm version 10.3.4 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/setuptools-scm/json | 2026-12-12 |
| `ev-002` | Demand evidence: 91,835,464 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/setuptools-scm | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
