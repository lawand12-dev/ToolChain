---
schema_version: "2.0.0"
id: "tech:flatbuffers"
record_revision: 3
kind: "library"
name: "flatbuffers"
aliases: []
summary: "The FlatBuffers serialization format for Python."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["python"]
external_ids: {pypi_package: "flatbuffers", github_repo: "google/flatbuffers"}
links:
  official_site: "https://google.github.io/flatbuffers/"
  documentation: https://flatbuffers.dev/
  repository: "https://github.com/google/flatbuffers"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Licensing section: FlatBuffers is licensed under the Apache License, Version 2.0; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 26.12.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.12.11","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-06-11"},{"major":"2","status":"eol","released_at":"2021-05-10","snapshot_path":"knowledge/versions/tech-flatbuffers/2.md","migration_url":"https://pypi.org/pypi/flatbuffers/json"},{"major":"22","status":"eol","released_at":"2022-09-27","snapshot_path":"knowledge/versions/tech-flatbuffers/22.md","migration_url":"https://pypi.org/pypi/flatbuffers/json"},{"major":"23","status":"eol","released_at":"2023-01-04","snapshot_path":"knowledge/versions/tech-flatbuffers/23.md","migration_url":"https://pypi.org/pypi/flatbuffers/json"},{"major":"24","status":"unknown","released_at":"2024-03-07"},{"major":"25","status":"unknown","released_at":"2025-01-22"},{"major":"26","status":"current","released_at":"2026-12-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The FlatBuffers serialization format for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:protobuf
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: "tech:avro"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "FlatBuffers and Avro are both schema-driven serialization formats; FlatBuffers focuses on zero-copy access while Avro is row-oriented."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:msgpack"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "FlatBuffers and MessagePack are both serialization formats; FlatBuffers uses schemas with zero-copy access while MessagePack is schema-less."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official google/flatbuffers release v26.12.11 confirms FlatBuffers version 26.12.11.", source_url: "https://github.com/google/flatbuffers/releases/tag/v26.12.11", source_tier: "tier1_official_primary", version_scope: "26.12.11", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official FlatBuffers documentation describes schema-based serialization with generated code for multiple languages.", source_url: "https://flatbuffers.dev/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official google/flatbuffers LICENSE file states Apache License Version 2.0 terms for FlatBuffers.", source_url: "https://raw.githubusercontent.com/google/flatbuffers/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Licensing section: FlatBuffers is licensed under the Apache License, Version 2.0; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/google/flatbuffers", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official google/flatbuffers releases page publishes the 26.x release history for FlatBuffers.", source_url: "https://github.com/google/flatbuffers/releases", source_tier: "tier1_official_primary", version_scope: "26.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official google/flatbuffers repository contains the FlatBuffers compiler, libraries, and documentation sources."
    source_url: "https://github.com/google/flatbuffers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official FlatBuffers site presents FlatBuffers as an efficient cross-platform serialization library."
    source_url: "https://google.github.io/flatbuffers/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official google/flatbuffers releases page lists versioned FlatBuffers releases by major series."
    source_url: "https://github.com/google/flatbuffers/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official FlatBuffers documentation compares FlatBuffers with Protocol Buffers as a similar serialization approach."
    source_url: "https://flatbuffers.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "flatbuffers"
  install_command: "pip install flatbuffers"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Derek Bailey
  type: unknown
---

# flatbuffers

## Overview
The FlatBuffers serialization format for Python.

## When to use
- You are working on a pypi project and need: The FlatBuffers serialization format for Python.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install flatbuffers
```

## Configuration and usage
See the upstream documentation at https://google.github.io/flatbuffers/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.12.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists flatbuffers version 26.12.11 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/flatbuffers/json | 2026-12-12 |
| `ev-002` | Demand evidence: 171,445,037 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/flatbuffers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
