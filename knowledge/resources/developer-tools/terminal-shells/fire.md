---
schema_version: "2.0.0"
id: "tech:fire"
record_revision: 3
kind: "library"
name: "fire"
aliases: []
summary: "A library for automatically generating command line interfaces."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["python"]
external_ids: {pypi_package: "fire", github_repo: "google/python-fire"}
links:
  official_site: null
  documentation: "https://github.com/google/python-fire/blob/HEAD/README.md"
  repository: "https://github.com/google/python-fire"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo page states Python Fire is licensed under the Apache 2.0 License; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-02-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A library for automatically generating command line interfaces."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:termcolor
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:hypothesis
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official google/python-fire release v0.7.1 confirms version 0.7.1 of fire.", source_url: "https://github.com/google/python-fire/releases/tag/v0.7.1", source_tier: "tier1_official_primary", version_scope: "0.7.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official google/python-fire README presents fire: A library for automatically generating command line interfaces.", source_url: "https://github.com/google/python-fire/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official google/python-fire LICENSE file states Apache-2.0 license terms for fire.", source_url: "https://github.com/google/python-fire/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo page states Python Fire is licensed under the Apache 2.0 License; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/google/python-fire", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official google/python-fire release v0.7.1 confirms version 0.7.1 of fire.", source_url: "https://github.com/google/python-fire/releases/tag/v0.7.1", source_tier: "tier1_official_primary", version_scope: "0.7.1", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official google/python-fire releases page publishes the release history used for tracked majors of fire."
    source_url: "https://github.com/google/python-fire/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official google/python-fire repository presents fire under the google account."
    source_url: "https://github.com/google/python-fire"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official google/python-fire pyproject.toml lists termcolor among the dependencies of fire."
    source_url: "https://github.com/google/python-fire/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official google/python-fire pyproject.toml lists setuptools among the dependencies of fire."
    source_url: "https://github.com/google/python-fire/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official google/python-fire pyproject.toml lists pytest among the dependencies of fire."
    source_url: "https://github.com/google/python-fire/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official google/python-fire pyproject.toml lists hypothesis among the dependencies of fire."
    source_url: "https://github.com/google/python-fire/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "fire"
  install_command: "pip install fire"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: google
  type: company
  url: https://github.com/google
---

# fire

## Overview
A library for automatically generating command line interfaces.

## When to use
- You are working on a pypi project and need: A library for automatically generating command line interfaces.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install fire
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
- Latest stable recorded at creation: 0.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fire version 0.7.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/fire/json | 2026-12-12 |
| `ev-002` | Demand evidence: 22,043,088 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/fire | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
