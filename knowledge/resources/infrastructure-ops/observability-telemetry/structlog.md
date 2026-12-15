---
schema_version: "2.0.0"
id: "tech:structlog"
record_revision: 3
kind: "library"
name: "structlog"
aliases: []
summary: "Structured logging for Python with processors, contextvars and lazy proxies."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: [open-source]
external_ids: {pypi_package: "structlog", github_repo: "hynek/structlog"}
links:
  official_site: "https://www.structlog.org/"
  documentation: "https://www.structlog.org/en/stable/"
  repository: "https://github.com/hynek/structlog"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT OR Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT OR Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 26.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-09-12"},{"major":"15","status":"eol","released_at":"2015-01-23","snapshot_path":"knowledge/versions/tech-structlog/15.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"16","status":"eol","released_at":"2016-01-28","snapshot_path":"knowledge/versions/tech-structlog/16.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"17","status":"eol","released_at":"2017-04-24","snapshot_path":"knowledge/versions/tech-structlog/17.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"18","status":"eol","released_at":"2018-01-27","snapshot_path":"knowledge/versions/tech-structlog/18.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"19","status":"eol","released_at":"2019-02-02","snapshot_path":"knowledge/versions/tech-structlog/19.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"20","status":"eol","released_at":"2020-01-28","snapshot_path":"knowledge/versions/tech-structlog/20.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"21","status":"eol","released_at":"2021-02-18","snapshot_path":"knowledge/versions/tech-structlog/21.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"22","status":"eol","released_at":"2022-07-20","snapshot_path":"knowledge/versions/tech-structlog/22.md","migration_url":"https://pypi.org/pypi/structlog/json"},{"major":"23","status":"unknown","released_at":"2023-04-06"},{"major":"24","status":"unknown","released_at":"2024-01-08"},{"major":"25","status":"unknown","released_at":"2025-01-16"},{"major":"26","status":"current","released_at":"2026-06-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Structured logging for Python with processors, contextvars and lazy proxies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT OR Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:loguru"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "structlog and loguru are alternative Python logging libraries with different configuration models."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:django"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "structlog processors can be integrated into Django logging configuration."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official hynek/structlog LICENSE-MIT file states MIT license terms for structlog.", source_url: "https://raw.githubusercontent.com/hynek/structlog/HEAD/LICENSE-MIT", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official hynek/structlog README describes structlog and its usage.", source_url: "https://raw.githubusercontent.com/hynek/structlog/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official hynek/structlog pyproject.toml declares the structlog package metadata.", source_url: "https://raw.githubusercontent.com/hynek/structlog/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hynek/structlog releases page publishes the 26.x release history used for tracked majors."
    source_url: "https://github.com/hynek/structlog/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hynek/structlog repository contains the structlog source code."
    source_url: "https://github.com/hynek/structlog"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official hynek/structlog release 26.1.0 publishes structlog version 26.1.0."
    source_url: "https://github.com/hynek/structlog/releases/tag/26.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "26.1.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official structlog README describes structlog as a logging solution for Python."
    source_url: "https://raw.githubusercontent.com/hynek/structlog/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Delgan/loguru repository contains a Python logging library with a simple API."
    source_url: "https://github.com/Delgan/loguru"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Django documentation describes Django as a Python web framework."
    source_url: "https://docs.djangoproject.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "structlog"
  install_command: "pip install structlog"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: hynek
  type: unknown
  url: https://github.com/hynek
---

# structlog

## Overview
Structured logging for Python with processors, contextvars and lazy proxies.

## When to use
- You are working on a pypi project and need: Structured logging for Python with processors, contextvars and lazy proxies.

## When to avoid
- Your license policy cannot accept MIT OR Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install structlog
```

## Configuration and usage
See the upstream documentation at https://www.structlog.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists structlog version 26.1.0 under license MIT OR Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/structlog/json | 2026-12-12 |
| `ev-002` | Demand evidence: 136,412,128 PyPI downloads last month (pypistats.org). | pypistats.org/packages/structlog | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
