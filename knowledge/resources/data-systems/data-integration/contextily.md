---
schema_version: "2.0.0"
id: "tech:contextily"
record_revision: 2
kind: "library"
name: "contextily"
aliases: []
summary: contextily is a small Python package to retrieve tile maps from the internet, adding them as basemap to matplotlib figures or writing them to geospatial raster files.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "contextily", github_repo: "geopandas/contextily"}
links:
  official_site: null
  documentation: https://contextily.readthedocs.io/en/latest/
  repository: "https://github.com/geopandas/contextily"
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
  note: "Listed on the PyPI registry at version 1.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.7.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-09-18"}, {major: "1", status: "current", released_at: "2020-04-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Context geo-tiles in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:rasterio
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists contextily version 1.7.1 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/contextily/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 635,961 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/contextily", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms contextily module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/contextily/json","source_tier":"tier2_registry_advisory","version_scope":"1.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:contextily: maintainer.name, maintainer.type (source: https://pypi.org/pypi/contextily/json).'
    source_url: https://pypi.org/pypi/contextily/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:contextily: links.documentation (source: https://github.com/geopandas/contextily).'
    source_url: https://github.com/geopandas/contextily
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:contextily: PyPI requires_dist of contextily@1.7.1: matplotlib (source: https://pypi.org/pypi/contextily/json).'
    source_url: https://pypi.org/pypi/contextily/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:contextily: PyPI requires_dist of contextily@1.7.1: pillow (source: https://pypi.org/pypi/contextily/json).'
    source_url: https://pypi.org/pypi/contextily/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:rasterio for tech:contextily: PyPI requires_dist of contextily@1.7.1: rasterio (source: https://pypi.org/pypi/contextily/json).'
    source_url: https://pypi.org/pypi/contextily/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:contextily: PyPI requires_dist of contextily@1.7.1: requests (source: https://pypi.org/pypi/contextily/json).'
    source_url: https://pypi.org/pypi/contextily/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:contextily: PyPI requires_dist of contextily@1.7.1: joblib (source: https://pypi.org/pypi/contextily/json).'
    source_url: https://pypi.org/pypi/contextily/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/geopandas/contextily). README: ''contextily is a small Python 3 (3.10 and above) package to retrieve tile maps from the internet. It can add those tiles as basemap to mat…'
    source_url: https://github.com/geopandas/contextily
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "contextily"
  install_command: "pip install contextily"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: contextily contributors
  type: unknown
---

# contextily

## Overview
Context geo-tiles in Python.

## When to use
- You are working on a pypi project and need: Context geo-tiles in Python.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install contextily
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
- Latest stable recorded at creation: 1.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists contextily version 1.7.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/contextily/json | 2026-12-12 |
| `ev-002` | Demand evidence: 635,961 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/contextily | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
