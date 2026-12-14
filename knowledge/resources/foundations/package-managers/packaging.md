---
schema_version: "2.0.0"
id: "tech:packaging"
record_revision: 2
kind: "library"
name: "packaging"
aliases: []
summary: "Core utilities for PyPA projects: versions, requirements, specifiers and markers."
primary_category: "foundations"
subcategory: "package-managers"
tags: [open-source]
external_ids: {pypi_package: "packaging", github_repo: "pypa/packaging"}
links:
  official_site: "https://packaging.pypa.io/"
  documentation: null
  repository: "https://github.com/pypa/packaging"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0 OR BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 OR BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 26.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.4","lts":null,"tracked_majors":[{"major":"14","status":"eol","released_at":"2014-09-05"},{"major":"15","status":"eol","released_at":"2015-01-03","snapshot_path":"knowledge/versions/tech-packaging/15.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"16","status":"eol","released_at":"2016-01-19","snapshot_path":"knowledge/versions/tech-packaging/16.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"17","status":"eol","released_at":"2018-02-28","snapshot_path":"knowledge/versions/tech-packaging/17.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"18","status":"eol","released_at":"2018-09-26","snapshot_path":"knowledge/versions/tech-packaging/18.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"19","status":"eol","released_at":"2019-01-20","snapshot_path":"knowledge/versions/tech-packaging/19.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"20","status":"eol","released_at":"2020-01-06","snapshot_path":"knowledge/versions/tech-packaging/20.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"21","status":"eol","released_at":"2021-07-03","snapshot_path":"knowledge/versions/tech-packaging/21.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"22","status":"eol","released_at":"2022-12-07","snapshot_path":"knowledge/versions/tech-packaging/22.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"23","status":"eol","released_at":"2023-01-08","snapshot_path":"knowledge/versions/tech-packaging/23.md","migration_url":"https://pypi.org/pypi/packaging/json"},{"major":"24","status":"unknown","released_at":"2024-03-10"},{"major":"25","status":"unknown","released_at":"2025-04-19"},{"major":"26","status":"current","released_at":"2026-01-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Core utilities for PyPA projects: versions, requirements, specifiers and markers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 OR BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Packaging provides reusable core utilities implementing Python packaging interoperability specifications such as PEP 440.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists packaging version 26.4 under license Apache-2.0 OR BSD-2-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/packaging/json", "source_tier": "tier2_registry_advisory", "version_scope": "26.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,116,655,977 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/packaging", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:python documented: Packaging provides reusable core utilities implementing Python packaging interoperability specifications such as PEP 440.", "source_url": "https://packaging.pypa.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms packaging module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/packaging/json","source_tier":"tier2_registry_advisory","version_scope":"26.4","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:packaging: versions.tracked_majors (source: https://pypi.org/pypi/packaging/json).'
    source_url: https://pypi.org/pypi/packaging/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:packaging: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pypa/packaging).'
    source_url: https://github.com/pypa/packaging
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/packaging/json). pypi releases: major 14 last published 2014-12-18; major 16 first published 2016-01-19; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/packaging/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "packaging"
  install_command: "pip install packaging"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pypa
  type: company
  url: https://github.com/pypa
---

# packaging

## Overview
Core utilities for PyPA projects: versions, requirements, specifiers and markers.

## When to use
- You are working on a pypi project and need: Core utilities for PyPA projects: versions, requirements, specifiers and markers.

## When to avoid
- Your license policy cannot accept Apache-2.0 OR BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install packaging
```

## Configuration and usage
See the upstream documentation at https://packaging.pypa.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists packaging version 26.4 under license Apache-2.0 OR BSD-2-Clause (accessed 2026-12-12). | pypi.org/pypi/packaging/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,116,655,977 PyPI downloads last month (pypistats.org). | pypistats.org/packages/packaging | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
