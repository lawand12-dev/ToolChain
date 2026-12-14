---
schema_version: "2.0.0"
id: "tech:fonttools"
record_revision: 2
kind: "library"
name: "fonttools"
aliases: []
summary: fontTools is a library for manipulating fonts, written in Python, including the TTX tool that converts TrueType and OpenType fonts to and from an XML text format.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "fonttools", github_repo: "fonttools/fonttools"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/fonttools/fonttools"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "README: 'The project has an MIT open-source license'; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.69.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.69.1","lts":null,"tracked_majors":[{"major":"1","status":"unknown","released_at":null},{"major":"2","status":"eol","released_at":"2013-12-16","snapshot_path":"knowledge/versions/tech-fonttools/2.md","migration_url":"https://pypi.org/pypi/fonttools/json"},{"major":"3","status":"unknown","released_at":"2015-09-14"},{"major":"4","status":"current","released_at":"2019-08-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Tools to manipulate font files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:lz4
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:sympy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists fonttools version 4.69.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/fonttools/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.69.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 306,053,377 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/fonttools", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/fonttools/fonttools/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: README: 'The project has an MIT open-source license'; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/fonttools/fonttools", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms fonttools module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fonttools/json","source_tier":"tier2_registry_advisory","version_scope":"4.69.1","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:fonttools: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/fonttools/json).'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:fonttools: PyPI requires_dist of fonttools@4.69.1: scipy; platform_python_implementation != "PyPy" and extra == "avar" (source: https://pypi.org/pypi/fonttools/json).'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:fonttools: PyPI requires_dist of fonttools@4.69.1: lxml>=4.0; extra == "lxml" (source: https://pypi.org/pypi/fonttools/json).'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:brotli for tech:fonttools: PyPI requires_dist of fonttools@4.69.1: brotli>=1.2.1; platform_python_implementation == "CPython" and extra == "woff" (source: https://pypi.org/pypi/fonttools/json).'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:lz4 for tech:fonttools: PyPI requires_dist of fonttools@4.69.1: lz4>=1.7.4.2; extra == "graphite" (source: https://pypi.org/pypi/fonttools/json).'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:fonttools: PyPI requires_dist of fonttools@4.69.1: matplotlib; extra == "plot" (source: https://pypi.org/pypi/fonttools/json).'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:sympy for tech:fonttools: PyPI requires_dist of fonttools@4.69.1: sympy; extra == "symfont" (source: https://pypi.org/pypi/fonttools/json).'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/fonttools/json). pypi releases: major 2 last published 2015-08-18; major 4 first published 2019-08-22; zero publishes since'
    source_url: https://pypi.org/pypi/fonttools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-014
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/fonttools/fonttools). README.rst: ''fontTools is a library for manipulating fonts, written in Python. The project includes the TTX tool, that can convert TrueType and Ope…'
    source_url: https://github.com/fonttools/fonttools
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "fonttools"
  install_command: "pip install fonttools"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Behdad Esfahbod
  type: unknown
---

# fonttools

## Overview
Tools to manipulate font files.

## When to use
- You are working on a pypi project and need: Tools to manipulate font files.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install fonttools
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
- Latest stable recorded at creation: 4.69.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fonttools version 4.69.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/fonttools/json | 2026-12-12 |
| `ev-002` | Demand evidence: 306,053,377 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/fonttools | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
