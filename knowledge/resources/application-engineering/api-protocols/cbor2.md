---
schema_version: "2.0.0"
id: "tech:cbor2"
record_revision: 3
kind: "library"
name: "cbor2"
aliases: []
summary: "CBOR (de)serializer with extensive tag support."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "cbor2", github_repo: "agronholm/cbor2"}
links:
  official_site: "https://cbor2.readthedocs.org/en/latest/"
  documentation: null
  repository: "https://github.com/agronholm/cbor2"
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
  note: "Listed on the PyPI registry at version 6.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-06-08"},{"major":"2","status":"eol","released_at":"2016-06-10","snapshot_path":"knowledge/versions/tech-cbor2/2.md","migration_url":"https://pypi.org/pypi/cbor2/json"},{"major":"3","status":"eol","released_at":"2016-07-03","snapshot_path":"knowledge/versions/tech-cbor2/3.md","migration_url":"https://pypi.org/pypi/cbor2/json"},{"major":"4","status":"eol","released_at":"2017-04-24","snapshot_path":"knowledge/versions/tech-cbor2/4.md","migration_url":"https://pypi.org/pypi/cbor2/json"},{"major":"5","status":"unknown","released_at":"2020-01-20"},{"major":"6","status":"current","released_at":"2026-04-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: CBOR (de)serializer with extensive tag support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:msgpack", relation: "alternative_to", status: "conditional", conditions: "cbor2 is a CBOR serializer and deserializer with extensive tag support, while msgpack is a MessagePack serializer.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cbor2 version 6.3.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cbor2/json", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 75,191,191 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/cbor2", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cbor2 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cbor2/json","source_tier":"tier2_registry_advisory","version_scope":"6.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cbor2: versions.tracked_majors (source: https://pypi.org/pypi/cbor2/json).'
    source_url: https://pypi.org/pypi/cbor2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cbor2: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/agronholm/cbor2).'
    source_url: https://github.com/agronholm/cbor2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/cbor2/json). pypi releases: major 1 last published 2016-06-09; major 5 first published 2020-01-20; zero publishes since || pypi releases: major 2 last…'
    source_url: https://pypi.org/pypi/cbor2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cbor2"
  install_command: "pip install cbor2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: agronholm
  type: unknown
  url: https://github.com/agronholm
---

# cbor2

## Overview
CBOR (de)serializer with extensive tag support.

## When to use
- You are working on a pypi project and need: CBOR (de)serializer with extensive tag support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cbor2
```

## Configuration and usage
See the upstream documentation at https://cbor2.readthedocs.org/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cbor2 version 6.3.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/cbor2/json | 2026-12-12 |
| `ev-002` | Demand evidence: 75,191,191 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cbor2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
