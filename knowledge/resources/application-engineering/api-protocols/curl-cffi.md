---
schema_version: "2.0.0"
id: "tech:curl-cffi"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists curl-cffi version 0.17.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/curl-cffi/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.17.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 36,269,224 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/curl-cffi", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms curl-cffi module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/curl-cffi/json","source_tier":"tier2_registry_advisory","version_scope":"0.17.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:curl-cffi: versions.tracked_majors (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:curl-cffi: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/lexiforest/curl_cffi).'
    source_url: https://github.com/lexiforest/curl_cffi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:readability-lxml for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: readability-lxml>=0.8.1; extra == "extra" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:markdownify for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: markdownify>=1.1.0; extra == "extra" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:jsonpath-ng for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: jsonpath-ng<2,>=1.7; extra == "extra" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: rich; extra == "cli" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: coverage<7.0,>=6.4.1; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: cryptography<51.0,>=46.0.4; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: httpx<1.0,>=0.23.1; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: pytest<9.0,>=8.1.1; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: pytest-asyncio<1.0,>=0.23.6; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: ruff<1.0,>=0.3.5; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:trio for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: trio<1.0,>=0.25.0; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: uvicorn<1.0,>=0.29.0; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: websockets>=14.0; extra == "dev" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: wheel; extra == "build" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:python-multipart for tech:curl-cffi: PyPI requires_dist of curl-cffi@0.17.1: python-multipart<1.0,>=0.0.9; extra == "test" (source: https://pypi.org/pypi/curl-cffi/json).'
    source_url: https://pypi.org/pypi/curl-cffi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
