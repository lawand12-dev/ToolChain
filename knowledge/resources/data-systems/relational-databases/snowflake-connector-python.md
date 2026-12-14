---
schema_version: "2.0.0"
id: "tech:snowflake-connector-python"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists snowflake-connector-python version 5.4.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/snowflake-connector-python/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 106,654,455 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/snowflake-connector-python", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms snowflake-connector-python module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/snowflake-connector-python/json","source_tier":"tier2_registry_advisory","version_scope":"5.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:snowflake-connector-python: versions.tracked_majors (source: https://pypi.org/pypi/snowflake-connector-python/json).'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:snowflake-connector-python: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/snowflakedb/drivers).'
    source_url: https://github.com/snowflakedb/drivers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:snowflake-connector-python: PyPI requires_dist of snowflake-connector-python@5.4.0: cryptography>=46.0.5 (source: https://pypi.org/pypi/snowflake-connector-python/json).'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:snowflake-connector-python: PyPI requires_dist of snowflake-connector-python@5.4.0: protobuf<7,>=6.32.1 (source: https://pypi.org/pypi/snowflake-connector-python/json).'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:snowflake-connector-python: PyPI requires_dist of snowflake-connector-python@5.4.0: pytz (source: https://pypi.org/pypi/snowflake-connector-python/json).'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tomlkit for tech:snowflake-connector-python: PyPI requires_dist of snowflake-connector-python@5.4.0: tomlkit>=0.13 (source: https://pypi.org/pypi/snowflake-connector-python/json).'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:pandas for tech:snowflake-connector-python: PyPI extra "pandas" of snowflake-connector-python@5.4.0 optionally pulls in pandas>=1.0.0 (source: https://pypi.org/pypi/snowflake-connector-python/json).'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:arrow for tech:snowflake-connector-python: PyPI extra "pandas" of snowflake-connector-python@5.4.0 optionally pulls in pyarrow>=14.0.1 (source: https://pypi.org/pypi/snowflake-connector-python/json).'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:snowflake for tech:snowflake-connector-python: PyPI summary for snowflake-connector-python: "Snowflake Connector for Python" - driver for the Snowflake data platform. (source:…'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/snowflake-connector-python/json). pypi releases: major 1 last published 2019-10-05; major 3 first published 2023-01-27; zero publishes since || pypi r…'
    source_url: https://pypi.org/pypi/snowflake-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
