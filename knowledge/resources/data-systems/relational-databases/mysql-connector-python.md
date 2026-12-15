---
schema_version: "2.0.0"
id: "tech:mysql-connector-python"
record_revision: 3
kind: "library"
name: "mysql-connector-python"
aliases: []
summary: "A self-contained Python driver for communicating with MySQL servers, using an API that is compliant with the Python Database API Specification v2.0 (PEP 249)."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "mysql-connector-python", github_repo: "mysql/mysql-connector-python"}
links:
  official_site: "https://dev.mysql.com/doc/connector-python/en/"
  documentation: "https://github.com/mysql/mysql-connector-python/blob/HEAD/README.rst"
  repository: "https://github.com/mysql/mysql-connector-python"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GNU General Public License (GPL)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GNU General Public License (GPL) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 26.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "26.10.0", lts: null, tracked_majors: [{major: "8", status: "unknown", released_at: "2017-11-20"}, {major: "9", status: "unknown", released_at: "2024-07-01"}, {major: "26", status: "current", released_at: "2026-07-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A self-contained Python driver for communicating with MySQL servers, using an API that is compliant with the Python Database API Specification v2.0 (PEP 249)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept GNU General Public License (GPL) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:pymysql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "mysql-connector-python is Oracle's DB-API MySQL driver while PyMySQL is a pure-Python MySQL/MariaDB client; both connect Python code to MySQL servers."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MySQL Connector/Python is a driver for communicating with MySQL servers from Python."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official MySQL Connector/Python LICENSE.txt describes GNU GPLv2 licensing with the Oracle Universal FOSS Exception.", source_url: "https://raw.githubusercontent.com/mysql/mysql-connector-python/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mysql-connector-python repository contains MySQL Connector/Python, a self-contained Python driver for MySQL servers using the PEP 249 DB-API.", source_url: "https://github.com/mysql/mysql-connector-python", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mysql-connector-python/setup.py defines the mysql-connector-python distribution under GNU GPLv2 (with FOSS License Exception) terms.", source_url: "https://raw.githubusercontent.com/mysql/mysql-connector-python/HEAD/mysql-connector-python/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mysql-connector-python/setup.py lists author Oracle and/or its affiliates for mysql-connector-python."
    source_url: "https://raw.githubusercontent.com/mysql/mysql-connector-python/HEAD/mysql-connector-python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mysql-connector-python/setup.py declares extras_require dns-srv with dnspython==2.8.0."
    source_url: "https://raw.githubusercontent.com/mysql/mysql-connector-python/HEAD/mysql-connector-python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official PyMySQL GitHub repository describes PyMySQL as a pure-Python MySQL and MariaDB client library based on PEP 249."
    source_url: "https://github.com/PyMySQL/PyMySQL"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mysql-connector-python"
  install_command: "pip install mysql-connector-python"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Oracle and/or its affiliates
  type: unknown
---

# mysql-connector-python

## Overview
A self-contained Python driver for communicating with MySQL servers, using an API that is compliant with the Python Database API Specification v2.0 (PEP 249).

## When to use
- You are working on a pypi project and need: A self-contained Python driver for communicating with MySQL servers, using an API that is compliant with the Python Database API Specification v2.0 (PEP 249).

## When to avoid
- Your license policy cannot accept GNU General Public License (GPL) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mysql-connector-python
```

## Configuration and usage
See the upstream documentation at https://dev.mysql.com/doc/connector-python/en/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mysql-connector-python version 26.10.0 under license GNU General Public License (GPL) (accessed 2026-12-12). | pypi.org/pypi/mysql-connector-python/json | 2026-12-12 |
| `ev-002` | Demand evidence: 24,962,140 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/mysql-connector-python | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
