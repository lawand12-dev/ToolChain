---
schema_version: "2.0.0"
id: "tech:cattrs"
record_revision: 3
kind: "library"
name: "cattrs"
aliases: []
summary: "Composable complex class support for attrs and dataclasses."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "cattrs", github_repo: "python-attrs/cattrs"}
links:
  official_site: "https://catt.rs/en/stable/"
  documentation: https://catt.rs
  repository: "https://github.com/python-attrs/cattrs"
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
  note: "Listed on the PyPI registry at version 26.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.2.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-12-11"},{"major":"1","status":"eol","released_at":"2020-01-03","snapshot_path":"knowledge/versions/tech-cattrs/1.md","migration_url":"https://pypi.org/pypi/cattrs/json"},{"major":"22","status":"eol","released_at":"2022-04-03","snapshot_path":"knowledge/versions/tech-cattrs/22.md","migration_url":"https://pypi.org/pypi/cattrs/json"},{"major":"23","status":"eol","released_at":"2023-05-30","snapshot_path":"knowledge/versions/tech-cattrs/23.md","migration_url":"https://pypi.org/pypi/cattrs/json"},{"major":"24","status":"unknown","released_at":"2024-08-28"},{"major":"25","status":"unknown","released_at":"2025-05-31"},{"major":"26","status":"current","released_at":"2026-02-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Composable complex class support for attrs and dataclasses."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cbor2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ujson
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-attrs/cattrs LICENSE at tag v26.2.1 states cattrs is distributed under MIT terms.", source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "26.2.1", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 35,460,058 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/cattrs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official python-attrs/cattrs release v26.2.1 confirms latest stable version 26.2.1.", source_url: "https://github.com/python-attrs/cattrs/releases/tag/v26.2.1", source_tier: "tier1_official_primary", version_scope: "26.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-attrs/cattrs releases page publishes the cattrs release history used for tracked majors, including the 26.x line."
    source_url: "https://github.com/python-attrs/cattrs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-attrs/cattrs repository contains the cattrs source code."
    source_url: "https://github.com/python-attrs/cattrs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares attrs>=25.4.0 as a core dependency."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares pymongo>=4.4.0 under extra \"bson\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares cbor2>=5.4.6 under extra \"cbor2\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares msgpack>=1.0.5 under extra \"msgpack\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares orjson>=3.11.3; implementation_name == \"cpython\" under extra \"orjson\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares PyYAML>=6.0 under extra \"pyyaml\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares tomlkit>=0.11.8 under extra \"tomlkit\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares tomli-w>=1.1.0 under extra \"tomllib\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares tomli>=1.1.0; python_version < '3.11' under extra \"tomllib\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official python-attrs/cattrs pyproject.toml at tag v26.2.1 declares ujson>=5.10.0 under extra \"ujson\"."
    source_url: "https://github.com/python-attrs/cattrs/blob/v26.2.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official python-attrs/cattrs releases page lists cattrs releases with their publication dates."
    source_url: "https://github.com/python-attrs/cattrs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cattrs"
  install_command: "pip install cattrs"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-attrs
  type: company
  url: https://github.com/python-attrs
---

# cattrs

## Overview
Composable complex class support for attrs and dataclasses.

## When to use
- You are working on a pypi project and need: Composable complex class support for attrs and dataclasses.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cattrs
```

## Configuration and usage
See the upstream documentation at https://catt.rs/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cattrs version 26.2.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/cattrs/json | 2026-12-12 |
| `ev-002` | Demand evidence: 35,460,058 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/cattrs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
