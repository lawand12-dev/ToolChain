---
schema_version: "2.0.0"
id: "tech:py-key-value-aio"
record_revision: 2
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
  documentation: null
  repository: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists py-key-value-aio version 0.5.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/py-key-value-aio/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.5.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 119,734,235 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/py-key-value-aio", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms py-key-value-aio module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/py-key-value-aio/json","source_tier":"tier2_registry_advisory","version_scope":"0.5.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:py-key-value-aio: versions.tracked_majors (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:beartype for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: beartype>=0.20.0 (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:azure-core for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: azure-core>=1.29.0; extra == "azure-tables" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:mkdocs-material for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: mkdocs-material>=9.5.0; extra == "docs" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:duckdb for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: duckdb>=1.1.1; extra == "duckdb" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: pytz>=2025.2; extra == "duckdb" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: aiohttp>=3.12; extra == "elasticsearch" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:aiofile for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio: aiofile!=3.9.0,<3.10,>=3.8.8 (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: anyio>=4.4.0; extra == "filetree" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: google-auth>=2.24.0; extra == "firestore" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:keyring for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: keyring>=25.6.0; extra == "keyring" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:cachetools for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: cachetools>=5.0.0; extra == "memory" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pymongo for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: pymongo>=4.9.0; extra == "mongodb" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:asyncpg for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: asyncpg>=0.30.0; extra == "postgresql" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: pydantic>=2.11.9; extra == "pydantic" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:py-key-value-aio: PyPI requires_dist of py-key-value-aio@0.5.0: cryptography>=45.0.0; extra == "wrappers-encryption" (source: https://pypi.org/pypi/py-key-value-aio/json).'
    source_url: https://pypi.org/pypi/py-key-value-aio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: registry draft applied to tech:py-key-value-aio: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/strawgate/py-key-value).'
    source_url: https://github.com/strawgate/py-key-value
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
