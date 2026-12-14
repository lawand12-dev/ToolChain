---
schema_version: "2.0.0"
id: "tech:aiofiles"
record_revision: 2
kind: "library"
name: "aiofiles"
aliases: []
summary: aiofiles is a library written in Python for handling local disk files in asyncio applications without blocking the executing thread.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "aiofiles", github_repo: "Tinche/aiofiles"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Tinche/aiofiles"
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
  note: "Listed on the PyPI registry at version 25.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "25.1.0", lts: null, tracked_majors: [{"major": "25", "status": "current", "released_at": "2025-10-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: File support for asyncio."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists aiofiles version 25.1.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/aiofiles/json", "source_tier": "tier2_registry_advisory", "version_scope": "25.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 141,895,216 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/aiofiles", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (25) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/aiofiles/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms aiofiles module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/aiofiles/json","source_tier":"tier2_registry_advisory","version_scope":"25.1.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:aiofiles: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Tinche/aiofiles).'
    source_url: https://github.com/Tinche/aiofiles
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:aiofiles: README: ''**aiofiles** is an Apache2 licensed library, written in Python, for handling local disk files in asyncio applications.'' (source:…'
    source_url: https://raw.githubusercontent.com/Tinche/aiofiles/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Tinche/aiofiles). README: ''aiofiles is an Apache2 licensed library, written in Python, for handling local disk files in asyncio applications.'' and ''which shouldn''t block…'
    source_url: https://github.com/Tinche/aiofiles
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "aiofiles"
  install_command: "pip install aiofiles"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Tinche
  type: unknown
  url: https://github.com/Tinche
---

# aiofiles

## Overview
File support for asyncio.

## When to use
- You are working on a pypi project and need: File support for asyncio.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install aiofiles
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
- Latest stable recorded at creation: 25.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists aiofiles version 25.1.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/aiofiles/json | 2026-12-12 |
| `ev-002` | Demand evidence: 141,895,216 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/aiofiles | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
