---
schema_version: "2.0.0"
id: "tech:typedload"
record_revision: 2
kind: "library"
name: "typedload"
aliases: []
summary: "Load and dump data from json-like format into typed data structures."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "typedload"}
links:
  official_site: "https://ltworf.codeberg.page/typedload/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-3.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GPL-3.0-only licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.41 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.41","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-04-07"},{"major":"1","status":"unknown","released_at":"2018-04-20"},{"major":"2","status":"current","released_at":"2020-03-31"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Load and dump data from json-like format into typed data structures."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept GPL-3.0-only terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists typedload version 2.41 under license GPL-3.0-only (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/typedload/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.41", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 80,615,193 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/typedload", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms typedload module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/typedload/json","source_tier":"tier2_registry_advisory","version_scope":"2.41","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:typedload: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/typedload/json).'
    source_url: https://pypi.org/pypi/typedload/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/typedload/json). pypi releases: major 0 last published 2018-04-07; major 2 first published 2020-03-31; zero publishes since'
    source_url: https://pypi.org/pypi/typedload/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:typedload: README heading ''typedload'' + ''Load and dump json-like data into typed data structures in Python3, enforcing a schema on the data.'' (source:…'
    source_url: https://raw.githubusercontent.com/ltworf/typedload/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "typedload"
  install_command: "pip install typedload"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Salvo 'LtWorf' Tomaselli
  type: unknown
---

# typedload

## Overview
Load and dump data from json-like format into typed data structures.

## When to use
- You are working on a pypi project and need: Load and dump data from json-like format into typed data structures.

## When to avoid
- Your license policy cannot accept GPL-3.0-only terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install typedload
```

## Configuration and usage
See the upstream documentation at https://ltworf.codeberg.page/typedload/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.41 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists typedload version 2.41 under license GPL-3.0-only (accessed 2026-12-12). | pypi.org/pypi/typedload/json | 2026-12-12 |
| `ev-002` | Demand evidence: 80,615,193 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/typedload | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
