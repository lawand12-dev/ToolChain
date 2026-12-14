---
schema_version: "2.0.0"
id: "tech:pyglet"
record_revision: 2
kind: "library"
name: "pyglet"
aliases: []
summary: "Pyglet is a cross-platform games and multimedia package."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["python"]
external_ids: {pypi_package: "pyglet"}
links:
  official_site: "https://pyglet.org"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: BSD-3-Clause
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Official site: pyglet is provided under the BSD open-source license, allowing use for commercial and other open-source projects; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.1.19 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.1.19", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2010-01-07"}, {major: "2", status: "current", released_at: "2022-11-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pyglet is a cross-platform games and multimedia package."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pillow
    relation: requires
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyglet version 2.1.19 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/pyglet/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.1.19", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,123,374 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages).", "source_url": "https://pypistats.org/packages/pyglet", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official site: pyglet is provided under the BSD open-source license, allowing use for commercial and other open-source projects; no price stated. (accessed 2026-12-12).", "source_url": "https://pyglet.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms pyglet module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pyglet/json","source_tier":"tier2_registry_advisory","version_scope":"2.1.19","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pyglet: versions.tracked_majors (source: https://pypi.org/pypi/pyglet/json).'
    source_url: https://pypi.org/pypi/pyglet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pyglet: license.spdx (source: https://pyglet.org).'
    source_url: https://pyglet.org
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:pyglet: maintainer.name, maintainer.type, maintainer.url (source: https://pyglet.org/).'
    source_url: https://pyglet.org/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:pyglet: Official pyglet Programming Guide Requirements: "OpenGL and GLX - GDK 2.0+ or Pillow (required for loading images other than PNG and BMP)" (source:…'
    source_url: https://github.com/pyglet/pyglet/wiki/Programming-Guide
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyglet"
  install_command: "pip install pyglet"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyglet
  type: community
  url: https://github.com/pyglet
---

# pyglet

## Overview
Pyglet is a cross-platform games and multimedia package.

## When to use
- You are working on a pypi project and need: Pyglet is a cross-platform games and multimedia package.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pyglet
```

## Configuration and usage
See the upstream documentation at https://pyglet.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.1.19 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyglet version 2.1.19 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pyglet/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,123,374 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages). | pypistats.org/packages/pyglet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
