---
schema_version: "2.0.0"
id: "tech:uvloop"
record_revision: 2
kind: "library"
name: "uvloop"
aliases: []
summary: "Fast implementation of asyncio event loop on top of libuv."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "uvloop", github_repo: "MagicStack/uvloop"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/MagicStack/uvloop"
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
  note: "Listed on the PyPI registry at version 0.24.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.24.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-04-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast implementation of asyncio event loop on top of libuv."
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
  - target_id: tech:python
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists uvloop version 0.24.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/uvloop/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.24.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 302,712,791 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/uvloop", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms uvloop module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/uvloop/json","source_tier":"tier2_registry_advisory","version_scope":"0.24.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:uvloop: versions.tracked_majors (source: https://pypi.org/pypi/uvloop/json).'
    source_url: https://pypi.org/pypi/uvloop/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:uvloop: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/MagicStack/uvloop).'
    source_url: https://github.com/MagicStack/uvloop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:uvloop: Docs: ''uvloop and asyncio, combined with the power of async/await in Python 3.5, makes it easier than ever to write high-performance networking code in Python.'' (source:…'
    source_url: https://uvloop.readthedocs.io/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:python for tech:uvloop: README Installation: ''uvloop requires Python 3.9 or greater and is available on PyPI.'' (source: https://raw.githubusercontent.com/MagicStack/uvloop/HEAD/README.rst).'
    source_url: https://raw.githubusercontent.com/MagicStack/uvloop/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "uvloop"
  install_command: "pip install uvloop"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: MagicStack
  type: company
  url: https://github.com/MagicStack
---

# uvloop

## Overview
Fast implementation of asyncio event loop on top of libuv.

## When to use
- You are working on a pypi project and need: Fast implementation of asyncio event loop on top of libuv.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install uvloop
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
- Latest stable recorded at creation: 0.24.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists uvloop version 0.24.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/uvloop/json | 2026-12-12 |
| `ev-002` | Demand evidence: 302,712,791 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/uvloop | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
