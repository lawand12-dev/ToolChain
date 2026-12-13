---
schema_version: "2.0.0"
id: "tech:folium"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists folium version 1.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/folium/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,785,789 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/folium", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms folium module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/folium/json","source_tier":"tier2_registry_advisory","version_scope":"1.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:folium: maintainer.name, maintainer.type (source: https://pypi.org/pypi/folium/json).'
    source_url: https://pypi.org/pypi/folium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:folium: links.documentation (source: https://github.com/python-visualization/folium).'
    source_url: https://github.com/python-visualization/folium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:folium: PyPI requires_dist of folium@1.0.0: jinja2>=2.9 (source: https://pypi.org/pypi/folium/json).'
    source_url: https://pypi.org/pypi/folium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:folium: PyPI requires_dist of folium@1.0.0: numpy (source: https://pypi.org/pypi/folium/json).'
    source_url: https://pypi.org/pypi/folium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:folium: PyPI requires_dist of folium@1.0.0: requests (source: https://pypi.org/pypi/folium/json).'
    source_url: https://pypi.org/pypi/folium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:folium: PyPI requires_dist of folium@1.0.0: pytest; extra == "testing" (source: https://pypi.org/pypi/folium/json).'
    source_url: https://pypi.org/pypi/folium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
