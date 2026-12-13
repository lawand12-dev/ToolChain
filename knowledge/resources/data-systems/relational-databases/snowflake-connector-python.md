---
schema_version: "2.0.0"
id: "tech:snowflake-connector-python"
record_revision: 2
kind: "library"
name: "snowflake-connector-python"
aliases: []
summary: "Snowflake DB driver for Python."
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
versions: {scheme: "semver", latest_stable: "5.4.0", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2017-08-31"}, {major: "2", status: "unknown", released_at: "2019-09-30"}, {major: "3", status: "unknown", released_at: "2023-01-27"}, {major: "4", status: "unknown", released_at: "2025-10-09"}, {major: "5", status: "current", released_at: "2026-10-15"}]}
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
relationships: []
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
