---
schema_version: "2.0.0"
id: "tech:orjson"
record_revision: 2
kind: "library"
name: "orjson"
aliases: []
summary: "Fast, correct Python JSON library supporting dataclasses, datetimes, and numpy."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "orjson", github_repo: "ijl/orjson"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/ijl/orjson"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MPL-2.0 AND (Apache-2.0 OR MIT)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MPL-2.0 AND (Apache-2.0 OR MIT) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.13.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-11-23"},{"major":"2","status":"unknown","released_at":"2019-01-28"},{"major":"3","status":"current","released_at":"2020-05-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast, correct Python JSON library supporting dataclasses, datetimes, and numpy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MPL-2.0 AND (Apache-2.0 OR MIT) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists orjson version 3.13.0 under license MPL-2.0 AND (Apache-2.0 OR MIT) (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/orjson/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.13.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 238,219,575 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/orjson", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms orjson module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/orjson/json","source_tier":"tier2_registry_advisory","version_scope":"3.13.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:orjson: versions.tracked_majors (source: https://pypi.org/pypi/orjson/json).'
    source_url: https://pypi.org/pypi/orjson/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:orjson: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/ijl/orjson).'
    source_url: https://github.com/ijl/orjson
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:numpy for tech:orjson: README numpy section: "orjson natively serializes numpy.ndarray and individual numpy.float64 ... orjson is compatible with both numpy v1 and v2" (source:…'
    source_url: https://raw.githubusercontent.com/ijl/orjson/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/orjson/json). pypi releases: major 1 last published 2019-01-03; major 3 first published 2020-05-01; zero publishes since'
    source_url: https://pypi.org/pypi/orjson/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "orjson"
  install_command: "pip install orjson"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: ijl
  type: unknown
  url: https://github.com/ijl
---

# orjson

## Overview
Fast, correct Python JSON library supporting dataclasses, datetimes, and numpy.

## When to use
- You are working on a pypi project and need: Fast, correct Python JSON library supporting dataclasses, datetimes, and numpy.

## When to avoid
- Your license policy cannot accept MPL-2.0 AND (Apache-2.0 OR MIT) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install orjson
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
- Latest stable recorded at creation: 3.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists orjson version 3.13.0 under license MPL-2.0 AND (Apache-2.0 OR MIT) (accessed 2026-12-12). | pypi.org/pypi/orjson/json | 2026-12-12 |
| `ev-002` | Demand evidence: 238,219,575 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/orjson | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
