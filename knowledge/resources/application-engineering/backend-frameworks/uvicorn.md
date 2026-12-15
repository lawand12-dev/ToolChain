---
schema_version: "2.0.0"
id: "tech:uvicorn"
record_revision: 4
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
  documentation: "https://github.com/Kludex/uvicorn/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official Kludex/uvicorn LICENSE.md file presents the license terms for Uvicorn.", source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Kludex/uvicorn README describes Uvicorn and its usage.", source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Kludex/uvicorn release 0.56.0 confirms version 0.56.0 of Uvicorn.", source_url: "https://github.com/Kludex/uvicorn/releases/tag/0.56.0", source_tier: "tier1_official_primary", version_scope: "0.56.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Kludex/uvicorn releases page publishes the 0.x release history for Uvicorn."
    source_url: "https://github.com/Kludex/uvicorn/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Kludex/uvicorn repository presents the source code and project information for Uvicorn."
    source_url: "https://github.com/Kludex/uvicorn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists click as a dependency, supporting the requires relationship with tech:click."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists h11 as a dependency, supporting the requires relationship with tech:h11."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists httptools as a dependency, supporting the requires relationship with tech:httptools."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists python-dotenv as a dependency, supporting the requires relationship with tech:python-dotenv."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists pyyaml as a dependency, supporting the requires relationship with tech:pyyaml."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists uvloop as a dependency, supporting the requires relationship with tech:uvloop."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists watchfiles as a dependency, supporting the requires relationship with tech:watchfiles."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official Kludex/uvicorn pyproject.toml manifest lists websockets as a dependency, supporting the requires relationship with tech:websockets."
    source_url: "https://github.com/Kludex/uvicorn/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
