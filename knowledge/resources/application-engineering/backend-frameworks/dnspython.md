---
schema_version: "2.0.0"
id: "tech:dnspython"
record_revision: 3
kind: "library"
name: "dnspython"
aliases: []
summary: "dnspython INTRODUCTION dnspython is a DNS toolkit for Python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "dnspython", github_repo: "rthalley/dnspython"}
links:
  official_site: "https://dnspython.readthedocs.io/en/stable/"
  documentation: "https://github.com/rthalley/dnspython/blob/HEAD/README.md"
  repository: "https://github.com/rthalley/dnspython"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.9.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-07-22"},{"major":"2","status":"current","released_at":"2020-07-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: dnspython INTRODUCTION dnspython is a DNS toolkit for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:hypercorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:h2
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rthalley/dnspython LICENSE file presents the license terms for dnspython.", source_url: "https://github.com/rthalley/dnspython/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rthalley/dnspython README describes dnspython and its usage.", source_url: "https://github.com/rthalley/dnspython/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official rthalley/dnspython release v2.9.2 confirms version 2.9.2 of dnspython.", source_url: "https://github.com/rthalley/dnspython/releases/tag/v2.9.2", source_tier: "tier1_official_primary", version_scope: "2.9.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rthalley/dnspython repository presents the source code and project information for dnspython."
    source_url: "https://github.com/rthalley/dnspython"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists coverage as a dependency, supporting the requires relationship with tech:coverage."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists hypercorn as a dependency, supporting the requires relationship with tech:hypercorn."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists pytest as a dependency, supporting the requires relationship with tech:pytest."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists pytest-cov as a dependency, supporting the requires relationship with tech:pytest-cov."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists ruff as a dependency, supporting the requires relationship with tech:ruff."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists sphinx as a dependency, supporting the requires relationship with tech:sphinx."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists cryptography as a dependency, supporting the requires relationship with tech:cryptography."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists h2 as a dependency, supporting the requires relationship with tech:h2."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official rthalley/dnspython pyproject.toml manifest lists trio as a dependency, supporting the requires relationship with tech:trio."
    source_url: "https://github.com/rthalley/dnspython/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official rthalley/dnspython releases page lists versioned dnspython releases across its history."
    source_url: "https://github.com/rthalley/dnspython/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "dnspython"
  install_command: "pip install dnspython"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Bob Halley
  type: unknown
---

# dnspython

## Overview
dnspython INTRODUCTION dnspython is a DNS toolkit for Python.

## When to use
- You are working on a pypi project and need: dnspython INTRODUCTION dnspython is a DNS toolkit for Python.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install dnspython
```

## Configuration and usage
See the upstream documentation at https://dnspython.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists dnspython version 2.9.2 under license ISC (accessed 2026-12-12). | pypi.org/pypi/dnspython/json | 2026-12-12 |
| `ev-002` | Demand evidence: 335,629,289 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/dnspython | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
