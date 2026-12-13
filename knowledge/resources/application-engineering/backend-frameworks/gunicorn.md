---
schema_version: "2.0.0"
id: "tech:gunicorn"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "27.0.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2010-01-03"}, {major: "17", status: "unknown", released_at: "2013-07-03"}, {major: "18", status: "unknown", released_at: "2013-08-27"}, {major: "19", status: "unknown", released_at: "2014-06-12"}, {major: "20", status: "unknown", released_at: "2019-11-09"}, {major: "21", status: "unknown", released_at: "2023-07-17"}, {major: "22", status: "unknown", released_at: "2024-04-16"}, {major: "23", status: "unknown", released_at: "2024-08-10"}, {major: "24", status: "unknown", released_at: "2026-01-23"}, {major: "25", status: "unknown", released_at: "2026-02-01"}, {major: "26", status: "unknown", released_at: "2026-05-05"}, {major: "27", status: "current", released_at: "2026-11-10"}]}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists gunicorn version 27.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/gunicorn/json", "source_tier": "tier2_registry_advisory", "version_scope": "27.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 128,441,970 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/gunicorn", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:gunicorn: versions.tracked_majors (source: https://pypi.org/pypi/gunicorn/json).'
    source_url: https://pypi.org/pypi/gunicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:gunicorn: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/benoitc/gunicorn).'
    source_url: https://github.com/benoitc/gunicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: benoitc
  type: unknown
  url: https://github.com/benoitc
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
