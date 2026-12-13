---
schema_version: "2.0.0"
id: "tech:mysql-connector-python"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mysql-connector-python version 26.10.0 under license GNU General Public License (GPL) (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/mysql-connector-python/json", "source_tier": "tier2_registry_advisory", "version_scope": "26.10.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 24,962,140 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/mysql-connector-python", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms mysql-connector-python module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mysql-connector-python/json","source_tier":"tier2_registry_advisory","version_scope":"26.10.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mysql-connector-python: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/mysql-connector-python/json).'
    source_url: https://pypi.org/pypi/mysql-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:dnspython for tech:mysql-connector-python: PyPI requires_dist of mysql-connector-python@26.10.0: dnspython==2.8.0; extra == "dns-srv" (source: https://pypi.org/pypi/mysql-connector-python/json).'
    source_url: https://pypi.org/pypi/mysql-connector-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
