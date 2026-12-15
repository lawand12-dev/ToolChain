---
schema_version: "2.0.0"
id: "tech:oracledb"
record_revision: 4
kind: "library"
name: "oracledb"
aliases: []
summary: python-oracledb is an open-source Python extension module allowing Python programs to connect directly to Oracle Database with no extra libraries needed.
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "oracledb", github_repo: "oracle/python-oracledb"}
links:
  official_site: null
  documentation: https://oracle.github.io/python-oracledb
  repository: "https://github.com/oracle/python-oracledb"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "UPL-1.0 OR Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "UPL-1.0 OR Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 26.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.2.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2022-05-25"},{"major":"2","status":"unknown","released_at":"2023-12-19"},{"major":"3","status":"unknown","released_at":"2025-03-03"},{"major":"4","status":"unknown","released_at":"2026-05-04"},{"major":"26","status":"current","released_at":"2026-09-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python interface to Oracle Database."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept UPL-1.0 OR Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:msal
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official oracle/python-oracledb LICENSE.txt at tag v26.2.0 states python-oracledb is dual-licensed under UPL 1.0 or Apache License 2.0.", source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "26.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official oracle/python-oracledb README at v26.2.0 presents python-oracledb as the open-source Python extension module connecting Python programs directly to Oracle Database.", source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/README.md", source_tier: "tier1_official_primary", version_scope: "26.2.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official oracle/python-oracledb release v26.2.0 confirms latest stable version 26.2.0.", source_url: "https://github.com/oracle/python-oracledb/releases/tag/v26.2.0", source_tier: "tier1_official_primary", version_scope: "26.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official oracle/python-oracledb releases page publishes the oracledb release history used for tracked majors, including the 26.x line."
    source_url: "https://github.com/oracle/python-oracledb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official oracle/python-oracledb repository contains the oracledb source code."
    source_url: "https://github.com/oracle/python-oracledb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares cryptography>=3.2.1 as a core dependency."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares anyio under extra \"test\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares numpy under extra \"test\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares pandas under extra \"test\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares pyarrow under extra \"test\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares pytest under extra \"test\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares tox under extra \"test\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares requests>=2.33 under extra \"oci_auth\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares msal under extra \"azure_auth\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official oracle/python-oracledb pyproject.toml at tag v26.2.0 declares boto3 under extra \"aws_config\"."
    source_url: "https://github.com/oracle/python-oracledb/blob/v26.2.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "26.2.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official oracle/python-oracledb releases page lists oracledb releases with their publication dates."
    source_url: "https://github.com/oracle/python-oracledb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: ev-017
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/oracle/python-oracledb). README: ''The python-oracledb driver is the widely used, open-source Python extension module allowing Python programs to connect directly to Orac…'
    source_url: https://github.com/oracle/python-oracledb
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "oracledb"
  install_command: "pip install oracledb"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: oracle
  type: company
  url: https://github.com/oracle
---

# oracledb

## Overview
Python interface to Oracle Database.

## When to use
- You are working on a pypi project and need: Python interface to Oracle Database.

## When to avoid
- Your license policy cannot accept UPL-1.0 OR Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install oracledb
```

## Configuration and usage
See the upstream documentation at http://python-oracledb.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists oracledb version 26.2.0 under license UPL-1.0 OR Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/oracledb/json | 2026-12-12 |
| `ev-002` | Demand evidence: 20,810,776 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/oracledb | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
