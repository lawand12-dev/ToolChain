---
schema_version: "2.0.0"
id: "tech:narwhals"
record_revision: 3
kind: "library"
name: "narwhals"
aliases: []
summary: "Extremely lightweight compatibility layer between dataframe libraries."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "narwhals", github_repo: "narwhals-dev/narwhals"}
links:
  official_site: "https://narwhals-dev.github.io/narwhals/"
  documentation: "https://github.com/narwhals-dev/narwhals/blob/HEAD/README.md"
  repository: "https://github.com/narwhals-dev/narwhals"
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
  note: "Listed on the PyPI registry at version 2.31.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.31.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-02-20"}, {major: "1", status: "unknown", released_at: "2024-07-07"}, {major: "2", status: "current", released_at: "2025-07-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Extremely lightweight compatibility layer between dataframe libraries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:duckdb
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sqlparse
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official narwhals-dev/narwhals LICENSE.md file states MIT license terms for narwhals.", source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official narwhals-dev/narwhals README presents narwhals: Extremely lightweight compatibility layer between dataframe libraries.", source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official narwhals-dev/narwhals release v2.31.0 confirms version 2.31.0 of narwhals.", source_url: "https://github.com/narwhals-dev/narwhals/releases/tag/v2.31.0", source_tier: "tier1_official_primary", version_scope: "2.31.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official narwhals-dev/narwhals releases page publishes the release history used for tracked majors of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official narwhals-dev/narwhals pyproject.toml lists dask among the dependencies of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official narwhals-dev/narwhals pyproject.toml lists duckdb among the dependencies of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official narwhals-dev/narwhals pyproject.toml lists packaging among the dependencies of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official narwhals-dev/narwhals pyproject.toml lists pandas among the dependencies of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official narwhals-dev/narwhals pyproject.toml lists polars among the dependencies of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official narwhals-dev/narwhals pyproject.toml lists pyarrow among the dependencies of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official narwhals-dev/narwhals pyproject.toml lists sqlparse among the dependencies of narwhals."
    source_url: "https://github.com/narwhals-dev/narwhals/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "narwhals"
  install_command: "pip install narwhals"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Marco Gorelli
  type: unknown
---

# narwhals

## Overview
Extremely lightweight compatibility layer between dataframe libraries.

## When to use
- You are working on a pypi project and need: Extremely lightweight compatibility layer between dataframe libraries.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install narwhals
```

## Configuration and usage
See the upstream documentation at https://narwhals-dev.github.io/narwhals/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.31.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists narwhals version 2.31.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/narwhals/json | 2026-12-12 |
| `ev-002` | Demand evidence: 186,404,790 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/narwhals | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
