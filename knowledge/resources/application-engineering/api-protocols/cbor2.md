---
schema_version: "2.0.0"
id: "tech:cbor2"
record_revision: 4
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
  documentation: "https://cbor2.readthedocs.io/en/latest/usage.html"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {target_id: "tech:ormsgpack", relation: "alternative_to", status: "conditional", conditions: "cbor2 and ormsgpack both serialize Python objects to binary formats, CBOR and MessagePack respectively.", evidence_ids: ["ev-002", "ev-007"]}
  - {target_id: "tech:python", relation: "works_with", status: "verified", conditions: "cbor2 provides CBOR serialization for Python applications.", evidence_ids: ["ev-008"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.txt file in agronholm/cbor2 states MIT license terms for cbor2.", source_url: "https://raw.githubusercontent.com/agronholm/cbor2/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "6.3.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in agronholm/cbor2 describes cbor2 as a CBOR serializer and deserializer for Python.", source_url: "https://raw.githubusercontent.com/agronholm/cbor2/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml in agronholm/cbor2 at HEAD lists the cbor2 package metadata.", source_url: "https://raw.githubusercontent.com/agronholm/cbor2/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "6.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official agronholm/cbor2 releases page publishes the version release history for cbor2."
    source_url: "https://github.com/agronholm/cbor2/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official agronholm/cbor2 repository is the project home of cbor2."
    source_url: "https://github.com/agronholm/cbor2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official agronholm/cbor2 releases page publishes the version release history for cbor2."
    source_url: "https://github.com/agronholm/cbor2/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ormsgpack documentation is the project home of the ormsgpack library."
    source_url: "https://ormsgpack.readthedocs.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python site is the project home of Python."
    source_url: "https://www.python.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
