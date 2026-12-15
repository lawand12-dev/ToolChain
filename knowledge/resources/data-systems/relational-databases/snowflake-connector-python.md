---
schema_version: "2.0.0"
id: "tech:snowflake-connector-python"
record_revision: 3
kind: "library"
name: "snowflake-connector-python"
aliases: []
summary: The Snowflake Connector for Python conforms to the Python DB API 2.0 specification and provides an interface for developing Python applications that can connect to Snowflake.
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "snowflake-connector-python", github_repo: "snowflakedb/drivers"}
links:
  official_site: null
  documentation: "https://github.com/snowflakedb/drivers/blob/HEAD/python/README.md"
  repository: "https://github.com/snowflakedb/drivers"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.4.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-08-31"},{"major":"2","status":"eol","released_at":"2019-09-30","snapshot_path":"knowledge/versions/tech-snowflake-connector-python/2.md","migration_url":"https://pypi.org/pypi/snowflake-connector-python/json"},{"major":"3","status":"unknown","released_at":"2023-01-27"},{"major":"4","status":"unknown","released_at":"2025-10-09"},{"major":"5","status":"current","released_at":"2026-10-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Snowflake DB driver for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cryptography
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:protobuf
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pytz
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:tomlkit
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:pandas
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:arrow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:snowflake
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official snowflakedb/drivers LICENSE file presents the license terms for snowflake-connector-python.", source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official snowflakedb/drivers README describes snowflake-connector-python and its usage.", source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official snowflakedb/drivers releases page publishes versioned snowflake-connector-python releases.", source_url: "https://github.com/snowflakedb/drivers/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official snowflakedb/drivers releases page publishes the 5.x release history for snowflake-connector-python."
    source_url: "https://github.com/snowflakedb/drivers/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official snowflakedb/drivers repository presents the source code and project information for snowflake-connector-python."
    source_url: "https://github.com/snowflakedb/drivers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official snowflakedb/drivers python/pyproject.toml manifest lists cryptography as a dependency, supporting the requires relationship with tech:cryptography."
    source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official snowflakedb/drivers python/pyproject.toml manifest lists protobuf as a dependency, supporting the requires relationship with tech:protobuf."
    source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official snowflakedb/drivers python/pyproject.toml manifest lists pytz as a dependency, supporting the requires relationship with tech:pytz."
    source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official snowflakedb/drivers python/pyproject.toml manifest lists tomlkit as a dependency, supporting the requires relationship with tech:tomlkit."
    source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official snowflakedb/drivers python/pyproject.toml manifest lists pandas as a dependency, supporting the integrates_with relationship with tech:pandas."
    source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official snowflakedb/drivers python/pyproject.toml manifest lists arrow as a dependency, supporting the integrates_with relationship with tech:arrow."
    source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official snowflakedb/drivers python/pyproject.toml manifest lists snowflake as a dependency, supporting the integrates_with relationship with tech:snowflake."
    source_url: "https://github.com/snowflakedb/drivers/blob/HEAD/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official snowflakedb/drivers releases page lists versioned snowflake-connector-python releases across its history."
    source_url: "https://github.com/snowflakedb/drivers/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-014
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/snowflakedb/drivers). README at python/README.md: ''This package includes the Snowflake Connector for Python, which conforms to the Python DB API 2.0 specification.'' and…'
    source_url: https://github.com/snowflakedb/drivers
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "snowflake-connector-python"
  install_command: "pip install snowflake-connector-python"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: snowflakedb
  type: company
  url: https://github.com/snowflakedb
---

# snowflake-connector-python

## Overview
Snowflake DB driver for Python.

## When to use
- You are working on a pypi project and need: Snowflake DB driver for Python.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install snowflake-connector-python
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists snowflake-connector-python version 5.4.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/snowflake-connector-python/json | 2026-12-12 |
| `ev-002` | Demand evidence: 106,654,455 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/snowflake-connector-python | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
