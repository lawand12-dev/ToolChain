---
schema_version: "2.0.0"
id: "tech:flatbuffers"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists flatbuffers version 26.12.11 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/flatbuffers/json", "source_tier": "tier2_registry_advisory", "version_scope": "26.12.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 171,445,037 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/flatbuffers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/google/flatbuffers/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Licensing section: FlatBuffers is licensed under the Apache License, Version 2.0; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/google/flatbuffers", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms flatbuffers module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/flatbuffers/json","source_tier":"tier2_registry_advisory","version_scope":"26.12.11","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:flatbuffers: maintainer.name, maintainer.type (source: https://pypi.org/pypi/flatbuffers/json).'
    source_url: https://pypi.org/pypi/flatbuffers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:flatbuffers: links.documentation (source: https://github.com/google/flatbuffers).'
    source_url: https://github.com/google/flatbuffers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/flatbuffers/json). pypi releases: major 1 last published 2020-03-12; major 2 first published 2021-05-10; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/flatbuffers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: relationship alternative_to tech:protobuf for tech:flatbuffers: Target-side/ecosystem (FlatBuffers docs, Why not use...): ''Protocol Buffers is indeed relatively similar to FlatBuffers, with the primary difference being that…'
    source_url: https://flatbuffers.dev/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
