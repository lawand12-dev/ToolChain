---
schema_version: "2.0.0"
id: "tech:cartopy"
record_revision: 2
kind: "library"
name: "Cartopy"
aliases: []
summary: "A Python library for cartographic visualizations with Matplotlib."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "Cartopy", github_repo: "SciTools/cartopy"}
links:
  official_site: "https://cartopy.readthedocs.io/stable/"
  documentation: https://cartopy.readthedocs.io/
  repository: "https://github.com/SciTools/cartopy"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.26.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python library for cartographic visualizations with Matplotlib."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyproj
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fiona
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists Cartopy version 0.26.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/Cartopy/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.26.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,410,155 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/cartopy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms Cartopy module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/Cartopy/json","source_tier":"tier2_registry_advisory","version_scope":"0.26.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cartopy: maintainer.name, maintainer.type (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cartopy: links.documentation (source: https://github.com/SciTools/cartopy).'
    source_url: https://github.com/SciTools/cartopy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: numpy>=1.26 (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: matplotlib>=3.8 (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:shapely for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: shapely>=2.0 (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: packaging>=21 (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pyproj for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: pyproj>=3.6 (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: sphinx; extra == "doc" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:fiona for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: fiona; extra == "speedups" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: pillow>=9.1; extra == "ows" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: scipy>=1.11; extra == "plotting" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: beautifulsoup4; extra == "srtm" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: pytest>=5.1.2; extra == "test" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: pytest-xdist; extra == "test" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:cartopy: PyPI requires_dist of Cartopy@0.26.0: pytest-cov; extra == "test" (source: https://pypi.org/pypi/Cartopy/json).'
    source_url: https://pypi.org/pypi/Cartopy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "Cartopy"
  install_command: "pip install Cartopy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: UK Met Office
  type: unknown
---

# Cartopy

## Overview
A Python library for cartographic visualizations with Matplotlib.

## When to use
- You are working on a pypi project and need: A Python library for cartographic visualizations with Matplotlib.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install Cartopy
```

## Configuration and usage
See the upstream documentation at https://cartopy.readthedocs.io/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists Cartopy version 0.26.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/Cartopy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,410,155 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/cartopy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
