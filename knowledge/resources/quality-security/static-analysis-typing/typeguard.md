---
schema_version: "2.0.0"
id: "tech:typeguard"
record_revision: 2
kind: "library"
name: "typeguard"
aliases: []
summary: typeguard provides run-time type checking for Python functions defined with PEP 484 type annotations, usable with static type checkers as an additional layer of type safety.
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {pypi_package: "typeguard", github_repo: "agronholm/typeguard"}
links:
  official_site: "https://typeguard.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/agronholm/typeguard"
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
  note: "Listed on the PyPI registry at version 4.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.7.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-12-29"},{"major":"2","status":"eol","released_at":"2016-12-10","snapshot_path":"knowledge/versions/tech-typeguard/2.md","migration_url":"https://pypi.org/pypi/typeguard/json"},{"major":"3","status":"unknown","released_at":"2023-03-14"},{"major":"4","status":"current","released_at":"2023-05-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Run-time type checker for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists typeguard version 4.7.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/typeguard/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 76,343,637 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/typeguard", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms typeguard module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/typeguard/json","source_tier":"tier2_registry_advisory","version_scope":"4.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:typeguard: versions.tracked_majors (source: https://pypi.org/pypi/typeguard/json).'
    source_url: https://pypi.org/pypi/typeguard/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:typeguard: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/agronholm/typeguard).'
    source_url: https://github.com/agronholm/typeguard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/typeguard/json). pypi releases: major 1 last published 2016-09-14; major 3 first published 2023-01-09; zero publishes since || pypi releases: major 2…'
    source_url: https://pypi.org/pypi/typeguard/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:typeguard: PyPI heading ''# typeguard 4.7.0'' + tagline ''Run-time type checker for Python'' (source: https://pypi.org/project/typeguard/).'
    source_url: https://pypi.org/project/typeguard/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/agronholm/typeguard). README.rst: ''This library provides run-time type checking for functions defined with PEP 484 argument (and return) type annotations''; ''It can be us…'
    source_url: https://github.com/agronholm/typeguard
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "typeguard"
  install_command: "pip install typeguard"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: agronholm
  type: unknown
  url: https://github.com/agronholm
---

# typeguard

## Overview
Run-time type checker for Python.

## When to use
- You are working on a pypi project and need: Run-time type checker for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install typeguard
```

## Configuration and usage
See the upstream documentation at https://typeguard.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists typeguard version 4.7.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/typeguard/json | 2026-12-12 |
| `ev-002` | Demand evidence: 76,343,637 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/typeguard | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
