---
schema_version: "2.0.0"
id: "tech:hatchling"
record_revision: 2
kind: "developer_tool"
name: "hatchling"
aliases: []
summary: "Modern, extensible Python build backend."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {pypi_package: "hatchling", github_repo: "pypa/hatch"}
links:
  official_site: "https://hatch.pypa.io/latest/"
  documentation: null
  repository: "https://github.com/pypa/hatch"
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
  note: "Listed on the PyPI registry at version 1.33.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.33.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-01-09"}, {major: "1", status: "current", released_at: "2022-05-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern, extensible Python build backend."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:setuptools", relation: "alternative_to", status: "conditional", conditions: "Hatchling is a modern extensible Python build backend, while Setuptools is a Python build backend with support for C and C++ extension modules.", evidence_ids: ["ev-001"]}
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pathspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists hatchling version 1.33.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/hatchling/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.33.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 430,153,364 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/hatchling", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:hatchling: versions.tracked_majors (source: https://pypi.org/pypi/hatchling/json).'
    source_url: https://pypi.org/pypi/hatchling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hatchling: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pypa/hatch).'
    source_url: https://github.com/pypa/hatch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:hatchling: PyPI requires_dist of hatchling@1.33.0: packaging>=24.2 (source: https://pypi.org/pypi/hatchling/json).'
    source_url: https://pypi.org/pypi/hatchling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pathspec for tech:hatchling: PyPI requires_dist of hatchling@1.33.0: pathspec>=0.10.1 (source: https://pypi.org/pypi/hatchling/json).'
    source_url: https://pypi.org/pypi/hatchling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:hatchling: PyPI requires_dist of hatchling@1.33.0: tomli>=1.2.2; python_version < "3.11" (source: https://pypi.org/pypi/hatchling/json).'
    source_url: https://pypi.org/pypi/hatchling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tomlkit for tech:hatchling: PyPI requires_dist of hatchling@1.33.0: tomlkit>=0.11.1 (source: https://pypi.org/pypi/hatchling/json).'
    source_url: https://pypi.org/pypi/hatchling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pypa/hatch). README for pypa/hatch describes “Modern, extensible Python build backend.” (heading: Hatch); install tokens seen: pip.'
    source_url: https://github.com/pypa/hatch
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pypa
  type: company
  url: https://github.com/pypa
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - python_build_backend
    - pep517_package_building
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# hatchling

## Overview
Modern, extensible Python build backend.

## When to use
- You are working on a pypi project and need: Modern, extensible Python build backend.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install hatchling
```

## Configuration and usage
See the upstream documentation at https://hatch.pypa.io/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.33.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists hatchling version 1.33.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/hatchling/json | 2026-12-12 |
| `ev-002` | Demand evidence: 430,153,364 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/hatchling | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
