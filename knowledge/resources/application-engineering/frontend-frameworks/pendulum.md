---
schema_version: "2.0.0"
id: "tech:pendulum"
record_revision: 3
kind: "library"
name: "Pendulum"
aliases: []
summary: "Pythonic datetime library replacing pytz with simpler timezone handling and parsing."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "pendulum", github_repo: "sdispater/pendulum"}
links:
  official_site: "https://pendulum.eustace.io/docs"
  documentation: https://pendulum.eustace.io
  repository: "https://github.com/sdispater/pendulum"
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
  note: "Listed on the PyPI registry at version 3.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-07-04"},{"major":"1","status":"eol","released_at":"2017-01-17","snapshot_path":"knowledge/versions/tech-pendulum/1.md","migration_url":"https://pypi.org/pypi/pendulum/json"},{"major":"2","status":"eol","released_at":"2018-05-08","snapshot_path":"knowledge/versions/tech-pendulum/2.md","migration_url":"https://pypi.org/pypi/pendulum/json"},{"major":"3","status":"current","released_at":"2023-12-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pythonic datetime library replacing pytz with simpler timezone handling and parsing."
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
    conditions: "Pendulum supports Python 3.10 and newer, per its README."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:pytz"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pendulum and pytz both support timezone-aware datetimes in Python; Pendulum provides its own datetime API while pytz supplies tzinfo timezone definitions."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sdispater/pendulum release 3.3.0 confirms latest stable version 3.3.0.", source_url: "https://github.com/sdispater/pendulum/releases/tag/3.3.0", source_tier: "tier1_official_primary", version_scope: "3.3.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sdispater/pendulum LICENSE states MIT terms (permission granted free of charge).", source_url: "https://raw.githubusercontent.com/sdispater/pendulum/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official README.rst describes Pendulum as Python datetimes made easy, supporting Python 3.10 and newer.", source_url: "https://raw.githubusercontent.com/sdispater/pendulum/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sdispater/pendulum repository contains the pendulum source code."
    source_url: "https://github.com/sdispater/pendulum"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sdispater/pendulum releases page publishes the 3.x release history."
    source_url: "https://github.com/sdispater/pendulum/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml at HEAD lists pendulum version 3.3.0 and dependency python-dateutil>=2.6."
    source_url: "https://raw.githubusercontent.com/sdispater/pendulum/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for pendulum is published at https://pendulum.eustace.io/docs."
    source_url: "https://pendulum.eustace.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pendulum"
  install_command: "pip install pendulum"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-pendulum
  type: company
  url: https://github.com/python-pendulum
---

# Pendulum

## Overview
Pythonic datetime library replacing pytz with simpler timezone handling and parsing.

## When to use
- You are working on a pypi project and need: Pythonic datetime library replacing pytz with simpler timezone handling and parsing.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pendulum
```

## Configuration and usage
See the upstream documentation at https://pendulum.eustace.io/docs; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pendulum version 3.3.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pendulum/json | 2026-12-12 |
| `ev-002` | Demand evidence: 58,729,071 PyPI downloads last month (pypistats.org). | pypistats.org/packages/pendulum | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
