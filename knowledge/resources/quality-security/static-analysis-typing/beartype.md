---
schema_version: "2.0.0"
id: "tech:beartype"
record_revision: 2
kind: "library"
name: "beartype"
aliases: []
summary: "Unbearably fast near-real-time pure-Python runtime-static type-checker."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {pypi_package: "beartype", github_repo: "beartype/beartype"}
links:
  official_site: "https://beartype.readthedocs.io"
  documentation: null
  repository: "https://github.com/beartype/beartype"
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
  note: "Listed on the PyPI registry at version 0.23.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.23.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-05-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Unbearably fast near-real-time pure-Python runtime-static type-checker."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:celery
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:fastmcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jax
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:langchain
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:rich-click
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists beartype version 0.23.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/beartype/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.23.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 135,406,864 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/beartype", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms beartype module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/beartype/json","source_tier":"tier2_registry_advisory","version_scope":"0.23.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:beartype: versions.tracked_majors (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:beartype: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/beartype/beartype).'
    source_url: https://github.com/beartype/beartype
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:celery for tech:beartype: PyPI requires_dist of beartype@0.23.1: celery; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:click for tech:beartype: PyPI requires_dist of beartype@0.23.1: click; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:beartype: PyPI requires_dist of beartype@0.23.1: coverage>=5.5; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:fastmcp for tech:beartype: PyPI requires_dist of beartype@0.23.1: fastmcp>=4.0.0; python_version < "3.16.0" and extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jax for tech:beartype: PyPI requires_dist of beartype@0.23.1: jax[cpu]; (sys_platform == "linux" and python_version < "3.15.0") and extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:langchain for tech:beartype: PyPI requires_dist of beartype: langchain (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:beartype: PyPI requires_dist of beartype@0.23.1: mypy>=0.800; platform_python_implementation != "PyPy" and extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:beartype: PyPI requires_dist of beartype@0.23.1: numba; python_version < "3.15.0" and extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:beartype: PyPI requires_dist of beartype: numpy (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:beartype: PyPI requires_dist of beartype@0.23.1: polars; python_version < "3.15.0" and extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:beartype: PyPI requires_dist of beartype@0.23.1: pygments; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:beartype: PyPI requires_dist of beartype@0.23.1: pytest>=6.2.0; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:rich-click for tech:beartype: PyPI requires_dist of beartype@0.23.1: rich-click; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:beartype: PyPI requires_dist of beartype@0.23.1: setuptools; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:beartype: PyPI requires_dist of beartype@0.23.1: sphinx<6.0.0,>=4.2.0; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:beartype: PyPI requires_dist of beartype@0.23.1: sqlalchemy[asyncio]; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:beartype: PyPI requires_dist of beartype@0.23.1: torch; (sys_platform == "linux" and python_version < "3.15.0") and extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:tox for tech:beartype: PyPI requires_dist of beartype@0.23.1: tox>=3.20.1; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:beartype: PyPI requires_dist of beartype@0.23.1: typer; extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:xarray for tech:beartype: PyPI requires_dist of beartype@0.23.1: xarray; python_version < "3.15.0" and extra == "dev" (source: https://pypi.org/pypi/beartype/json).'
    source_url: https://pypi.org/pypi/beartype/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "beartype"
  install_command: "pip install beartype"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: beartype
  type: company
  url: https://github.com/beartype
---

# beartype

## Overview
Unbearably fast near-real-time pure-Python runtime-static type-checker.

## When to use
- You are working on a pypi project and need: Unbearably fast near-real-time pure-Python runtime-static type-checker.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install beartype
```

## Configuration and usage
See the upstream documentation at https://beartype.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.23.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists beartype version 0.23.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/beartype/json | 2026-12-12 |
| `ev-002` | Demand evidence: 135,406,864 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/beartype | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
