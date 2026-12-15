---
schema_version: "2.0.0"
id: "tech:build"
record_revision: 2
kind: "developer_tool"
name: "build"
aliases: []
summary: "A simple, correct Python build frontend."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {pypi_package: "build", github_repo: "pypa/build"}
links:
  official_site: "https://build.pypa.io"
  documentation: "https://github.com/pypa/build/blob/HEAD/README.md"
  repository: "https://github.com/pypa/build"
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
  note: "Listed on the PyPI registry at version 1.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-05-25"}, {major: "1", status: "current", released_at: "2023-09-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A simple, correct Python build frontend."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pyproject-hooks
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:keyring
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:uv
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:virtualenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pypa/build LICENSE file states MIT license terms for build.", source_url: "https://github.com/pypa/build/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pypa/build README presents build: A simple, correct Python build frontend.", source_url: "https://github.com/pypa/build/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official pypa/build releases page publishes the release history used for tracked majors of build."
    source_url: "https://github.com/pypa/build/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pypa/build repository presents build under the pypa account."
    source_url: "https://github.com/pypa/build"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists packaging among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists pyproject-hooks among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists colorama among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists importlib-metadata among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists tomli among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists keyring among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists uv among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pypa/build pyproject.toml at release 1.6.1 lists virtualenv among the dependencies of build."
    source_url: "https://github.com/pypa/build/blob/1.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.1"
    observed_at: "2026-12-15"
  - id: ev-013
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pypa/build). README for pypa/build describes “A simple, correct Python build frontend.” (heading: build); install tokens seen: pip.'
    source_url: https://github.com/pypa/build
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
    - python_package_building
    - pep517_build_frontend
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# build

## Overview
A simple, correct Python build frontend.

## When to use
- You are working on a pypi project and need: A simple, correct Python build frontend.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install build
```

## Configuration and usage
See the upstream documentation at https://build.pypa.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists build version 1.6.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/build/json | 2026-12-12 |
| `ev-002` | Demand evidence: 103,723,071 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/build | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
