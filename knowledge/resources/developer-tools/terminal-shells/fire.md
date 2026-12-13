---
schema_version: "2.0.0"
id: "tech:fire"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists fire version 0.7.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/fire/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 22,043,088 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/fire", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/google/python-fire/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo page states Python Fire is licensed under the Apache 2.0 License; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/google/python-fire", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms fire module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fire/json","source_tier":"tier2_registry_advisory","version_scope":"0.7.1","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:fire: versions.tracked_majors (source: https://pypi.org/pypi/fire/json).'
    source_url: https://pypi.org/pypi/fire/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:fire: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/google/python-fire).'
    source_url: https://github.com/google/python-fire
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:termcolor for tech:fire: PyPI requires_dist of fire@0.7.1: termcolor (source: https://pypi.org/pypi/fire/json).'
    source_url: https://pypi.org/pypi/fire/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:fire: PyPI requires_dist of fire@0.7.1: setuptools<=80.9.0; extra == "test" (source: https://pypi.org/pypi/fire/json).'
    source_url: https://pypi.org/pypi/fire/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:fire: PyPI requires_dist of fire@0.7.1: pytest<=8.4.1; extra == "test" (source: https://pypi.org/pypi/fire/json).'
    source_url: https://pypi.org/pypi/fire/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:hypothesis for tech:fire: PyPI requires_dist of fire@0.7.1: hypothesis<6.136.0; extra == "test" (source: https://pypi.org/pypi/fire/json).'
    source_url: https://pypi.org/pypi/fire/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
