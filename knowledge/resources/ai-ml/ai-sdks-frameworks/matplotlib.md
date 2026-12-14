---
schema_version: "2.0.0"
id: "tech:matplotlib"
record_revision: 2
kind: "library"
name: "matplotlib"
aliases: []
summary: "Comprehensive 2D plotting library and foundational Python visualization toolkit."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: [python]
external_ids: {pypi_package: "matplotlib", github_repo: "matplotlib/matplotlib"}
links:
  official_site: "https://matplotlib.org"
  documentation: null
  repository: "https://github.com/matplotlib/matplotlib"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "PSF-2.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LICENSE agreement for matplotlib 1.3.0+ grants a nonexclusive, royalty-free, worldwide license, per official repo LICENSE file."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.11.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.11.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2006-01-09"},{"major":"1","status":"eol","released_at":"2011-08-15","snapshot_path":"knowledge/versions/tech-matplotlib/1.md","migration_url":"https://pypi.org/pypi/matplotlib/json"},{"major":"2","status":"unknown","released_at":"2017-01-17"},{"major":"3","status":"current","released_at":"2018-09-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Comprehensive 2D plotting library and foundational Python visualization toolkit."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:numpy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Matplotlib's pyplot tutorial states that generally you will use numpy arrays and all sequences are converted to numpy arrays internally.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:fonttools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists matplotlib version 3.11.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/matplotlib/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.11.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 213,110,497 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/matplotlib", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:numpy documented: Matplotlib's pyplot tutorial states that generally you will use numpy arrays and all sequences are converted to numpy arrays internally.", "source_url": "https://matplotlib.org/stable/tutorials/pyplot.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: LICENSE agreement for matplotlib 1.3.0+ grants a nonexclusive, royalty-free, worldwide license, per official repo LICENSE file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/matplotlib/matplotlib/main/LICENSE/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms matplotlib license PSF-2.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/matplotlib/json","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - {"id":"ev-006","claim":"PyPI registry confirms matplotlib module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/matplotlib/json","source_tier":"tier2_registry_advisory","version_scope":"3.11.2","observed_at":"2026-12-12"}
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:matplotlib: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/matplotlib/json).'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:fonttools for tech:matplotlib: PyPI requires_dist of matplotlib@3.11.2: fonttools>=4.28.2 (source: https://pypi.org/pypi/matplotlib/json).'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:matplotlib: PyPI requires_dist of matplotlib@3.11.2: numpy>=1.25 (source: https://pypi.org/pypi/matplotlib/json).'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:matplotlib: PyPI requires_dist of matplotlib@3.11.2: packaging>=20.0 (source: https://pypi.org/pypi/matplotlib/json).'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:matplotlib: PyPI requires_dist of matplotlib@3.11.2: pillow>=9 (source: https://pypi.org/pypi/matplotlib/json).'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyparsing for tech:matplotlib: PyPI requires_dist of matplotlib@3.11.2: pyparsing>=3 (source: https://pypi.org/pypi/matplotlib/json).'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:matplotlib: PyPI requires_dist of matplotlib@3.11.2: python-dateutil>=2.7 (source: https://pypi.org/pypi/matplotlib/json).'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/matplotlib/json). pypi releases: major 0 last published 2007-11-30; major 1 first published 2011-08-15; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/matplotlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "matplotlib"
  install_command: "pip install matplotlib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: John D. Hunter, Michael Droettboom
  type: unknown
---

# matplotlib

## Overview
Comprehensive 2D plotting library and foundational Python visualization toolkit.

## When to use
- You are working on a pypi project and need: Comprehensive 2D plotting library and foundational Python visualization toolkit.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install matplotlib
```

## Configuration and usage
See the upstream documentation at https://matplotlib.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.11.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists matplotlib version 3.11.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/matplotlib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 213,110,497 PyPI downloads last month (pypistats.org). | pypistats.org/packages/matplotlib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
