---
schema_version: "2.0.0"
id: "tech:poetry-core"
record_revision: 2
kind: "library"
name: "poetry-core"
aliases: []
summary: poetry-core is a lightweight, fully compliant PEP 517 build backend for Poetry-managed projects, letting PEP 517 frontends such as pip build them without Poetry itself.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {pypi_package: "poetry-core", github_repo: "python-poetry/poetry"}
links:
  official_site: null
  documentation: https://python-poetry.org
  repository: https://github.com/python-poetry/poetry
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
  note: "Listed on the PyPI registry at version 2.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2020-09-30"}, {major: "2", status: "current", released_at: "2025-01-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Poetry PEP 517 Build Backend."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:poetry
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists poetry-core version 2.5.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/poetry-core/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.5.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 83,314,674 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/poetry-core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms poetry-core module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/poetry-core/json","source_tier":"tier2_registry_advisory","version_scope":"2.5.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:poetry-core: links.repository (source: https://github.com/python-poetry/poetry).'
    source_url: https://github.com/python-poetry/poetry
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:poetry-core: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/poetry-core/json).'
    source_url: https://pypi.org/pypi/poetry-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:poetry for tech:poetry-core: README heading ''# Poetry Core'' + ''A [PEP 517] build backend implementation developed for [Poetry]. This project is intended to be a lightweight, fully compliant, self-contained…'
    source_url: https://raw.githubusercontent.com/python-poetry/poetry-core/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pypi.org/project/poetry-core/). Registry channel=registry (PyPI package page for poetry-core; spec.package_name matches): ''A PEP 517 build backend implementation developed for Poet…'
    source_url: https://pypi.org/project/poetry-core/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "poetry-core"
  install_command: "pip install poetry-core"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Arun Babu Neelicattu
  type: unknown
---

# poetry-core

## Overview
Poetry PEP 517 Build Backend.

## When to use
- You are working on a pypi project and need: Poetry PEP 517 Build Backend.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install poetry-core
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
- Latest stable recorded at creation: 2.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists poetry-core version 2.5.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/poetry-core/json | 2026-12-12 |
| `ev-002` | Demand evidence: 83,314,674 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/poetry-core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
