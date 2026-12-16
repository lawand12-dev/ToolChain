---
schema_version: 2.0.0
id: tech:singer
record_revision: 3
kind: developer_tool
name: Singer
summary: Open specification and Python tooling for tap and target connectors that stream records between sources and destinations using a standard message format.
primary_category: data-systems
subcategory: data-integration
tags:
  - open-standard
  - python
  - cli-first
  - extensible
maintainer:
  name: Singer community
  type: community
  url: https://www.singer.io
external_ids:
  github_repo: singer-io/singer-python
links:
  official_site: https://www.singer.io
  documentation: https://github.com/singer-io/singer-python/blob/HEAD/README.md
  repository: https://github.com/singer-io/singer-python
license:
  spdx: Apache-2.0
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Singer specification and reference tooling are publicly available; commercial services built on Singer are priced separately and were not verified.
  status: unknown
  evidence_ids:
    - ev-001
    - ev-002
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 6.9.0
  lts: null
  tracked_majors:
    - major: '6'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You are building a reusable connector that should run unchanged across multiple ELT orchestrators.
      evidence_ids:
        - ev-001
    - statement: Your pipeline needs a simple line-delimited message contract between an extractor and a loader.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need a managed connector catalog and hosted operations rather than building or choosing taps yourself.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Singer standardizes the tap-to-target pipe, but discovery, scheduling, state, and loading semantics differ per orchestrator.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:python
    relation: requires
    status: conditional
    conditions: Reference Singer tooling is a Python library used to implement taps and targets.
    evidence_ids:
      - ev-002
  - target_id: tech:postgresql
    relation: works_with
    status: conditional
    conditions: Singer taps can read PostgreSQL sources and targets can load Singer streams into PostgreSQL.
    evidence_ids:
      - ev-002
  - target_id: tech:dbt
    relation: works_with
    status: conditional
    conditions: Singer pipelines commonly land raw tables that dbt then transforms inside the warehouse.
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - network_socket
    - workspace_read_write
    - database_credentials
  trust_notes: Taps and targets are executable connector code; pin versions, review tap source, and pass credentials through environment configuration only.
lock_in:
  level: low
  notes: Open message specification; taps and targets are portable across Singer-compatible orchestrators.
evidence:
  - id: ev-001
    claim: Official Singer site describes Singer as an open standard for writing data taps and targets.
    source_url: https://www.singer.io
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Singer Python repository provides utilities for writing taps and targets conforming to the Singer specification.
    source_url: https://github.com/singer-io/singer-python
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: The singer-io/singer-python LICENSE file states the Apache License 2.0 terms for the Singer Python tooling.
    source_url: https://github.com/singer-io/singer-python/blob/master/LICENSE
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Latest stable version 6.9.0 confirmed via PyPI JSON API: singer-python info.version = 6.9.0 (GitHub v6.9.0 tag agrees). (accessed 2026-12-12).'
    source_url: https://pypi.org/pypi/singer-python/json
    source_tier: tier2_registry_advisory
    version_scope: 6.9.0
    observed_at: '2026-12-12'
unknowns:
  - Exact latest stable version not verified in this record; versions.latest_stable is intentionally null.
  - License terms distinguishing the specification text from SDK implementations were not verified in this record.
  - Current tap and target catalog coverage and maintenance status were not verified in this record.
spec:
  interface: cli
  install_methods:
    - pip (PyPI)
  primary_workflows:
    - Implement a tap that emits Singer messages
    - Implement a target that consumes Singer messages
    - Pipe tap output into a target
  ci_integration: true
---

# Singer

## Overview
Singer is an open specification for data extraction connectors. A tap reads from a source and emits line-delimited JSON messages such as SCHEMA, RECORD, and STATE; a target consumes that stream and loads it into a destination. Orchestrators such as Meltano run the pair.

## When to use
- You are building a reusable connector that should run unchanged across multiple ELT orchestrators.
- Your pipeline needs a simple line-delimited message contract between an extractor and a loader.

## When to avoid
- You need a managed connector catalog and hosted operations rather than building or choosing taps yourself.

## Installation and setup
```bash
pip install singer-python
```

## Configuration and usage
A tap emits a schema message followed by record messages on stdout; a target reads the same stream:
```json
{"type": "SCHEMA", "stream": "users", "schema": {"type": "object", "properties": {"id": {"type": "integer"}}}, "key_properties": ["id"]}
{"type": "RECORD", "stream": "users", "record": {"id": 1}}
```
```bash
tap-example | target-example
```

## Limitations and trade-offs
- Singer standardizes the tap-to-target pipe, but discovery, scheduling, state, and loading semantics differ per orchestrator.
- The basic spec carries no managed retries, monitoring UI, or credential store; the runner supplies those.
- Tap quality varies widely across community implementations; check schema support and state handling per tap.

## Security and trust
- Taps and targets are executable connector code; pin versions, review tap source, and pass credentials through environment configuration only.
- Treat tap output as untrusted data in targets and validate schemas before loading into production tables.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- This record covers the Singer specification and reference Python tooling, not any single tap implementation.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site | Official source | 2026-12-11 |
| `ev-002` | GitHub repository | Official source | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. License terms distinguishing the specification text from SDK implementations were not verified in this record. Current tap and target catalog coverage and maintenance status were not verified in this record.
