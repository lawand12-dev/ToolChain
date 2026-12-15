---
schema_version: "2.0.0"
id: "tech:folium"
record_revision: 3
kind: "library"
name: "folium"
aliases: []
summary: "Make beautiful maps with Leaflet.js & Python."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "folium", github_repo: "python-visualization/folium"}
links:
  official_site: null
  documentation: https://python-visualization.github.io/folium/
  repository: "https://github.com/python-visualization/folium"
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
  note: "Listed on the PyPI registry at version 1.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-05-20"}, {major: "1", status: "current", released_at: "2026-11-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Make beautiful maps with Leaflet.js & Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official folium LICENSE.txt at tag v1.0.0 states MIT license terms for folium 1.0.0.", source_url: "https://github.com/python-visualization/folium/blob/v1.0.0/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-visualization/folium GitHub repository page shows 7,423 stars, demand evidence for folium.", source_url: "https://github.com/python-visualization/folium", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official folium pyproject.toml at tag v1.0.0 is the package manifest for folium.", source_url: "https://github.com/python-visualization/folium/blob/v1.0.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-visualization/folium repository is the project repository for Folium."
    source_url: "https://github.com/python-visualization/folium"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-visualization/folium repository contains the Folium source and documentation."
    source_url: "https://github.com/python-visualization/folium"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official folium requirements.txt at tag v1.0.0 lists jinja2>=2.9 as a dependency."
    source_url: "https://github.com/python-visualization/folium/blob/v1.0.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official folium requirements.txt at tag v1.0.0 lists numpy as a dependency."
    source_url: "https://github.com/python-visualization/folium/blob/v1.0.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official folium requirements.txt at tag v1.0.0 lists requests as a dependency."
    source_url: "https://github.com/python-visualization/folium/blob/v1.0.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official folium setup.py at tag v1.0.0 lists pytest in the testing extra."
    source_url: "https://github.com/python-visualization/folium/blob/v1.0.0/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "folium"
  install_command: "pip install folium"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Rob Story
  type: unknown
---

# folium

## Overview
Make beautiful maps with Leaflet.js & Python.

## When to use
- You are working on a pypi project and need: Make beautiful maps with Leaflet.js & Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install folium
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists folium version 1.0.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/folium/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,785,789 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/folium | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
