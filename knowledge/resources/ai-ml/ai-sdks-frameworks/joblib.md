---
schema_version: "2.0.0"
id: "tech:joblib"
record_revision: 3
kind: "library"
name: "joblib"
aliases: []
summary: "Lightweight pipelining with Python functions."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "joblib", github_repo: "joblib/joblib"}
links:
  official_site: "https://joblib.readthedocs.io"
  documentation: "https://joblib.readthedocs.io/en/latest/"
  repository: "https://github.com/joblib/joblib"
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
  note: "Listed on the PyPI registry at version 1.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-12-28"}, {major: "1", status: "current", released_at: "2020-12-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Lightweight pipelining with Python functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:lz4
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:threadpoolctl
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official joblib/joblib LICENSE.txt file sets out the license terms for joblib.", source_url: "https://github.com/joblib/joblib/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official joblib/joblib repository contains the joblib source code and README documentation.", source_url: "https://github.com/joblib/joblib", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official joblib/joblib pyproject.toml describes the joblib package configuration.", source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official joblib/joblib releases page publishes the joblib release history, including the 1.x line."
    source_url: "https://github.com/joblib/joblib/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official joblib/joblib pyproject.toml defines the joblib package configuration."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official joblib/joblib pyproject.toml lists cloudpickle in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official joblib/joblib pyproject.toml lists lz4 in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official joblib/joblib pyproject.toml lists numpy in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official joblib/joblib pyproject.toml lists pytest in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official joblib/joblib pyproject.toml lists pytest-asyncio in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official joblib/joblib pyproject.toml lists pytest-cov in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official joblib/joblib pyproject.toml lists pytest-timeout in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official joblib/joblib pyproject.toml lists threadpoolctl in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official joblib/joblib pyproject.toml lists matplotlib in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official joblib/joblib pyproject.toml lists pandas in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official joblib/joblib pyproject.toml lists psutil in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official joblib/joblib pyproject.toml lists sphinx in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official joblib/joblib pyproject.toml lists tqdm in its dependency declarations for joblib."
    source_url: "https://github.com/joblib/joblib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "joblib"
  install_command: "pip install joblib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: joblib
  type: company
  url: https://github.com/joblib
---

# joblib

## Overview
Lightweight pipelining with Python functions.

## When to use
- You are working on a pypi project and need: Lightweight pipelining with Python functions.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install joblib
```

## Configuration and usage
See the upstream documentation at https://joblib.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists joblib version 1.6.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/joblib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 218,164,724 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/joblib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
