---
schema_version: "2.0.0"
id: "tech:moderngl-window"
record_revision: 2
kind: "library"
name: "moderngl-window"
aliases: []
summary: "A cross platform helper library for ModernGL making window creation and resource loading simple."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {pypi_package: "moderngl-window", github_repo: "moderngl/moderngl"}
links:
  official_site: "https://moderngl-window.readthedocs.io"
  documentation: https://moderngl.readthedocs.io/en/latest/
  repository: https://github.com/moderngl/moderngl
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
  note: "Listed on the PyPI registry at version 3.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-08-03"},{"major":"2","status":"unknown","released_at":"2019-11-10"},{"major":"3","status":"current","released_at":"2024-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A cross platform helper library for ModernGL making window creation and resource loading simple."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:moderngl
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pyglet
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pygame
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pygame-ce
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:reportlab
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:av
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists moderngl-window version 3.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/moderngl-window/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 409,884 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages).", "source_url": "https://pypistats.org/packages/moderngl-window", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms moderngl-window module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/moderngl-window/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:moderngl-window: links.repository (source: https://github.com/moderngl/moderngl).'
    source_url: https://github.com/moderngl/moderngl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:moderngl-window: versions.tracked_majors (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:moderngl for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: moderngl<6 (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pyglet for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: pyglet>=2.0.0 (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: numpy (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: Pillow>=10.0.1 (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: pytest; extra == "dev" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: mypy; extra == "dev" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: coverage; extra == "dev" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: scipy; extra == "dev" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:build for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: build; extra == "dev" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: ruff; extra == "dev" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: Sphinx~=8.1.3; extra == "docs" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pygame for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: pygame>=2.0.1; extra == "pygame" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pygame-ce for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: pygame-ce>=2.0.1; extra == "pygame-ce" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:reportlab for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: ReportLab>=1.2; extra == "pdf" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:av for tech:moderngl-window: PyPI requires_dist of moderngl-window@3.1.1: av; extra == "av" (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/moderngl-window/json). pypi releases: major 1 last published 2019-10-18; major 3 first published 2024-11-30; zero publishes since'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "moderngl-window"
  install_command: "pip install moderngl-window"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: moderngl
  type: company
  url: https://github.com/moderngl
---

# moderngl-window

## Overview
A cross platform helper library for ModernGL making window creation and resource loading simple.

## When to use
- You are working on a pypi project and need: A cross platform helper library for ModernGL making window creation and resource loading simple.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install moderngl-window
```

## Configuration and usage
See the upstream documentation at https://moderngl-window.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists moderngl-window version 3.1.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/moderngl-window/json | 2026-12-12 |
| `ev-002` | Demand evidence: 409,884 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages). | pypistats.org/packages/moderngl-window | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
