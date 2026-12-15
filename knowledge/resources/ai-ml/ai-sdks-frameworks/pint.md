---
schema_version: "2.0.0"
id: "tech:pint"
record_revision: 3
kind: "library"
name: "Pint"
aliases: []
summary: Pint is a Python package to define, operate and manipulate physical quantities, allowing arithmetic operations between them and conversions between units.
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "Pint", github_repo: "hgrecco/pint"}
links:
  official_site: "https://pint.readthedocs.io/"
  documentation: "https://pint.readthedocs.io/en/stable/"
  repository: "https://github.com/hgrecco/pint"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.26.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Physical quantities module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:platformdirs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official hgrecco/pint LICENSE file sets out the license terms for Pint.", source_url: "https://github.com/hgrecco/pint/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official hgrecco/pint repository contains the Pint source code and README documentation.", source_url: "https://github.com/hgrecco/pint", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official hgrecco/pint pyproject.toml describes the Pint package configuration.", source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hgrecco/pint releases page publishes the Pint release history, including the 0.x line."
    source_url: "https://github.com/hgrecco/pint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hgrecco/pint pyproject.toml defines the Pint package configuration."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official hgrecco/pint pyproject.toml lists platformdirs in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official hgrecco/pint pyproject.toml lists dask in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official hgrecco/pint pyproject.toml lists matplotlib in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official hgrecco/pint pyproject.toml lists numpy in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official hgrecco/pint pyproject.toml lists scipy in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official hgrecco/pint pyproject.toml lists xarray in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official hgrecco/pint pyproject.toml lists pytest in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official hgrecco/pint pyproject.toml lists pytest-cov in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official hgrecco/pint pyproject.toml lists docutils in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official hgrecco/pint pyproject.toml lists ipython in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official hgrecco/pint pyproject.toml lists numba in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official hgrecco/pint pyproject.toml lists pygments in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official hgrecco/pint pyproject.toml lists sphinx in its dependency declarations for Pint."
    source_url: "https://github.com/hgrecco/pint/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-019
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/hgrecco/pint). README.rst: ''Pint is a Python package to define, operate and manipulate physical quantities: the product of a numerical value and a unit of measurement. I…'
    source_url: https://github.com/hgrecco/pint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "Pint"
  install_command: "pip install Pint"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: hgrecco
  type: unknown
  url: https://github.com/hgrecco
---

# Pint

## Overview
Physical quantities module.

## When to use
- You are working on a pypi project and need: Physical quantities module.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install Pint
```

## Configuration and usage
See the upstream documentation at https://pint.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists Pint version 0.26.2 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/Pint/json | 2026-12-12 |
| `ev-002` | Demand evidence: 10,412,795 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/pint | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
