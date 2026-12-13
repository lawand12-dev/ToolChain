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
versions: {scheme: "semver", latest_stable: "7.2.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-06-12"}, {major: "1", status: "unknown", released_at: "2014-05-03"}, {major: "2", status: "unknown", released_at: "2017-01-25"}, {major: "3", status: "unknown", released_at: "2018-07-05"}, {major: "4", status: "unknown", released_at: "2019-07-16"}, {major: "5", status: "unknown", released_at: "2021-06-21"}, {major: "6", status: "unknown", released_at: "2025-01-28"}, {major: "7", status: "current", released_at: "2026-08-25"}]}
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
relationships: []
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
