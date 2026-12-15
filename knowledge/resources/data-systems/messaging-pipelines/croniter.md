---
schema_version: "2.0.0"
id: "tech:croniter"
record_revision: 3
kind: "library"
name: "croniter"
aliases: []
summary: "croniter provides iteration for datetime object with cron like format."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {pypi_package: "croniter", github_repo: "pallets-eco/croniter"}
links:
  official_site: null
  documentation: "https://github.com/pallets-eco/croniter/blob/HEAD/README.rst"
  repository: "https://github.com/pallets-eco/croniter"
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
  note: "Listed on the PyPI registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-01-24"},{"major":"1","status":"eol","released_at":"2021-01-06","snapshot_path":"knowledge/versions/tech-croniter/1.md","migration_url":"https://pypi.org/pypi/croniter/json"},{"major":"2","status":"unknown","released_at":"2023-10-10"},{"major":"3","status":"unknown","released_at":"2024-07-23"},{"major":"4","status":"unknown","released_at":"2024-10-28"},{"major":"5","status":"unknown","released_at":"2024-10-29"},{"major":"6","status":"unknown","released_at":"2024-12-17"},{"major":"7","status":"current","released_at":"2026-11-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: croniter provides iteration for datetime object with cron like format."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "croniter is imported from Python code to iterate cron schedules."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pytz"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "croniter handles timezone-aware cron expressions for pytz time zones."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the croniter repository states MIT terms.", source_url: "https://github.com/pallets-eco/croniter/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official croniter repository README describes croniter and its usage.", source_url: "https://github.com/pallets-eco/croniter/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the croniter repository declares the croniter package.", source_url: "https://github.com/pallets-eco/croniter/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pallets-eco/croniter releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/pallets-eco/croniter/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pallets-eco/croniter releases page lists published croniter releases."
    source_url: "https://github.com/pallets-eco/croniter/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the croniter repository declares the croniter package and its dependencies."
    source_url: "https://github.com/pallets-eco/croniter/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pallets-eco/croniter release 7.0.0 confirms croniter version 7.0.0 published."
    source_url: "https://github.com/pallets-eco/croniter/releases/tag/7.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "croniter"
  install_command: "pip install croniter"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets-eco
  type: company
  url: https://github.com/pallets-eco
---

# croniter

## Overview
croniter provides iteration for datetime object with cron like format.

## When to use
- You are working on a pypi project and need: croniter provides iteration for datetime object with cron like format.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install croniter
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists croniter version 7.0.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/croniter/json | 2026-12-12 |
| `ev-002` | Demand evidence: 98,232,660 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/croniter | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
