---
schema_version: "2.0.0"
id: "tech:pydeck"
record_revision: 3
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official pydeck pyproject.toml in visgl/deck.gl lists version 0.9.4 for pydeck.", source_url: "https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.9.4", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official visgl/deck.gl GitHub repository page shows 14,891 stars, demand evidence for the project containing pydeck.", source_url: "https://github.com/visgl/deck.gl", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official visgl/deck.gl LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/visgl/deck.gl/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Linked deck.gl repository states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/visgl/deck.gl", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official pydeck setup.py in visgl/deck.gl is the package manifest for pydeck 0.9.4.", source_url: "https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/setup.py", source_tier: "tier1_official_primary", version_scope: "0.9.4", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official visgl/deck.gl repository contains the pydeck bindings in bindings/pydeck, whose pyproject.toml version is 0.9.4."
    source_url: "https://github.com/visgl/deck.gl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official visgl/deck.gl repository contains the pydeck bindings in bindings/pydeck."
    source_url: "https://github.com/visgl/deck.gl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pydeck setup.py in visgl/deck.gl lists jinja2>=2.10.1 as a dependency of pydeck 0.9.4."
    source_url: "https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.4"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pydeck setup.py in visgl/deck.gl lists numpy>=1.16.4 as a dependency of pydeck 0.9.4."
    source_url: "https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.4"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pydeck setup.py in visgl/deck.gl lists traitlets>=4.3.2 in the jupyter extra of pydeck 0.9.4."
    source_url: "https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.4"
    observed_at: "2026-12-15"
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
