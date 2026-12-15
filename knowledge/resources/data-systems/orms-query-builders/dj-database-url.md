---
schema_version: "2.0.0"
id: "tech:dj-database-url"
record_revision: 3
kind: "library"
name: "dj-database-url"
aliases: []
summary: "Use Database URLs in your Django Application."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: ["open-source"]
external_ids: {pypi_package: "dj-database-url", github_repo: "jazzband/dj-database-url"}
links:
  official_site: "https://jazzband.co/projects/dj-database-url"
  documentation: https://pypi.org/project/dj-database-url/
  repository: "https://github.com/jazzband/dj-database-url"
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
  note: "Listed on the PyPI registry at version 3.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-04-30"},{"major":"1","status":"eol","released_at":"2022-07-29","snapshot_path":"knowledge/versions/tech-dj-database-url/1.md","migration_url":"https://pypi.org/pypi/dj-database-url/json"},{"major":"2","status":"unknown","released_at":"2023-04-27"},{"major":"3","status":"current","released_at":"2025-06-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Use Database URLs in your Django Application."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "dj-database-url is a Python utility for using database URLs in Django applications."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:sqlalchemy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "dj-database-url parses DATABASE_URL-style strings for Django settings, while SQLAlchemy connects Python applications to databases through engine URLs."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jazzband/dj-database-url LICENSE file states the BSD-3-Clause license terms for dj-database-url.", source_url: "https://raw.githubusercontent.com/jazzband/dj-database-url/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jazzband/dj-database-url README presents the dj-database-url project.", source_url: "https://raw.githubusercontent.com/jazzband/dj-database-url/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jazzband/dj-database-url release v3.1.2 confirms dj-database-url version 3.1.2.", source_url: "https://github.com/jazzband/dj-database-url/releases/tag/v3.1.2", source_tier: "tier1_official_primary", version_scope: "3.1.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jazzband/dj-database-url repository contains the dj-database-url source code and project files."
    source_url: "https://github.com/jazzband/dj-database-url"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jazzband/dj-database-url repository presents the dj-database-url project and its source code."
    source_url: "https://github.com/jazzband/dj-database-url"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dj-database-url pyproject.toml lists django>=4.2 among its dependencies."
    source_url: "https://raw.githubusercontent.com/jazzband/dj-database-url/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jazzband/dj-database-url releases page lists versioned releases of dj-database-url."
    source_url: "https://github.com/jazzband/dj-database-url/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python/cpython repository presents Python."
    source_url: "https://github.com/python/cpython"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official sqlalchemy/sqlalchemy repository presents SQLAlchemy."
    source_url: "https://github.com/sqlalchemy/sqlalchemy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "dj-database-url"
  install_command: "pip install dj-database-url"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jazzband community
  type: unknown
---

# dj-database-url

## Overview
Use Database URLs in your Django Application.

## When to use
- You are working on a pypi project and need: Use Database URLs in your Django Application.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install dj-database-url
```

## Configuration and usage
See the upstream documentation at https://jazzband.co/projects/dj-database-url; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists dj-database-url version 3.1.2 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/dj-database-url/json | 2026-12-12 |
| `ev-002` | Demand evidence: 9,708,502 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/dj-database-url | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
