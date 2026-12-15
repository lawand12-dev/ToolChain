---
schema_version: "2.0.0"
id: "tech:py-key-value-aio"
record_revision: 3
kind: "library"
name: "py-key-value-aio"
aliases: []
summary: "Async Key-Value Store - A pluggable interface for KV Stores."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {pypi_package: "py-key-value-aio"}
links:
  official_site: null
  documentation: "https://strawgate.com/py-key-value/"
  repository: "https://github.com/strawgate/py-key-value"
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
  note: "Listed on the PyPI registry at version 0.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.5.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2025-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Async Key-Value Store - A pluggable interface for KV Stores."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:beartype
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:azure-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:mkdocs-material
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:duckdb
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:aiofile
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:keyring
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:asyncpg
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official strawgate/py-key-value LICENSE file is the Apache License 2.0 text covering py-key-value-aio.", source_url: "https://raw.githubusercontent.com/strawgate/py-key-value/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.5.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official strawgate/py-key-value README presents py-key-value-aio as an async key-value store library with multiple backends.", source_url: "https://github.com/strawgate/py-key-value/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD declares py-key-value-aio version 0.5.0 with the uv_build backend.", source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.5.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official strawgate/py-key-value release 0.5.0 marks the 0.5.0 release of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/releases/tag/0.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml declares beartype>=0.20.0 as a core dependency of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml declares azure-core>=1.29.0 in the azure-tables extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml declares mkdocs-material>=9.5.0 in the docs extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml declares duckdb>=1.1.1 in the duckdb extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml declares pytz>=2025.2 in the duckdb extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml declares aiohttp>=3.12 in the elasticsearch extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml declares aiofile in the filetree extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml declares anyio>=4.4.0 in the filetree extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml declares google-auth>=2.24.0 in the firestore extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml declares keyring>=25.6.0 in the keyring extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml declares cachetools>=5.0.0 in the memory extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml declares pymongo>=4.9.0 in the mongodb extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml declares asyncpg>=0.30.0 in the postgresql extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml declares pydantic>=2.11.9 in the pydantic extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml declares cryptography>=45.0.0 in the wrappers-encryption extra of py-key-value-aio."
    source_url: "https://github.com/strawgate/py-key-value/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official strawgate/py-key-value repository publishes the py-key-value-aio source under the strawgate account."
    source_url: "https://github.com/strawgate/py-key-value"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "py-key-value-aio"
  install_command: "pip install py-key-value-aio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: strawgate
  type: individual
  url: https://github.com/strawgate
---

# py-key-value-aio

## Overview
Async Key-Value Store - A pluggable interface for KV Stores.

## When to use
- You are working on a pypi project and need: Async Key-Value Store - A pluggable interface for KV Stores.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install py-key-value-aio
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
- Latest stable recorded at creation: 0.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists py-key-value-aio version 0.5.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/py-key-value-aio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 119,734,235 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/py-key-value-aio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
