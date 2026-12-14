---
schema_version: "2.0.0"
id: "tech:pydeck"
record_revision: 2
kind: "library"
name: "pydeck"
aliases: []
summary: pydeck is a set of Python bindings for making spatial visualizations with deck.gl, optimized for a Jupyter environment, for large-scale interactive data visualization in Python.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["python"]
external_ids: {pypi_package: "pydeck", github_repo: "visgl/deck.gl"}
links:
  official_site: null
  documentation: https://deck.gl
  repository: "https://github.com/visgl/deck.gl"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Linked deck.gl repository states MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.9.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.9.4", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-01-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Widget for deck.gl maps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:traitlets
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pydeck version 0.9.4 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/pydeck/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.9.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 21,149,823 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/pydeck", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/visgl/deck.gl/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Linked deck.gl repository states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/visgl/deck.gl", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms pydeck module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pydeck/json","source_tier":"tier2_registry_advisory","version_scope":"0.9.4","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pydeck: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pydeck/json).'
    source_url: https://pypi.org/pypi/pydeck/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:pydeck: links.documentation (source: https://github.com/visgl/deck.gl).'
    source_url: https://github.com/visgl/deck.gl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:pydeck: PyPI requires_dist of pydeck@0.9.4: jinja2>=2.10.1 (source: https://pypi.org/pypi/pydeck/json).'
    source_url: https://pypi.org/pypi/pydeck/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:pydeck: PyPI requires_dist of pydeck@0.9.4: numpy>=1.16.4 (source: https://pypi.org/pypi/pydeck/json).'
    source_url: https://pypi.org/pypi/pydeck/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:traitlets for tech:pydeck: PyPI requires_dist of pydeck@0.9.4: traitlets>=4.3.2; extra == "jupyter" (source: https://pypi.org/pypi/pydeck/json).'
    source_url: https://pypi.org/pypi/pydeck/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/visgl/deck.gl). README at bindings/pydeck/README.md: ''The pydeck library is a set of Python bindings for making spatial visualizations with deck.gl, optimized for a Jupy…'
    source_url: https://github.com/visgl/deck.gl
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pydeck"
  install_command: "pip install pydeck"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Andrew Duberstein
  type: unknown
---

# pydeck

## Overview
Widget for deck.gl maps.

## When to use
- You are working on a pypi project and need: Widget for deck.gl maps.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pydeck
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
- Latest stable recorded at creation: 0.9.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pydeck version 0.9.4 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pydeck/json | 2026-12-12 |
| `ev-002` | Demand evidence: 21,149,823 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/pydeck | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
