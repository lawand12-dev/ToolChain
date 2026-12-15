---
schema_version: "2.0.0"
id: "tech:fonttools"
record_revision: 3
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
  documentation: "https://github.com/fonttools/fonttools/blob/HEAD/README.rst"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official fonttools/fonttools LICENSE file presents the license terms for fonttools.", source_url: "https://github.com/fonttools/fonttools/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fonttools/fonttools README describes fonttools and its usage.", source_url: "https://github.com/fonttools/fonttools/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official fonttools/fonttools LICENSE file text identifies the license terms for fonttools.", source_url: "https://github.com/fonttools/fonttools/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: README: 'The project has an MIT open-source license'; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/fonttools/fonttools", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official fonttools/fonttools release 4.69.1 confirms version 4.69.1 of fonttools.", source_url: "https://github.com/fonttools/fonttools/releases/tag/4.69.1", source_tier: "tier1_official_primary", version_scope: "4.69.1", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official fonttools/fonttools releases page publishes the 4.x release history for fonttools."
    source_url: "https://github.com/fonttools/fonttools/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official fonttools/fonttools setup.py manifest lists scipy as a dependency, supporting the requires relationship with tech:scipy."
    source_url: "https://github.com/fonttools/fonttools/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official fonttools/fonttools setup.py manifest lists lxml as a dependency, supporting the requires relationship with tech:lxml."
    source_url: "https://github.com/fonttools/fonttools/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official fonttools/fonttools setup.py manifest lists brotli as a dependency, supporting the requires relationship with tech:brotli."
    source_url: "https://github.com/fonttools/fonttools/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official fonttools/fonttools setup.py manifest lists lz4 as a dependency, supporting the requires relationship with tech:lz4."
    source_url: "https://github.com/fonttools/fonttools/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official fonttools/fonttools setup.py manifest lists matplotlib as a dependency, supporting the requires relationship with tech:matplotlib."
    source_url: "https://github.com/fonttools/fonttools/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official fonttools/fonttools setup.py manifest lists sympy as a dependency, supporting the requires relationship with tech:sympy."
    source_url: "https://github.com/fonttools/fonttools/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official fonttools/fonttools releases page lists versioned fonttools releases across its history."
    source_url: "https://github.com/fonttools/fonttools/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
