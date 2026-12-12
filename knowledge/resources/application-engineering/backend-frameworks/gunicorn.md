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
versions: {scheme: "semver", latest_stable: "27.0.1", lts: null, tracked_majors: []}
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
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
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
