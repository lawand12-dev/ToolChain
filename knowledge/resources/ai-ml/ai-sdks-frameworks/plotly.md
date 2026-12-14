---
schema_version: "2.0.0"
id: "tech:plotly"
record_revision: 2
kind: "library"
name: "Plotly.py"
aliases: []
summary: "Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: [open-source]
external_ids: {pypi_package: "plotly", github_repo: "plotly/plotly.py"}
links:
  official_site: "https://plotly.com/python/"
  documentation: null
  repository: "https://github.com/plotly/plotly.py"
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
  note: "Listed on the PyPI registry at version 7.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-06-12"},{"major":"1","status":"eol","released_at":"2014-05-03","snapshot_path":"knowledge/versions/tech-plotly/1.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"2","status":"eol","released_at":"2017-01-25","snapshot_path":"knowledge/versions/tech-plotly/2.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"3","status":"eol","released_at":"2018-07-05","snapshot_path":"knowledge/versions/tech-plotly/3.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"4","status":"eol","released_at":"2019-07-16","snapshot_path":"knowledge/versions/tech-plotly/4.md","migration_url":"https://pypi.org/pypi/plotly/json"},{"major":"5","status":"unknown","released_at":"2021-06-21"},{"major":"6","status":"unknown","released_at":"2025-01-28"},{"major":"7","status":"current","released_at":"2026-08-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:narwhals
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:geopandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:statsmodels
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists plotly version 7.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/plotly/json", "source_tier": "tier2_registry_advisory", "version_scope": "7.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 63,722,234 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/plotly", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms plotly module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/plotly/json","source_tier":"tier2_registry_advisory","version_scope":"7.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:plotly: versions.tracked_majors (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:plotly: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/plotly/plotly.py).'
    source_url: https://github.com/plotly/plotly.py
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:narwhals for tech:plotly: PyPI requires_dist of plotly@7.2.0: narwhals>=1.15.1 (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:plotly: PyPI requires_dist of plotly@7.2.0: packaging (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:build for tech:plotly: PyPI requires_dist of plotly@7.2.0: build; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:geopandas for tech:plotly: PyPI requires_dist of plotly@7.2.0: geopandas; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:plotly: PyPI requires_dist of plotly@7.2.0: numpy>=1.22; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:plotly: PyPI requires_dist of plotly@7.2.0: orjson; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:plotly: PyPI requires_dist of plotly@7.2.0: pandas; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:plotly: PyPI requires_dist of plotly@7.2.0: pillow; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:plotly: PyPI requires_dist of plotly@7.2.0: polars[timezone]; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:plotly: PyPI requires_dist of plotly@7.2.0: pyarrow; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:plotly: PyPI requires_dist of plotly@7.2.0: pytest; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:plotly: PyPI requires_dist of plotly@7.2.0: pytz; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:plotly: PyPI requires_dist of plotly@7.2.0: requests; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:plotly: PyPI requires_dist of plotly@7.2.0: ruff==0.11.12; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:plotly: PyPI requires_dist of plotly@7.2.0: scipy; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:statsmodels for tech:plotly: PyPI requires_dist of plotly@7.2.0: statsmodels; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:xarray for tech:plotly: PyPI requires_dist of plotly@7.2.0: xarray; extra == "dev" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:plotly: PyPI requires_dist of plotly@7.2.0: matplotlib; extra == "dev-matplotlib" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:plotly: PyPI requires_dist of plotly@7.2.0: setuptools<82; extra == "dev-pandas1" (source: https://pypi.org/pypi/plotly/json).'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/plotly/json). pypi releases: major 0 last published 2014-03-16; major 2 first published 2017-01-25; zero publishes since || pypi releases: major 1 las…'
    source_url: https://pypi.org/pypi/plotly/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "plotly"
  install_command: "pip install plotly"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: plotly
  type: company
  url: https://github.com/plotly
---

# Plotly.py

## Overview
Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python.

## When to use
- You are working on a pypi project and need: Interactive, publication-quality graphs and dashboards generating Plotly.js charts from Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install plotly
```

## Configuration and usage
See the upstream documentation at https://plotly.com/python/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists plotly version 7.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/plotly/json | 2026-12-12 |
| `ev-002` | Demand evidence: 63,722,234 PyPI downloads last month (pypistats.org). | pypistats.org/packages/plotly | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
