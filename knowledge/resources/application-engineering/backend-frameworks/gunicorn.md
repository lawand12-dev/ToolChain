---
schema_version: "2.0.0"
id: "tech:gunicorn"
record_revision: 4
kind: "runtime_toolchain"
name: "Gunicorn"
aliases: []
summary: "Python WSGI HTTP server for Unix supporting pre-fork workers and production deployments."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "gunicorn", github_repo: "benoitc/gunicorn"}
links:
  official_site: "https://gunicorn.org"
  documentation: https://gunicorn.org/quickstart/
  repository: "https://github.com/benoitc/gunicorn"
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
  note: "Listed on the PyPI registry at version 27.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"27.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-01-03"},{"major":"17","status":"eol","released_at":"2013-07-03","snapshot_path":"knowledge/versions/tech-gunicorn/17.md","migration_url":"https://pypi.org/pypi/gunicorn/json"},{"major":"18","status":"eol","released_at":"2013-08-27","snapshot_path":"knowledge/versions/tech-gunicorn/18.md","migration_url":"https://pypi.org/pypi/gunicorn/json"},{"major":"19","status":"eol","released_at":"2014-06-12","snapshot_path":"knowledge/versions/tech-gunicorn/19.md","migration_url":"https://pypi.org/pypi/gunicorn/json"},{"major":"20","status":"eol","released_at":"2019-11-09","snapshot_path":"knowledge/versions/tech-gunicorn/20.md","migration_url":"https://pypi.org/pypi/gunicorn/json"},{"major":"21","status":"eol","released_at":"2023-07-17","snapshot_path":"knowledge/versions/tech-gunicorn/21.md","migration_url":"https://pypi.org/pypi/gunicorn/json"},{"major":"22","status":"unknown","released_at":"2024-04-16"},{"major":"23","status":"unknown","released_at":"2024-08-10"},{"major":"24","status":"unknown","released_at":"2026-01-23"},{"major":"25","status":"unknown","released_at":"2026-02-01"},{"major":"26","status":"unknown","released_at":"2026-05-05"},{"major":"27","status":"current","released_at":"2026-11-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python WSGI HTTP server for Unix supporting pre-fork workers and production deployments."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:uvicorn", relation: "alternative_to", status: "conditional", conditions: "Gunicorn is a pre-fork WSGI HTTP server for Unix Python applications, while Uvicorn is an ASGI server implementation used to serve FastAPI and Starlette applications.", evidence_ids: ["ev-001"]}
  - target_id: tech:gevent
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tornado
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:h2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official benoitc/gunicorn LICENSE at tag 27.0.1 contains the MIT license permission text for Gunicorn.", source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "27.0.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official benoitc/gunicorn release 27.0.1 confirms Gunicorn version 27.0.1.", source_url: "https://github.com/benoitc/gunicorn/releases/tag/27.0.1", source_tier: "tier1_official_primary", version_scope: "27.0.1", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official benoitc/gunicorn releases page publishes the Gunicorn release history used for tracked majors, including the 27.x line."
    source_url: "https://github.com/benoitc/gunicorn/releases"
    source_tier: "tier1_official_primary"
    version_scope: "27.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official benoitc/gunicorn repository contains the Gunicorn source code."
    source_url: "https://github.com/benoitc/gunicorn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares gevent>=24.10.1 under extra \"gevent\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares packaging under extra \"gevent\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares tornado>=6.5.7 under extra \"tornado\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares h2>=4.4.1 under extra \"http2\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares coverage under extra \"testing\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares pytest>=9.0.3 under extra \"testing\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares pytest-cov under extra \"testing\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares pytest-asyncio under extra \"testing\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares uvloop>=0.19.0; platform_python_implementation != 'PyPy' under extra \"testing\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official benoitc/gunicorn pyproject.toml at tag 27.0.1 declares httpx[http2]>=0.23.0 under extra \"testing\"."
    source_url: "https://github.com/benoitc/gunicorn/blob/27.0.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "27.0.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official Gunicorn quickstart documentation describes installing and running Gunicorn."
    source_url: "https://gunicorn.org/quickstart/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-016
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/benoitc/gunicorn). README for benoitc/gunicorn describes “Python WSGI HTTP server for Unix supporting pre-fork workers and production deployments.”; install tokens…'
    source_url: https://github.com/benoitc/gunicorn
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-017"
    claim: "Official benoitc/gunicorn releases page lists Gunicorn releases with their publication dates."
    source_url: "https://github.com/benoitc/gunicorn/releases"
    source_tier: "tier1_official_primary"
    version_scope: "27.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: benoitc
  type: unknown
  url: https://github.com/benoitc
spec:
  role: runtime
  target_languages:
    - Python
  install_methods:
    - pip
  lockfile_formats: []
  supported_specs:
    - WSGI HTTP server
    - pre-fork worker model
  native_targets:
    - unix
---

# Gunicorn

## Overview
Python WSGI HTTP server for Unix supporting pre-fork workers and production deployments.

## When to use
- You are working on a pypi project and need: Python WSGI HTTP server for Unix supporting pre-fork workers and production deployments.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install gunicorn
```

## Configuration and usage
See the upstream documentation at https://gunicorn.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 27.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists gunicorn version 27.0.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/gunicorn/json | 2026-12-12 |
| `ev-002` | Demand evidence: 128,441,970 PyPI downloads last month (pypistats.org). | pypistats.org/packages/gunicorn | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
