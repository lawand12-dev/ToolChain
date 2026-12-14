---
schema_version: "2.0.0"
id: "tech:protobuf"
record_revision: 2
kind: "library"
name: "protobuf"
aliases: []
summary: "Protocol Buffers Python runtime for serializing structured data."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {pypi_package: "protobuf"}
links:
  official_site: "https://developers.google.com/protocol-buffers/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 7.37.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.37.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2008-12-05"},{"major":"3","status":"eol","released_at":"2016-07-29","snapshot_path":"knowledge/versions/tech-protobuf/3.md","migration_url":"https://pypi.org/pypi/protobuf/json"},{"major":"4","status":"unknown","released_at":"2022-05-26"},{"major":"5","status":"unknown","released_at":"2024-03-13"},{"major":"6","status":"unknown","released_at":"2025-03-05"},{"major":"7","status":"current","released_at":"2026-02-27"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Protocol Buffers Python runtime for serializing structured data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:grpc
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists protobuf version 7.37.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/protobuf/json", "source_tier": "tier2_registry_advisory", "version_scope": "7.37.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~788M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms protobuf module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/protobuf/json","source_tier":"tier2_registry_advisory","version_scope":"7.37.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:protobuf: versions.tracked_majors (source: https://pypi.org/pypi/protobuf/json).'
    source_url: https://pypi.org/pypi/protobuf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:protobuf: maintainer.name, maintainer.type, maintainer.url (source: https://developers.google.com/protocol-buffers/).'
    source_url: https://developers.google.com/protocol-buffers/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:grpc for tech:protobuf: Official Protobuf Language Guide (Defining Services): "gRPC works particularly well with Protobuf" (statement about Protobuf generally; record is Python protobuf runtime) (source:…'
    source_url: https://protobuf.dev/programming-guides/proto3/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/protobuf/json). pypi releases: major 2 last published 2014-10-22; major 4 first published 2020-07-16; zero publishes since || pypi releases: major 3 l…'
    source_url: https://pypi.org/pypi/protobuf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "protobuf"
  install_command: "pip install protobuf"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Google
  type: company
  url: https://github.com/protocolbuffers
---

# protobuf

## Overview
Protocol Buffers Python runtime for serializing structured data.

## When to use
- You are working on a pypi project and need: Protocol Buffers Python runtime for serializing structured data.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install protobuf
```

## Configuration and usage
See the upstream documentation at https://developers.google.com/protocol-buffers/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.37.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists protobuf version 7.37.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/protobuf/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~788M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
