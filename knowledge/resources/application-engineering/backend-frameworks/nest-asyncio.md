---
schema_version: "2.0.0"
id: "tech:nest-asyncio"
record_revision: 2
kind: "library"
name: "nest-asyncio"
aliases: []
summary: "Patch asyncio to allow nested event loops."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "nest-asyncio", github_repo: "erdewit/nest_asyncio"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/erdewit/nest_asyncio"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.6.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-09-07"},{"major":"1","status":"current","released_at":"2019-02-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Patch asyncio to allow nested event loops."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: requires
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists nest-asyncio version 1.6.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/nest-asyncio/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 89,342,226 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/nest-asyncio", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms nest-asyncio module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/nest-asyncio/json","source_tier":"tier2_registry_advisory","version_scope":"1.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:nest-asyncio: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/nest-asyncio/json).'
    source_url: https://pypi.org/pypi/nest-asyncio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/erdewit/nest_asyncio). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/erdewit/nest_asyncio
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:python for tech:nest-asyncio: README: ''This module patches asyncio to allow nested use of ``asyncio.run``'' + ''pip3 install nest_asyncio'' + ''Python 3.5 or higher is required.'' (source:…'
    source_url: https://raw.githubusercontent.com/erdewit/nest_asyncio/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "nest-asyncio"
  install_command: "pip install nest-asyncio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ewald R. de Wit
  type: unknown
---

# nest-asyncio

## Overview
Patch asyncio to allow nested event loops.

## When to use
- You are working on a pypi project and need: Patch asyncio to allow nested event loops.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install nest-asyncio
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
- Latest stable recorded at creation: 1.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists nest-asyncio version 1.6.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/nest-asyncio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 89,342,226 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/nest-asyncio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
