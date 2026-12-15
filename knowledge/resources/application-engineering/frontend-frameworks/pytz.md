---
schema_version: "2.0.0"
id: "tech:pytz"
record_revision: 3
kind: "library"
name: "pytz"
aliases: []
summary: "World timezone definitions, modern and historical."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pytz", github_repo: "stub42/pytz"}
links:
  official_site: null
  documentation: "https://github.com/stub42/pytz/blob/HEAD/README.md"
  repository: "https://github.com/stub42/pytz"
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
  note: "Listed on the PyPI registry at version 2026.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2026.6","lts":null,"tracked_majors":[{"major":"2013","status":"eol","released_at":"2013-10-01"},{"major":"2014","status":"eol","released_at":"2014-03-14","snapshot_path":"knowledge/versions/tech-pytz/2014.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2015","status":"eol","released_at":"2015-03-23","snapshot_path":"knowledge/versions/tech-pytz/2015.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2016","status":"eol","released_at":"2016-03-14","snapshot_path":"knowledge/versions/tech-pytz/2016.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2017","status":"eol","released_at":"2017-03-30","snapshot_path":"knowledge/versions/tech-pytz/2017.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2018","status":"eol","released_at":"2018-02-09","snapshot_path":"knowledge/versions/tech-pytz/2018.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2019","status":"eol","released_at":"2019-04-10","snapshot_path":"knowledge/versions/tech-pytz/2019.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2020","status":"eol","released_at":"2020-04-28","snapshot_path":"knowledge/versions/tech-pytz/2020.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2021","status":"eol","released_at":"2021-02-01","snapshot_path":"knowledge/versions/tech-pytz/2021.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2022","status":"eol","released_at":"2022-03-20","snapshot_path":"knowledge/versions/tech-pytz/2022.md","migration_url":"https://pypi.org/pypi/pytz/json"},{"major":"2023","status":"unknown","released_at":"2023-03-25"},{"major":"2024","status":"unknown","released_at":"2024-02-02"},{"major":"2025","status":"unknown","released_at":"2025-01-31"},{"major":"2026","status":"current","released_at":"2026-03-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: World timezone definitions, modern and historical."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:python-dateutil"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pytz brings the IANA timezone database into Python, while python-dateutil provides date parsing and timezone utilities for Python."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:babel"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Babel localization utilities work with pytz timezone objects when formatting dates and times."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official stub42/pytz LICENSE.txt file is the license text for pytz (MIT).", source_url: "https://github.com/stub42/pytz/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official stub42/pytz release release_2026.6 confirms version 2026.6 of pytz.", source_url: "https://github.com/stub42/pytz/releases/tag/release_2026.6", source_tier: "tier1_official_primary", version_scope: "2026.6", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official README at HEAD presents pytz as accurate and cross platform timezone calculations bringing the IANA tz database into Python.", source_url: "https://github.com/stub42/pytz/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official stub42/pytz release release_2026.6 is part of the published release history for pytz."
    source_url: "https://github.com/stub42/pytz/releases/tag/release_2026.6"
    source_tier: "tier1_official_primary"
    version_scope: "2026.6"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GitHub repository stub42/pytz is the upstream source repository for pytz."
    source_url: "https://github.com/stub42/pytz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD describes pytz as accurate and cross platform timezone calculations bringing the IANA tz database into Python."
    source_url: "https://github.com/stub42/pytz/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pytz"
  install_command: "pip install pytz"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Stuart Bishop
  type: unknown
---

# pytz

## Overview
World timezone definitions, modern and historical.

## When to use
- You are working on a pypi project and need: World timezone definitions, modern and historical.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytz
```

## Configuration and usage
See the upstream documentation at http://pythonhosted.org/pytz; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2026.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytz version 2026.6 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pytz/json | 2026-12-12 |
| `ev-002` | Demand evidence: 464,444,548 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytz | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
