---
schema_version: "2.0.0"
id: "tech:rdkit"
record_revision: 2
kind: "library"
name: "rdkit"
aliases: []
summary: "A collection of chemoinformatics and machine-learning software written in C++ and Python."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "rdkit", github_repo: "kuelumbus/rdkit-pypi"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/kuelumbus/rdkit-pypi"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Linked rdkit-pypi repo (RDKit Python wheels) is listed under the MIT license, per official repo page."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2026.9.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2026.9.3","lts":null,"tracked_majors":[{"major":"2022","status":"eol","released_at":"2022-06-17"},{"major":"2023","status":"unknown","released_at":"2023-05-03"},{"major":"2024","status":"unknown","released_at":"2024-06-24"},{"major":"2025","status":"unknown","released_at":"2025-05-09"},{"major":"2026","status":"current","released_at":"2026-04-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A collection of chemoinformatics and machine-learning software written in C++ and Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pillow
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists rdkit version 2026.9.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/rdkit/json", "source_tier": "tier2_registry_advisory", "version_scope": "2026.9.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,899,720 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org.", "source_url": "https://pypistats.org/packages/rdkit", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/kuelumbus/rdkit-pypi/HEAD/LICENSE.md", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Linked rdkit-pypi repo (RDKit Python wheels) is listed under the MIT license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/kuelumbus/rdkit-pypi", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms rdkit module formats wheel (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/rdkit/json","source_tier":"tier2_registry_advisory","version_scope":"2026.9.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:rdkit: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/rdkit/json).'
    source_url: https://pypi.org/pypi/rdkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:rdkit: PyPI requires_dist of rdkit@2026.9.3: numpy (source: https://pypi.org/pypi/rdkit/json).'
    source_url: https://pypi.org/pypi/rdkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:rdkit: PyPI requires_dist of rdkit@2026.9.3: Pillow (source: https://pypi.org/pypi/rdkit/json).'
    source_url: https://pypi.org/pypi/rdkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/rdkit/json). pypi releases: major 2022 last published 2023-02-26; major 2024 first published 2024-06-24; zero publishes since'
    source_url: https://pypi.org/pypi/rdkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "rdkit"
  install_command: "pip install rdkit"
  module_formats: ["wheel"]
maintainer:
  name: Christopher Kuenneth
  type: unknown
---

# rdkit

## Overview
A collection of chemoinformatics and machine-learning software written in C++ and Python.

## When to use
- You are working on a pypi project and need: A collection of chemoinformatics and machine-learning software written in C++ and Python.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install rdkit
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2026.9.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rdkit version 2026.9.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/rdkit/json | 2026-12-12 |
| `ev-002` | Demand evidence: 6,899,720 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/rdkit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
