---
schema_version: "2.0.0"
id: "tech:aiohttp-retry"
record_revision: 3
kind: "library"
name: "aiohttp-retry"
aliases: []
summary: aiohttp-retry is a simple retry client for aiohttp, requiring Python 3.9 or higher.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "aiohttp-retry", github_repo: "inyutin/aiohttp_retry"}
links:
  official_site: null
  documentation: "https://github.com/inyutin/aiohttp_retry/blob/HEAD/README.md"
  repository: "https://github.com/inyutin/aiohttp_retry"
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
  note: "Listed on the PyPI registry at version 2.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.9.1", lts: null, tracked_majors: [{"major": "2", "status": "current", "released_at": "2020-10-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Simple retry client for aiohttp."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "aiohttp-retry is a Python retry client for aiohttp requests."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:tenacity"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "aiohttp-retry adds retry handling around aiohttp clients while tenacity provides general Python retry decorators."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official inyutin/aiohttp_retry LICENSE contains the license text for aiohttp-retry.", source_url: "https://raw.githubusercontent.com/inyutin/aiohttp_retry/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official inyutin/aiohttp_retry release v2.9.1 confirms latest stable aiohttp-retry version 2.9.1.", source_url: "https://github.com/inyutin/aiohttp_retry/releases/tag/v2.9.1", source_tier: "tier1_official_primary", version_scope: "2.9.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official inyutin/aiohttp_retry release v2.9.1 is a 2.x release of aiohttp-retry used for tracked majors.", source_url: "https://github.com/inyutin/aiohttp_retry/releases/tag/v2.9.1", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official inyutin/aiohttp_retry setup.py declares the package name aiohttp_retry.", source_url: "https://raw.githubusercontent.com/inyutin/aiohttp_retry/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official inyutin/aiohttp_retry repository hosts the aiohttp-retry source code."
    source_url: "https://github.com/inyutin/aiohttp_retry"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official inyutin/aiohttp_retry setup.py declares an install_requires dependency on aiohttp for aiohttp-retry."
    source_url: "https://raw.githubusercontent.com/inyutin/aiohttp_retry/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/inyutin/aiohttp_retry). README heading: ''Simple aiohttp retry client'' and ''Python 3.9 or higher.'''
    source_url: https://github.com/inyutin/aiohttp_retry
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "aiohttp-retry"
  install_command: "pip install aiohttp-retry"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Dmitry Inyutin
  type: unknown
---

# aiohttp-retry

## Overview
Simple retry client for aiohttp.

## When to use
- You are working on a pypi project and need: Simple retry client for aiohttp.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install aiohttp-retry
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
- Latest stable recorded at creation: 2.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists aiohttp-retry version 2.9.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/aiohttp-retry/json | 2026-12-12 |
| `ev-002` | Demand evidence: 57,515,248 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/aiohttp-retry | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
