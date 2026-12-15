---
schema_version: "2.0.0"
id: "tech:beartype"
record_revision: 3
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
  documentation: "https://beartype.readthedocs.io/en/latest/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official LICENSE file in the beartype/beartype repository states the license terms governing beartype.", source_url: "https://github.com/beartype/beartype/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.23.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official beartype/beartype README documents beartype installation, usage, and project features.", source_url: "https://github.com/beartype/beartype/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the beartype/beartype repository defines the beartype package build and metadata for version 0.23.1.", source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.23.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official beartype/beartype releases page publishes the 0.x release history used for tracked majors of beartype."
    source_url: "https://github.com/beartype/beartype/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official beartype/beartype repository presents the beartype source code, documentation, and project history."
    source_url: "https://github.com/beartype/beartype"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists celery as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists click as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists coverage as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists fastmcp as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists jax as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists langchain as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists mypy as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists numba as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists numpy as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists polars as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists pygments as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists pytest as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists rich-click as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists setuptools as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists sphinx as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists sqlalchemy as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists torch as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists tox as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists typer as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official pyproject.toml manifest in the beartype/beartype repository lists xarray as a beartype dependency."
    source_url: "https://github.com/beartype/beartype/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
