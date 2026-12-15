---
schema_version: "2.0.0"
id: "tech:anyio"
record_revision: 3
kind: "library"
name: "AnyIO"
aliases: []
summary: "High-level concurrency networking framework presenting a unified asyncio/Trio API."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "anyio", github_repo: "agronholm/anyio"}
links:
  official_site: "https://anyio.readthedocs.io/en/latest/"
  documentation: "https://github.com/agronholm/anyio/blob/HEAD/README.rst"
  repository: "https://github.com/agronholm/anyio"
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
  note: "Listed on the PyPI registry at version 4.16.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.16.0", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2023-08-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: High-level concurrency networking framework presenting a unified asyncio/Trio API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "anyio provides an async interface layer for Python applications over asyncio and trio."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:httpx"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "httpx uses anyio to provide its asynchronous transport backend."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official agronholm/anyio LICENSE contains the license text for anyio.", source_url: "https://raw.githubusercontent.com/agronholm/anyio/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official agronholm/anyio release 4.16.0 confirms latest stable anyio version 4.16.0.", source_url: "https://github.com/agronholm/anyio/releases/tag/4.16.0", source_tier: "tier1_official_primary", version_scope: "4.16.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official agronholm/anyio release 4.16.0 is a 4.x release of anyio used for tracked majors.", source_url: "https://github.com/agronholm/anyio/releases/tag/4.16.0", source_tier: "tier1_official_primary", version_scope: "4.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official agronholm/anyio pyproject.toml declares the package name anyio.", source_url: "https://raw.githubusercontent.com/agronholm/anyio/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official agronholm/anyio repository hosts the anyio source code."
    source_url: "https://github.com/agronholm/anyio"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official agronholm/anyio pyproject.toml declares a dependency on trio in the trio extra for anyio."
    source_url: "https://raw.githubusercontent.com/agronholm/anyio/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "anyio"
  install_command: "pip install anyio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: agronholm
  type: unknown
  url: https://github.com/agronholm
---

# AnyIO

## Overview
High-level concurrency networking framework presenting a unified asyncio/Trio API.

## When to use
- You are working on a pypi project and need: High-level concurrency networking framework presenting a unified asyncio/Trio API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install anyio
```

## Configuration and usage
See the upstream documentation at https://anyio.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.16.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists anyio version 4.16.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/anyio/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~1.10B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
