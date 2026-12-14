---
schema_version: "2.0.0"
id: "tech:geopandas"
record_revision: 2
kind: "library"
name: "geopandas"
aliases: []
summary: GeoPandas adds support for geographic data to pandas objects, implementing GeoSeries and GeoDataFrame types as subclasses of pandas.Series and pandas.DataFrame.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "geopandas", github_repo: "geopandas/geopandas"}
links:
  official_site: "https://geopandas.org"
  documentation: null
  repository: "https://github.com/geopandas/geopandas"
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
  note: "Listed on the PyPI registry at version 1.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-07-13"}, {major: "1", status: "current", released_at: "2024-06-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Geographic pandas extensions."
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
    evidence_ids: ["ev-005"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pyogrio
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyproj
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:contextily
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:folium
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists geopandas version 1.2.1 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/geopandas/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,263,560 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/geopandas", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms geopandas module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/geopandas/json","source_tier":"tier2_registry_advisory","version_scope":"1.2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:geopandas: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: numpy>=2 (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: packaging (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: pandas>=2.2.0 (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pyogrio for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: pyogrio>=0.8 (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyproj for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: pyproj>=3.7.0 (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:shapely for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: shapely>=2.1.0 (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:contextily for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: contextily; extra == "all" (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:folium for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: folium; extra == "all" (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: matplotlib>=3.9; extra == "all" (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:psycopg for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: psycopg[binary]>=3.2.0; extra == "all" (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: pyarrow>=15.0.0; extra == "all" (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: scipy; extra == "all" (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:geopandas: PyPI requires_dist of geopandas@1.2.1: sqlalchemy>=2.0; extra == "all" (source: https://pypi.org/pypi/geopandas/json).'
    source_url: https://pypi.org/pypi/geopandas/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/geopandas/geopandas). README: ''GeoPandas is a project to add support for geographic data to pandas objects. It currently implements GeoSeries and GeoDataFrame types whic…'
    source_url: https://github.com/geopandas/geopandas
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "geopandas"
  install_command: "pip install geopandas"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: GeoPandas contributors
  type: unknown
---

# geopandas

## Overview
Geographic pandas extensions.

## When to use
- You are working on a pypi project and need: Geographic pandas extensions.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install geopandas
```

## Configuration and usage
See the upstream documentation at https://geopandas.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists geopandas version 1.2.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/geopandas/json | 2026-12-12 |
| `ev-002` | Demand evidence: 14,263,560 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/geopandas | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
