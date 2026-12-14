---
schema_version: "2.0.0"
id: "tech:sortedcontainers"
record_revision: 2
kind: "library"
name: "sortedcontainers"
aliases: []
summary: "Sorted Containers -- Sorted List, Sorted Dict, Sorted Set."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "sortedcontainers"}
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
  note: "Listed on the PyPI registry at version 2.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-03-18"},{"major":"1","status":"unknown","released_at":"2015-10-21"},{"major":"2","status":"current","released_at":"2018-05-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Sorted Containers -- Sorted List, Sorted Dict, Sorted Set."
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
  - {"id": "ev-001", "claim": "PyPI registry lists sortedcontainers version 2.4.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/sortedcontainers/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 259,668,337 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/sortedcontainers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms sortedcontainers module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/sortedcontainers/json","source_tier":"tier2_registry_advisory","version_scope":"2.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sortedcontainers: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/sortedcontainers/json).'
    source_url: https://pypi.org/pypi/sortedcontainers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/sortedcontainers/json). pypi releases: major 0 last published 2015-06-22; major 2 first published 2018-05-18; zero publishes since'
    source_url: https://pypi.org/pypi/sortedcontainers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:sortedcontainers: README: ''`Sorted Containers`_ is an Apache2 licensed `sorted collections library`_, written in pure-Python, and fast as C-extensions.'' (source:…'
    source_url: https://raw.githubusercontent.com/grantjenks/python-sortedcontainers/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sortedcontainers"
  install_command: "pip install sortedcontainers"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Grant Jenks
  type: unknown
---

# sortedcontainers

## Overview
Sorted Containers -- Sorted List, Sorted Dict, Sorted Set.

## When to use
- You are working on a pypi project and need: Sorted Containers -- Sorted List, Sorted Dict, Sorted Set.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sortedcontainers
```

## Configuration and usage
See the upstream documentation at http://www.grantjenks.com/docs/sortedcontainers/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sortedcontainers version 2.4.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/sortedcontainers/json | 2026-12-12 |
| `ev-002` | Demand evidence: 259,668,337 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/sortedcontainers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
