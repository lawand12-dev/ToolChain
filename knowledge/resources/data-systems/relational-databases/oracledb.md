---
schema_version: "2.0.0"
id: "tech:oracledb"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists oracledb version 26.2.0 under license UPL-1.0 OR Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/oracledb/json", "source_tier": "tier2_registry_advisory", "version_scope": "26.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 20,810,776 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/oracledb", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms oracledb module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/oracledb/json","source_tier":"tier2_registry_advisory","version_scope":"26.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:oracledb: versions.tracked_majors (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:oracledb: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/oracle/python-oracledb).'
    source_url: https://github.com/oracle/python-oracledb
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: cryptography>=3.2.1 (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: anyio; extra == "test" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: numpy; extra == "test" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: pandas; extra == "test" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: pyarrow; extra == "test" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: pytest; extra == "test" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:tox for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: tox; extra == "test" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: requests>=2.33; extra == "oci-auth" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:msal for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: msal; extra == "azure-auth" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:oracledb: PyPI requires_dist of oracledb@26.2.0: boto3; extra == "aws-config" (source: https://pypi.org/pypi/oracledb/json).'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/oracledb/json). pypi releases: major 1 last published 2023-10-10; major 3 first published 2025-03-03; zero publishes since'
    source_url: https://pypi.org/pypi/oracledb/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
