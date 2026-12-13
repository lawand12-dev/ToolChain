---
schema_version: "2.0.0"
id: tech:faust
record_revision: 1
kind: library
name: "Faust"
aliases: ["faust-streaming"]
summary: "Python stream processing library building distributed streaming applications over Kafka with actors, tables, and windows."
primary_category: data-systems
subcategory: stream-processing
tags: ["python", "messaging", "open-source", "self-hosted", "workflows"]
maintainer:
  name: "faust-streaming contributors"
  type: community
  url: "https://github.com/faust-streaming/faust"
external_ids:
  github_repo: faust-streaming/faust
links:
  official_site: null
  documentation: null
  repository: "https://github.com/faust-streaming/faust"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Faust (faust-streaming) is Apache-2.0 open source and intended to be self-hosted over Kafka."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: maintenance
  replaced_by: null
  note: "faust-streaming is the community continuation of the original Faust project; verify release activity before adopting for new systems."
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.15.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-11-04"
fit:
  use_when:
    - {statement: "An existing Faust codebase needs a maintained continuation fork for its Kafka streaming applications.", evidence_ids: ["ev-002"]}
    - {statement: "Python stream processing needs actors, tables, and windows without adopting a JVM streaming framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new streaming platform and can choose a larger ecosystem with stronger long-term maintenance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The faust-streaming fork continues the original design, but contributor capacity and release cadence are smaller than major frameworks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Faust applications consume and produce Kafka topics as their streaming transport.", evidence_ids: ["ev-002"]}
  - {target_id: tech:redis, relation: works_with, status: conditional, conditions: "Faust commonly uses Redis or RocksDB-backed tables to persist streaming state.", evidence_ids: ["ev-002"]}
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:croniter
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:confluent-kafka
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Faust workers execute arbitrary Python actor code with broker and table credentials; scope both per application."
lock_in:
  level: medium
  notes: "Apache-2.0 library, but actor and table APIs are Faust-specific and the maintenance fork narrows the adopter base."
evidence:
  - {id: ev-001, claim: "faust-streaming GitHub repository publishes Faust under the Apache License 2.0 as the community continuation.", source_url: "https://github.com/faust-streaming/faust", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Faust documentation describes streaming applications, actors, tables, windows, and Kafka integration.", source_url: "https://github.com/faust-streaming/faust", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms faust-streaming/faust latest stable version 0.15.5 (accessed 2026-12-12).","source_url":"https://github.com/faust-streaming/faust/releases/tag/v0.15.5","source_tier":"tier2_registry_advisory","version_scope":"0.15.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:faust: versions.tracked_majors (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: aiohttp<4.0,>=3.8.0 (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: click<8.4,>=6.7 (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:croniter for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: croniter>=0.3.16 (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: packaging>=20.0 (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:confluent-kafka for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: confluent-kafka>=2.0.0; extra == "ckafka" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: orjson<4.0,>=2.0; extra == "orjson" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:uvloop for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: uvloop>=0.8.1; extra == "uvloop" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: cython; extra == "cython" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: fastapi>=0.100.0; extra == "fastapi" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: uvicorn>=0.27.0; extra == "fastapi" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: prometheus_client; extra == "prometheus" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: pyyaml>=5.1; extra == "yaml" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:dnspython for tech:faust: PyPI requires_dist of faust-streaming@0.15.5: dnspython; extra == "eventlet" (source: https://pypi.org/pypi/faust-streaming/json).'
    source_url: https://pypi.org/pypi/faust-streaming/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "faust-streaming release cadence and supported Python and Kafka versions were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "faust-streaming"
  install_command: "pip install faust-streaming"
  module_formats: ["library"]
  typescript_types: "none"
---

# Faust

## Overview
Faust is a Python stream processing library for building distributed streaming applications on Kafka. Applications define topics, actors, and tables in Python; the faust-streaming project maintains the forked continuation of the original Faust codebase.

## When to use
- An existing Faust codebase needs a maintained continuation fork for its Kafka streaming applications.
- Python stream processing needs actors, tables, and windows without adopting a JVM streaming framework.

## When to avoid
- You are starting a new streaming platform and can choose a larger ecosystem with stronger long-term maintenance.

## Installation and setup
```bash
pip install faust-streaming
```

## Configuration and usage
```python
import faust

app = faust.App("orders", broker="kafka://kafka:9092")
orders = app.topic("orders", value_type=dict)

@app.agent(orders)
async def count(orders_stream):
    async for order in orders_stream:
        print(order)
```

## Limitations and trade-offs
- The faust-streaming fork continues the original design, but contributor capacity and release cadence are smaller than major frameworks.
- Actor state in tables depends on the chosen backend; broker and table recovery semantics differ per deployment.

## Security and trust
- Faust workers execute arbitrary Python actor code with broker and table credentials; scope both per application.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Confirm faust-streaming release activity before committing new systems to this library.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. faust-streaming release cadence and supported Python and Kafka versions were not verified in this record.
