---
schema_version: "2.0.0"
id: "tech:procrastinate"
record_revision: 3
kind: "library"
name: "procrastinate"
aliases: []
summary: "Postgres-based distributed task processing library."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {pypi_package: "procrastinate", github_repo: "procrastinate-org/procrastinate"}
links:
  official_site: "https://procrastinate.readthedocs.io/"
  documentation: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/README.md"
  repository: "https://github.com/procrastinate-org/procrastinate"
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
  note: "Listed on the PyPI registry at version 3.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.12.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2019-08-15"}, {major: "1", status: "unknown", released_at: "2024-01-13"}, {major: "2", status: "unknown", released_at: "2024-03-10"}, {major: "3", status: "current", released_at: "2025-01-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Postgres-based distributed task processing library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:asgiref
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:croniter
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:psycopg2-binary
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:alembic
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official procrastinate-org/procrastinate LICENSE.md file sets out the license terms for procrastinate.", source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official procrastinate-org/procrastinate repository contains the procrastinate source code and README documentation.", source_url: "https://github.com/procrastinate-org/procrastinate", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official procrastinate-org/procrastinate pyproject.toml describes the procrastinate package configuration.", source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official procrastinate-org/procrastinate releases page publishes the procrastinate release history, including the 3.x line."
    source_url: "https://github.com/procrastinate-org/procrastinate/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists asgiref in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists attrs in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists croniter in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists packaging in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists psycopg in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists python-dateutil in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists psycopg2-binary in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists alembic in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists django in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists sphinx in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official procrastinate-org/procrastinate pyproject.toml lists sqlalchemy in its dependency declarations for procrastinate."
    source_url: "https://github.com/procrastinate-org/procrastinate/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "procrastinate"
  install_command: "pip install procrastinate"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Eric Lemoine, Kai Schlamp
  type: unknown
---

# procrastinate

## Overview
Postgres-based distributed task processing library.

## When to use
- You are working on a pypi project and need: Postgres-based distributed task processing library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install procrastinate
```

## Configuration and usage
See the upstream documentation at https://procrastinate.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists procrastinate version 3.12.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/procrastinate/json | 2026-12-12 |
| `ev-002` | Demand evidence: 4,547,907 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/procrastinate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
