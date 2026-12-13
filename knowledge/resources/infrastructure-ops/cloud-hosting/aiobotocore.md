---
schema_version: "2.0.0"
id: "tech:aiobotocore"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists aiobotocore version 3.10.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/aiobotocore/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.10.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 515,612,857 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/aiobotocore", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/aiobotocore/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms aiobotocore module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/aiobotocore/json","source_tier":"tier2_registry_advisory","version_scope":"3.10.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:aiobotocore: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/aio-libs/aiobotocore).'
    source_url: https://github.com/aio-libs/aiobotocore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:aiobotocore: PyPI requires_dist of aiobotocore@3.10.0: aiohttp<4.0.0,>=3.14.0 (source: https://pypi.org/pypi/aiobotocore/json).'
    source_url: https://pypi.org/pypi/aiobotocore/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jmespath for tech:aiobotocore: PyPI requires_dist of aiobotocore@3.10.0: jmespath<2.0.0,>=0.7.1 (source: https://pypi.org/pypi/aiobotocore/json).'
    source_url: https://pypi.org/pypi/aiobotocore/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:aiobotocore: PyPI requires_dist of aiobotocore@3.10.0: python-dateutil<3.0.0,>=2.1 (source: https://pypi.org/pypi/aiobotocore/json).'
    source_url: https://pypi.org/pypi/aiobotocore/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:aiobotocore: PyPI requires_dist of aiobotocore@3.10.0: anyio<5,>=4.11.0; extra == "httpx" (source: https://pypi.org/pypi/aiobotocore/json).'
    source_url: https://pypi.org/pypi/aiobotocore/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:aiobotocore: PyPI requires_dist of aiobotocore@3.10.0: httpx<0.29,>=0.25.1; extra == "httpx" (source: https://pypi.org/pypi/aiobotocore/json).'
    source_url: https://pypi.org/pypi/aiobotocore/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
