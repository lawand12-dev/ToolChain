---
schema_version: "2.0.0"
id: "tech:uvicorn"
record_revision: 3
kind: "library"
name: "Uvicorn"
aliases: []
summary: "Lightning-fast ASGI server implementation used to serve FastAPI/Starlette applications."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "uvicorn", github_repo: "Kludex/uvicorn"}
links:
  official_site: "https://uvicorn.dev/"
  documentation: null
  repository: "https://github.com/Kludex/uvicorn"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.56.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.56.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-06-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Lightning-fast ASGI server implementation used to serve FastAPI/Starlette applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:hypercorn", relation: "alternative_to", status: "conditional", conditions: "Uvicorn is a lightning-fast ASGI server implementation, while Hypercorn is an ASGI server based on Hyper libraries and inspired by Gunicorn.", evidence_ids: ["ev-001"]}
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:h11
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:httptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:watchfiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists uvicorn version 0.56.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/uvicorn/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.56.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~698M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms uvicorn module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/uvicorn/json","source_tier":"tier2_registry_advisory","version_scope":"0.56.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:uvicorn: versions.tracked_majors (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:uvicorn: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Kludex/uvicorn).'
    source_url: https://github.com/Kludex/uvicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:uvicorn: PyPI requires_dist of uvicorn@0.56.0: click>=7.0 (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:h11 for tech:uvicorn: PyPI requires_dist of uvicorn@0.56.0: h11>=0.8 (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:httptools for tech:uvicorn: PyPI requires_dist of uvicorn@0.56.0: httptools>=0.8.0; extra == "standard" (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:uvicorn: PyPI requires_dist of uvicorn@0.56.0: python-dotenv>=0.13; extra == "standard" (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:uvicorn: PyPI requires_dist of uvicorn@0.56.0: pyyaml>=5.1; extra == "standard" (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:uvloop for tech:uvicorn: PyPI requires_dist of uvicorn: uvloop>=0.15.1 (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:watchfiles for tech:uvicorn: PyPI requires_dist of uvicorn@0.56.0: watchfiles>=0.20; extra == "standard" (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:uvicorn: PyPI requires_dist of uvicorn@0.56.0: websockets>=13.0; extra == "standard" (source: https://pypi.org/pypi/uvicorn/json).'
    source_url: https://pypi.org/pypi/uvicorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "uvicorn"
  install_command: "pip install uvicorn"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kludex
  type: unknown
  url: https://github.com/Kludex
---

# Uvicorn

## Overview
Lightning-fast ASGI server implementation used to serve FastAPI/Starlette applications.

## When to use
- You are working on a pypi project and need: Lightning-fast ASGI server implementation used to serve FastAPI/Starlette applications.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install uvicorn
```

## Configuration and usage
See the upstream documentation at https://uvicorn.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.56.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists uvicorn version 0.56.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/uvicorn/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~698M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
