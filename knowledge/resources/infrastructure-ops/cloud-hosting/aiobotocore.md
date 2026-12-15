---
schema_version: "2.0.0"
id: "tech:aiobotocore"
record_revision: 3
kind: "library"
name: "aiobotocore"
aliases: []
summary: "Async client for aws services using botocore and aiohttp."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {pypi_package: "aiobotocore", github_repo: "aio-libs/aiobotocore"}
links:
  official_site: "https://aiobotocore.aio-libs.org"
  documentation: "https://github.com/aio-libs/aiobotocore/blob/HEAD/README.rst"
  repository: "https://github.com/aio-libs/aiobotocore"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.10.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2025-12-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Async client for aws services using botocore and aiohttp."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jmespath
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official aio-libs/aiobotocore LICENSE file states Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/aio-libs/aiobotocore/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official aio-libs/aiobotocore repository is the project repository presenting the aiobotocore source.", source_url: "https://github.com/aio-libs/aiobotocore", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official aio-libs/aiobotocore releases page publishes the 3.x release history used for tracked majors.", source_url: "https://github.com/aio-libs/aiobotocore/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official aio-libs/aiobotocore release 3.10.0 publishes version 3.10.0 of the project.", source_url: "https://github.com/aio-libs/aiobotocore/releases/tag/3.10.0", source_tier: "tier1_official_primary", version_scope: "3.10.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official aio-libs/aiobotocore repository presents the aiobotocore project maintained in that repository."
    source_url: "https://github.com/aio-libs/aiobotocore"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official aio-libs/aiobotocore pyproject.toml manifest at HEAD lists aiohttp in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/aio-libs/aiobotocore/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official aio-libs/aiobotocore pyproject.toml manifest at HEAD lists jmespath in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/aio-libs/aiobotocore/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official aio-libs/aiobotocore pyproject.toml manifest at HEAD lists python-dateutil in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/aio-libs/aiobotocore/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official aio-libs/aiobotocore pyproject.toml manifest at HEAD lists anyio in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/aio-libs/aiobotocore/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official aio-libs/aiobotocore pyproject.toml manifest at HEAD lists httpx in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/aio-libs/aiobotocore/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "aiobotocore"
  install_command: "pip install aiobotocore"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: aio-libs
  type: company
  url: https://github.com/aio-libs
---

# aiobotocore

## Overview
Async client for aws services using botocore and aiohttp.

## When to use
- You are working on a pypi project and need: Async client for aws services using botocore and aiohttp.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install aiobotocore
```

## Configuration and usage
See the upstream documentation at https://aiobotocore.aio-libs.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists aiobotocore version 3.10.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/aiobotocore/json | 2026-12-12 |
| `ev-002` | Demand evidence: 515,612,857 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/aiobotocore | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
