---
schema_version: "2.0.0"
id: "tech:faker"
record_revision: 2
kind: "developer_tool"
name: "Faker"
aliases: []
summary: "Faker is a Python package that generates fake data for you."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "faker", github_repo: "joke2k/faker"}
links:
  official_site: null
  documentation: https://faker.readthedocs.io
  repository: "https://github.com/joke2k/faker"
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
  note: "Listed on the PyPI registry at version 40.69.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"40.69.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-12-23"},{"major":"1","status":"eol","released_at":"2018-11-13","snapshot_path":"knowledge/versions/tech-faker/1.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"2","status":"eol","released_at":"2019-07-15","snapshot_path":"knowledge/versions/tech-faker/2.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"3","status":"eol","released_at":"2019-12-04","snapshot_path":"knowledge/versions/tech-faker/3.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"4","status":"eol","released_at":"2020-01-14","snapshot_path":"knowledge/versions/tech-faker/4.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"5","status":"eol","released_at":"2020-12-03","snapshot_path":"knowledge/versions/tech-faker/5.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"6","status":"eol","released_at":"2021-02-03","snapshot_path":"knowledge/versions/tech-faker/6.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"7","status":"eol","released_at":"2021-03-29","snapshot_path":"knowledge/versions/tech-faker/7.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"8","status":"eol","released_at":"2021-04-05","snapshot_path":"knowledge/versions/tech-faker/8.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"9","status":"eol","released_at":"2021-10-06","snapshot_path":"knowledge/versions/tech-faker/9.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"10","status":"eol","released_at":"2021-12-07","snapshot_path":"knowledge/versions/tech-faker/10.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"11","status":"eol","released_at":"2021-12-27","snapshot_path":"knowledge/versions/tech-faker/11.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"12","status":"eol","released_at":"2022-01-31","snapshot_path":"knowledge/versions/tech-faker/12.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"13","status":"eol","released_at":"2022-02-15","snapshot_path":"knowledge/versions/tech-faker/13.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"14","status":"eol","released_at":"2022-08-12","snapshot_path":"knowledge/versions/tech-faker/14.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"15","status":"eol","released_at":"2022-09-26","snapshot_path":"knowledge/versions/tech-faker/15.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"16","status":"eol","released_at":"2023-01-09","snapshot_path":"knowledge/versions/tech-faker/16.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"17","status":"eol","released_at":"2023-02-13","snapshot_path":"knowledge/versions/tech-faker/17.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"18","status":"eol","released_at":"2023-03-20","snapshot_path":"knowledge/versions/tech-faker/18.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"19","status":"eol","released_at":"2023-07-11","snapshot_path":"knowledge/versions/tech-faker/19.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"20","status":"eol","released_at":"2023-11-10","snapshot_path":"knowledge/versions/tech-faker/20.md","migration_url":"https://pypi.org/pypi/faker/json"},{"major":"21","status":"unknown","released_at":"2023-12-13"},{"major":"22","status":"unknown","released_at":"2023-12-29"},{"major":"23","status":"unknown","released_at":"2024-02-06"},{"major":"24","status":"unknown","released_at":"2024-03-04"},{"major":"25","status":"unknown","released_at":"2024-04-29"},{"major":"26","status":"unknown","released_at":"2024-06-26"},{"major":"27","status":"unknown","released_at":"2024-08-12"},{"major":"28","status":"unknown","released_at":"2024-08-23"},{"major":"29","status":"unknown","released_at":"2024-09-19"},{"major":"30","status":"unknown","released_at":"2024-09-25"},{"major":"31","status":"unknown","released_at":"2024-11-12"},{"major":"32","status":"unknown","released_at":"2024-11-12"},{"major":"33","status":"unknown","released_at":"2024-11-14"},{"major":"34","status":"unknown","released_at":"2025-01-22"},{"major":"35","status":"unknown","released_at":"2025-01-23"},{"major":"36","status":"unknown","released_at":"2025-02-10"},{"major":"37","status":"unknown","released_at":"2025-03-07"},{"major":"38","status":"unknown","released_at":"2025-11-12"},{"major":"39","status":"unknown","released_at":"2025-12-17"},{"major":"40","status":"current","released_at":"2025-12-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Faker is a Python package that generates fake data for you."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:faker-js-faker
    relation: alternative_to
    conditions: "Both generate fake placeholder data for tests and fixtures; Faker is a Python package while faker-js is the JavaScript implementation."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
  - target_id: tech:pytest
    relation: works_with
    conditions: "Faker generates synthetic data used in Python tests, fixtures, and seed scripts."
    status: conditional
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official joke2k/faker LICENSE.txt file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/joke2k/faker/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official joke2k/faker release v40.69.0 confirms version 40.69.0 of faker is published.", source_url: "https://github.com/joke2k/faker/releases/tag/v40.69.0", source_tier: "tier1_official_primary", version_scope: "40.69.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official joke2k/faker README presents Faker as a Python package that generates fake data for users."
    source_url: "https://raw.githubusercontent.com/joke2k/faker/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Faker documentation presents Faker as a Python package that generates fake data."
    source_url: "https://faker.readthedocs.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official joke2k/faker releases page publishes the 40.x release history for faker."
    source_url: "https://github.com/joke2k/faker/releases"
    source_tier: "tier1_official_primary"
    version_scope: "40.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/joke2k/faker). README for joke2k/faker describes “Faker is a Python package that generates fake data for you.”; install tokens seen: pip.'
    source_url: https://github.com/joke2k/faker
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official joke2k/faker tags page lists the v40.69.0 tag for faker."
    source_url: "https://github.com/joke2k/faker/tags"
    source_tier: "tier1_official_primary"
    version_scope: "40.69.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official faker-js/faker repository presents Faker as a JavaScript library for generating fake, realistic placeholder data."
    source_url: "https://github.com/faker-js/faker"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: joke2k
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - fake_data_generation
    - test_data_fixtures
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Faker

## Overview
Faker is a Python package that generates fake data for you.

## When to use
- You are working on a pypi project and need: Faker is a Python package that generates fake data for you.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install faker
```

## Configuration and usage
See the upstream documentation at http://faker.rtfd.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 40.69.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists faker version 40.69.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/faker/json | 2026-12-12 |
| `ev-002` | Demand evidence: 79,108,096 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/faker | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
