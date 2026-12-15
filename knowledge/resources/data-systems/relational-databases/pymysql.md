---
schema_version: "2.0.0"
id: "tech:pymysql"
record_revision: 3
kind: "library"
name: "PyMySQL"
aliases: []
summary: PyMySQL is a pure-Python MySQL and MariaDB client library based on PEP 249.
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "pymysql", github_repo: "PyMySQL/PyMySQL"}
links:
  official_site: "https://pymysql.readthedocs.io/"
  documentation: "https://pymysql.readthedocs.io/en/latest/"
  repository: "https://github.com/PyMySQL/PyMySQL"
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
  note: "Listed on the PyPI registry at version 1.2.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.4", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2009-06-16"}, {major: "1", status: "current", released_at: "2021-01-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure Python MySQL Driver."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pynacl
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PyMySQL connects Python applications to MySQL and MariaDB servers."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official PyMySQL/PyMySQL LICENSE at HEAD states MIT terms for PyMySQL.", source_url: "https://raw.githubusercontent.com/PyMySQL/PyMySQL/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official PyMySQL/PyMySQL release v1.2.4 confirms PyMySQL version 1.2.4.", source_url: "https://github.com/PyMySQL/PyMySQL/releases/tag/v1.2.4", source_tier: "tier1_official_primary", version_scope: "1.2.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official PyMySQL/PyMySQL pyproject.toml manifest at HEAD identifies the pymysql package.", source_url: "https://raw.githubusercontent.com/PyMySQL/PyMySQL/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official PyMySQL/PyMySQL releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/PyMySQL/PyMySQL/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PyMySQL/PyMySQL repository is published under the PyMySQL GitHub account and hosts the PyMySQL source."
    source_url: "https://github.com/PyMySQL/PyMySQL"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official PyMySQL/PyMySQL pyproject.toml manifest at HEAD lists cryptography for the pymysql package."
    source_url: "https://raw.githubusercontent.com/PyMySQL/PyMySQL/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official PyMySQL/PyMySQL pyproject.toml manifest at HEAD lists PyNaCl for the pymysql package."
    source_url: "https://raw.githubusercontent.com/PyMySQL/PyMySQL/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/PyMySQL/PyMySQL). README: ''This package contains a pure-Python MySQL and MariaDB client library, based on PEP 249.'''
    source_url: https://github.com/PyMySQL/PyMySQL
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official MySQL site presents MySQL as a relational database server."
    source_url: "https://www.mysql.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pymysql"
  install_command: "pip install pymysql"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: PyMySQL
  type: company
  url: https://github.com/PyMySQL
---

# PyMySQL

## Overview
Pure Python MySQL Driver.

## When to use
- You are working on a pypi project and need: Pure Python MySQL Driver.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pymysql
```

## Configuration and usage
See the upstream documentation at https://pymysql.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.2.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pymysql version 1.2.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pymysql/json | 2026-12-12 |
| `ev-002` | Demand evidence: 84,873,581 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pymysql | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
