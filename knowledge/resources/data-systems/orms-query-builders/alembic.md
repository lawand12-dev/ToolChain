---
schema_version: "2.0.0"
id: "tech:alembic"
record_revision: 4
kind: "developer_tool"
name: "Alembic"
aliases: []
summary: "Lightweight database migration tool for SQLAlchemy applications."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: [open-source]
external_ids: {pypi_package: "alembic", github_repo: "sqlalchemy/alembic"}
links:
  official_site: "https://alembic.sqlalchemy.org/en/latest/"
  documentation: "https://github.com/sqlalchemy/alembic/blob/HEAD/README.rst"
  repository: "https://github.com/sqlalchemy/alembic"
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
  note: "Listed on the PyPI registry at version 1.20.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.20.1", lts: null, tracked_majors: [{"major": "1", "status": "current", "released_at": "2018-07-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Lightweight database migration tool for SQLAlchemy applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:mako
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sqlalchemy/alembic pyproject.toml lists alembic under the MIT license.", source_url: "https://github.com/sqlalchemy/alembic/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Alembic documentation describes Alembic as a lightweight database migration tool for use with the SQLAlchemy toolkit.", source_url: "https://alembic.sqlalchemy.org/en/latest/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sqlalchemy/alembic releases page publishes the 1.x release history used for tracked majors.", source_url: "https://github.com/sqlalchemy/alembic/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sqlalchemy/alembic repository contains the alembic source and documentation."
    source_url: "https://github.com/sqlalchemy/alembic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sqlalchemy/alembic pyproject.toml lists SQLAlchemy>=2.0 as a dependency of alembic."
    source_url: "https://github.com/sqlalchemy/alembic/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sqlalchemy/alembic pyproject.toml lists Mako as a dependency of alembic."
    source_url: "https://github.com/sqlalchemy/alembic/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sqlalchemy/alembic pyproject.toml lists tomli;python_version<'3.11' as a dependency of alembic."
    source_url: "https://github.com/sqlalchemy/alembic/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/sqlalchemy/alembic). README for sqlalchemy/alembic describes “Lightweight database migration tool for SQLAlchemy applications.”; install tokens seen: pip; config f…'
    source_url: https://github.com/sqlalchemy/alembic
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: sqlalchemy
  type: company
  url: https://github.com/sqlalchemy
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - database_migrations
    - migration_revision_generation
    - schema_change_rollout
  config_files:
    - alembic.ini
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# Alembic

## Overview
Lightweight database migration tool for SQLAlchemy applications.

## When to use
- You are working on a pypi project and need: Lightweight database migration tool for SQLAlchemy applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install alembic
```

## Configuration and usage
See the upstream documentation at https://alembic.sqlalchemy.org/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.20.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists alembic version 1.20.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/alembic/json | 2026-12-12 |
| `ev-002` | Demand evidence: 253,231,104 PyPI downloads last month (pypistats.org). | pypistats.org/packages/alembic | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
