---
schema_version: "2.0.0"
id: tech:beam
record_revision: 2
kind: developer_tool
name: "Apache Beam"
aliases: ["Beam"]
summary: "Unified programming model and SDKs for defining batch and streaming pipelines that run portably on distributed execution runners."
primary_category: data-systems
subcategory: stream-processing
tags: ["open-source", "analytics", "distributed-systems", "workflows"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://beam.apache.org"
external_ids:
  github_repo: apache/beam
links:
  official_site: "https://beam.apache.org/"
  documentation: "https://beam.apache.org/documentation/"
  repository: "https://github.com/apache/beam"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Beam is Apache-2.0 open source; runner infrastructure and hosted pipelines are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Python", "Go"]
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
  latest_stable: "2.78.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2019-08-22"
fit:
  use_when:
    - {statement: "One pipeline codebase must run batch and streaming transforms on portable runners such as Flink or Spark.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want a unified event-time model with windowing, triggers, and accumulations across languages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your job is a single-runner native application with no portability requirement, or you cannot operate a Beam runner.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Runner portability abstracts execution, but IO and semantics support differs per runner, so portability is not absolute.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:flink, relation: works_with, status: conditional, conditions: "Beam pipelines commonly execute on Apache Flink as a distributed runner for streaming transforms.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Beam pipelines commonly read and write Kafka topics through IO connectors as sources and sinks.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Apache Beam provides a Spark Runner for running Beam pipelines on Apache Spark."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Pipelines execute arbitrary transforms on runners; build and deploy them only from trusted source with scoped IO credentials."
lock_in:
  level: low
  notes: "Apache-2.0 model with portable pipelines; runner-specific IO connectors and triggers still vary by deployment."
evidence:
  - {id: ev-001, claim: "Apache Beam GitHub repository publishes Beam under the Apache License 2.0.", source_url: "https://github.com/apache/beam", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Beam documentation covers SDKs, pipelines, windowing, triggers, and runner portability.", source_url: "https://beam.apache.org/documentation/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apache/beam release v2.78.0 confirms latest stable version 2.78.0.", source_url: "https://github.com/apache/beam/releases/tag/v2.78.0", source_tier: "tier1_official_primary", version_scope: "2.78.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apache/beam releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/apache/beam/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache Beam documentation provides an Apache Spark Runner page for running Beam pipelines on Spark."
    source_url: "https://beam.apache.org/documentation/runners/spark/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Beam runner feature matrices and managed pipeline services were not verified in this record."
spec:
  interface: "cli"
  install_methods: ["pip install apache-beam", "Maven artifacts", "Gradle"]
  primary_workflows: ["Define portable batch and streaming pipelines", "Submit pipelines to runners", "Monitor pipeline execution"]
---

# Apache Beam

## Overview
Apache Beam is a unified model for parallel batch and streaming data processing. Developers express transforms, windowing, and triggers once in an SDK such as Java, Python, or Go, and the pipeline executes on a runner including Flink, Spark, and managed services.

## When to use
- One pipeline codebase must run batch and streaming transforms on portable runners such as Flink or Spark.
- Teams want a unified event-time model with windowing, triggers, and accumulations across languages.

## When to avoid
- Your job is a single-runner native application with no portability requirement, or you cannot operate a Beam runner.

## Installation and setup
```bash
pip install apache-beam
```

## Configuration and usage
```python
import apache_beam as beam

with beam.Pipeline() as pipeline:
    totals = (
        pipeline
        | "ReadOrders" >> beam.io.ReadFromText("orders.csv")
        | "SumAmounts" >> beam.combiners.Sum.PerKey()
    )
```

## Limitations and trade-offs
- Runner portability abstracts execution, but IO and semantics support differs per runner, so portability is not absolute.
- Runner translation means some Beam features degrade or differ per runner; validate semantics on the production runner early.

## Security and trust
- Pipelines execute arbitrary transforms on runners; build and deploy them only from trusted source with scoped IO credentials.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials for pipeline IO.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Beam runner feature matrices and managed pipeline services were not verified in this record.
