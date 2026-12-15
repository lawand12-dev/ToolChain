---
schema_version: "2.0.0"
id: "tech:pyzmq"
record_revision: 3
kind: "library"
name: "pyzmq"
aliases: []
summary: PyZMQ is the Python bindings for ØMQ, with documentation containing notes on developing PyZMQ and an overview of the ØMQ API in Python.
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {pypi_package: "pyzmq", github_repo: "zeromq/pyzmq"}
links:
  official_site: "https://pyzmq.readthedocs.org"
  documentation: "https://github.com/zeromq/pyzmq/blob/HEAD/README.md"
  repository: "https://github.com/zeromq/pyzmq"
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
  note: "Listed on the PyPI registry at version 27.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"27.3.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2010-08-29"},{"major":"13","status":"eol","released_at":"2013-02-21","snapshot_path":"knowledge/versions/tech-pyzmq/13.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"14","status":"eol","released_at":"2013-10-28","snapshot_path":"knowledge/versions/tech-pyzmq/14.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"15","status":"eol","released_at":"2015-11-04","snapshot_path":"knowledge/versions/tech-pyzmq/15.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"16","status":"eol","released_at":"2016-10-10","snapshot_path":"knowledge/versions/tech-pyzmq/16.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"17","status":"eol","released_at":"2018-02-10","snapshot_path":"knowledge/versions/tech-pyzmq/17.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"18","status":"eol","released_at":"2019-02-19","snapshot_path":"knowledge/versions/tech-pyzmq/18.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"19","status":"eol","released_at":"2020-02-25","snapshot_path":"knowledge/versions/tech-pyzmq/19.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"20","status":"eol","released_at":"2020-11-13","snapshot_path":"knowledge/versions/tech-pyzmq/20.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"21","status":"eol","released_at":"2021-01-14","snapshot_path":"knowledge/versions/tech-pyzmq/21.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"22","status":"eol","released_at":"2021-01-28","snapshot_path":"knowledge/versions/tech-pyzmq/22.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"23","status":"eol","released_at":"2022-05-19","snapshot_path":"knowledge/versions/tech-pyzmq/23.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"24","status":"eol","released_at":"2022-09-15","snapshot_path":"knowledge/versions/tech-pyzmq/24.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"25","status":"eol","released_at":"2023-01-12","snapshot_path":"knowledge/versions/tech-pyzmq/25.md","migration_url":"https://pypi.org/pypi/pyzmq/json"},{"major":"26","status":"unknown","released_at":"2024-04-15"},{"major":"27","status":"current","released_at":"2025-06-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python bindings for 0MQ."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:kafka-python"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PyZMQ provides Python bindings for ZeroMQ messaging, while kafka-python provides a Python client for Apache Kafka."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:websockets"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PyZMQ uses ZeroMQ sockets for messaging from Python, while websockets provides a Python WebSocket client and server implementation."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official zeromq/pyzmq LICENSE.md file is the license text for pyzmq (BSD-3-Clause).", source_url: "https://github.com/zeromq/pyzmq/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official zeromq/pyzmq release v27.3.0 confirms version 27.3.0 of pyzmq.", source_url: "https://github.com/zeromq/pyzmq/releases/tag/v27.3.0", source_tier: "tier1_official_primary", version_scope: "27.3.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD declares pyzmq: Python bindings for 0MQ.", source_url: "https://github.com/zeromq/pyzmq/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official zeromq/pyzmq release v27.3.0 is part of the published release history for pyzmq."
    source_url: "https://github.com/zeromq/pyzmq/releases/tag/v27.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "27.3.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README at HEAD presents pyzmq as Python bindings for ZeroMQ messaging."
    source_url: "https://github.com/zeromq/pyzmq/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD describes pyzmq as Python bindings for ZeroMQ messaging."
    source_url: "https://github.com/zeromq/pyzmq/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pyzmq.readthedocs.org). Official docs: ''PyZMQ is the Python bindings for ØMQ.'' and ''This documentation currently contains notes on some important aspects of developing PyZMQ and an…'
    source_url: https://pyzmq.readthedocs.org
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyzmq"
  install_command: "pip install pyzmq"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Brian E. Granger, Min Ragan-Kelley
  type: unknown
---

# pyzmq

## Overview
Python bindings for 0MQ.

## When to use
- You are working on a pypi project and need: Python bindings for 0MQ.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyzmq
```

## Configuration and usage
See the upstream documentation at https://pyzmq.readthedocs.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 27.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyzmq version 27.3.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/pyzmq/json | 2026-12-12 |
| `ev-002` | Demand evidence: 128,906,230 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pyzmq | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
