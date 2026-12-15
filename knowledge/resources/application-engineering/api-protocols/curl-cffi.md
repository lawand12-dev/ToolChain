---
schema_version: "2.0.0"
id: "tech:curl-cffi"
record_revision: 3
kind: "library"
name: "curl-cffi"
aliases: []
summary: "Libcurl ffi bindings for Python, with impersonation support."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "curl-cffi", github_repo: "lexiforest/curl_cffi"}
links:
  official_site: null
  documentation: https://curl-cffi.readthedocs.io/
  repository: "https://github.com/lexiforest/curl_cffi"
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
  note: "Listed on the PyPI registry at version 0.17.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.17.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-08-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Libcurl ffi bindings for Python, with impersonation support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:readability-lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:markdownify
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:jsonpath-ng
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lexiforest/curl_cffi LICENSE at tag v0.17.1 states curl-cffi is distributed under MIT terms.", source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.17.1", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 36,269,224 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/curl-cffi", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official lexiforest/curl_cffi release v0.17.1 confirms latest stable version 0.17.1.", source_url: "https://github.com/lexiforest/curl_cffi/releases/tag/v0.17.1", source_tier: "tier1_official_primary", version_scope: "0.17.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lexiforest/curl_cffi releases page publishes the curl-cffi release history used for tracked majors, including the 0.x line."
    source_url: "https://github.com/lexiforest/curl_cffi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lexiforest/curl_cffi repository contains the curl-cffi source code."
    source_url: "https://github.com/lexiforest/curl_cffi"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares readability-lxml>=0.8.1 under extra \"extra\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares markdownify>=1.1.0 under extra \"extra\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares jsonpath-ng>=1.7,<2 under extra \"extra\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares rich under extra \"cli\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares coverage>=6.4.1,<7.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares cryptography>=46.0.4,<51.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares httpx>=0.23.1,<1.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares pytest>=8.1.1,<9.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares pytest-asyncio>=0.23.6,<1.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares ruff>=0.3.5,<1.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares trio>=0.25.0,<1.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares uvicorn>=0.29.0,<1.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares websockets>=14.0 under extra \"dev\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares wheel under extra \"build\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official lexiforest/curl_cffi pyproject.toml at tag v0.17.1 declares python-multipart>=0.0.9,<1.0 under extra \"test\"."
    source_url: "https://github.com/lexiforest/curl_cffi/blob/v0.17.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "curl-cffi"
  install_command: "pip install curl-cffi"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: lexiforest
  type: unknown
  url: https://github.com/lexiforest
---

# curl-cffi

## Overview
Libcurl ffi bindings for Python, with impersonation support.

## When to use
- You are working on a pypi project and need: Libcurl ffi bindings for Python, with impersonation support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install curl-cffi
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
- Latest stable recorded at creation: 0.17.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists curl-cffi version 0.17.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/curl-cffi/json | 2026-12-12 |
| `ev-002` | Demand evidence: 36,269,224 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/curl-cffi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
