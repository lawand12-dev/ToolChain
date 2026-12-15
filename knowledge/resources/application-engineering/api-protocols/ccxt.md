---
schema_version: "2.0.0"
id: "tech:ccxt"
record_revision: 3
kind: "library"
name: "ccxt"
aliases: []
summary: "A cryptocurrency trading API with more than 100 exchanges in JavaScript / TypeScript / Python / C# / PHP / Go."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "ccxt", github_repo: "ccxt/ccxt"}
links:
  official_site: "https://ccxt.com"
  documentation: https://github.com/ccxt/ccxt/wiki
  repository: "https://github.com/ccxt/ccxt"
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
  note: "Listed on the PyPI registry at version 4.5.97 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.5.97", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2017-07-12"}, {major: "2", status: "unknown", released_at: "2022-10-12"}, {major: "3", status: "unknown", released_at: "2023-03-13"}, {major: "4", status: "current", released_at: "2023-07-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A cryptocurrency trading API with more than 100 exchanges in JavaScript / TypeScript / Python / C# / PHP / Go."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ccxt/ccxt LICENSE.txt at tag v4.5.97 states ccxt is distributed under MIT terms.", source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "4.5.97", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,577,024 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/ccxt", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official ccxt/ccxt release v4.5.97 confirms latest stable version 4.5.97.", source_url: "https://github.com/ccxt/ccxt/releases/tag/v4.5.97", source_tier: "tier1_official_primary", version_scope: "4.5.97", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official CCXT wiki documentation describes the CCXT library and exchange integration."
    source_url: "https://github.com/ccxt/ccxt/wiki"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ccxt/ccxt repository contains the ccxt source code."
    source_url: "https://github.com/ccxt/ccxt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares requests>=2.32,<3 as a core dependency."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares cryptography>=50,<51 as a core dependency."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares aiohttp>=3.14.3,<3.15 as a core dependency."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares uvloop==0.22.1; platform_system != \"Windows\" and implementation_name == \"cpython\" as a core dependency."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares orjson>=3.11.9,<4; implementation_name == \"cpython\" and python_version < \"3.15\" and platform_machine in \"x86_64 AMD64 aarch64 arm64 armv7l i686 ppc64le s390x\" as a core dependency."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares attrs==26.1.0 as a core dependency."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares urllib3==2.8.0 as a core dependency."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares ruff==0.0.292 under extra \"qa\"."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares tox==4.56.1 under extra \"qa\"."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official ccxt/ccxt pyproject.toml at tag v4.5.97 declares mypy==1.6.1 under extra \"type\"."
    source_url: "https://github.com/ccxt/ccxt/blob/v4.5.97/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.97"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ccxt"
  install_command: "pip install ccxt"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: ccxt
  type: company
  url: https://github.com/ccxt
---

# ccxt

## Overview
A cryptocurrency trading API with more than 100 exchanges in JavaScript / TypeScript / Python / C# / PHP / Go.

## When to use
- You are working on a pypi project and need: A cryptocurrency trading API with more than 100 exchanges in JavaScript / TypeScript / Python / C# / PHP / Go.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ccxt
```

## Configuration and usage
See the upstream documentation at https://ccxt.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.5.97 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ccxt version 4.5.97 under license MIT (accessed 2026-12-12). | pypi.org/pypi/ccxt/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,577,024 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/ccxt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
