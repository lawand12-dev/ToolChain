---
schema_version: "2.0.0"
id: tech:bytewax
record_revision: 1
kind: library
name: "Bytewax"
aliases: []
summary: "Python stream processing framework building dataflow pipelines over Kafka with stateful operators, windowing, and recovery."
primary_category: data-systems
subcategory: stream-processing
tags: ["python", "open-source", "self-hosted", "messaging", "analytics"]
maintainer:
  name: "Bytewax"
  type: company
  url: "https://www.bytewax.io"
external_ids:
  github_repo: bytewax/bytewax
links:
  official_site: "https://www.bytewax.io/"
  documentation: "https://docs.bytewax.io/"
  repository: "https://github.com/bytewax/bytewax"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Bytewax open-source library is Apache-2.0; Bytewax Cloud hosted deployments are billed by the provider."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "Rust"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.21.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2022-02-04"
fit:
  use_when:
    - {statement: "Python teams need stateful stream processing with windowing and recovery over Kafka without a JVM cluster.", evidence_ids: ["ev-002"]}
    - {statement: "Pipelines are expressed as Python dataflows that must scale across worker processes on self-hosted infrastructure.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team is standardized on SQL-first streaming or Flink DataStream jobs, or cannot run Bytewax workers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Python dataflows simplify development but per-record Python work limits throughput versus compiled streaming engines.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Bytewax dataflows commonly use Kafka inputs and outputs through its Kafka connector.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dbt, relation: alternative_to, status: conditional, conditions: "Both build data pipelines; Bytewax processes live streams while dbt transforms warehouse tables in batches.", evidence_ids: ["ev-002"]}
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:confluent-kafka
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Dataflow code runs arbitrary Python with connector credentials; scope Kafka credentials per topic and run workers as a dedicated user."
lock_in:
  level: low
  notes: "Apache-2.0 library; dataflow definitions are ordinary Python, though operators and recovery configuration are Bytewax-specific."
evidence:
  - {id: ev-001, claim: "Bytewax GitHub repository publishes the stream processing framework under the Apache License 2.0.", source_url: "https://github.com/bytewax/bytewax", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Bytewax documentation describes dataflows, operators, windowing, state, and Kafka connectors.", source_url: "https://docs.bytewax.io/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms bytewax/bytewax latest stable version 0.21.1 (accessed 2026-12-12).","source_url":"https://github.com/bytewax/bytewax/releases/tag/v0.21.1","source_tier":"tier2_registry_advisory","version_scope":"0.21.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bytewax: versions.tracked_majors (source: https://pypi.org/pypi/bytewax/json).'
    source_url: https://pypi.org/pypi/bytewax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:bytewax: PyPI requires_dist of bytewax@0.21.1: prometheus-client>=0.18 (source: https://pypi.org/pypi/bytewax/json).'
    source_url: https://pypi.org/pypi/bytewax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:bytewax: PyPI requires_dist of bytewax@0.21.1: requests>=2.0; extra == "kafka" (source: https://pypi.org/pypi/bytewax/json).'
    source_url: https://pypi.org/pypi/bytewax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:confluent-kafka for tech:bytewax: PyPI requires_dist of bytewax@0.21.1: confluent-kafka>=2.0.2; extra == "kafka" (source: https://pypi.org/pypi/bytewax/json).'
    source_url: https://pypi.org/pypi/bytewax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Bytewax Cloud pricing and supported connector versions were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "bytewax"
  install_command: "pip install bytewax"
  module_formats: ["library"]
  typescript_types: "none"
---

# Bytewax

## Overview
Bytewax is a Python framework for building stream processing dataflows. Pipelines compose sources, operators, windows, and sinks in Python, with stateful processing and epoch-based recovery, typically reading from and writing to Kafka.

## When to use
- Python teams need stateful stream processing with windowing and recovery over Kafka without a JVM cluster.
- Pipelines are expressed as Python dataflows that must scale across worker processes on self-hosted infrastructure.

## When to avoid
- Your team is standardized on SQL-first streaming or Flink DataStream jobs, or cannot run Bytewax workers.

## Installation and setup
```bash
pip install bytewax
```

## Configuration and usage
```python
from bytewax.dataflow import Dataflow
from bytewax.inputs import KafkaSourceInput
from bytewax.outputs import StdOutput
import bytewax.operators as op

flow = Dataflow("orders")
inp = op.input("in", flow, KafkaSourceInput(["orders"], {"bootstrap.servers": "kafka:9092"}))
op.output("out", inp, StdOutput())
```

## Limitations and trade-offs
- Python dataflows simplify development but per-record Python work limits throughput versus compiled streaming engines.
- Recovery depends on epoch-aligned sources and sinks; exactly-once guarantees need connector support end to end.

## Security and trust
- Dataflow code runs arbitrary Python with connector credentials; scope Kafka credentials per topic and run workers as a dedicated user.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Bytewax Cloud pricing and supported connector versions were not verified in this record.
