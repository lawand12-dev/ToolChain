---
schema_version: "2.0.0"
id: tech:flink
record_revision: 2
kind: developer_tool
name: "Apache Flink"
aliases: ["Flink"]
summary: "Distributed stream processing framework running dataflow and streaming SQL jobs with event-time windows, checkpoints, and exactly-once state."
primary_category: data-systems
subcategory: stream-processing
tags: ["open-source", "self-hosted", "distributed-systems", "analytics", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://flink.apache.org"
external_ids:
  github_repo: apache/flink
links:
  official_site: "https://flink.apache.org/"
  documentation: "https://nightlies.apache.org/flink/flink-docs/stable/"
  repository: "https://github.com/apache/flink"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Flink is Apache-2.0 open source; managed Flink offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Scala", "Python", "SQL"]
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
  latest_stable: "2.3.1"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Unbounded streams need event-time windows, watermarks, and checkpointed state restored after failures.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want DataStream or streaming SQL jobs over Kafka or Pulsar topics in a self-hosted cluster.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stream job is simple filtering an application can do in-process, or you cannot operate JobManager and TaskManager services.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Checkpointing and state backends give exactly-once recovery but add storage, tuning, and job-upgrade complexity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Flink streaming jobs commonly consume and produce partitioned Kafka topics as sources and sinks.", evidence_ids: ["ev-002"]}
  - {target_id: tech:apache-pulsar, relation: works_with, status: conditional, conditions: "Flink connectors read and write Pulsar topics for stream processing pipelines.", evidence_ids: ["ev-002"]}
  - target_id: "tech:iceberg"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flink jobs read and write Iceberg tables through the official Iceberg Flink integration."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Submit jobs only from trusted build pipelines and enable Flink authentication and TLS; job code executes with cluster privileges."
lock_in:
  level: low
  notes: "Apache-2.0 framework with standard APIs; job graphs, state, and savepoints remain portable Flink artifacts to version carefully."
evidence:
  - {id: ev-001, claim: "Apache Flink GitHub repository publishes Flink under the Apache License 2.0.", source_url: "https://github.com/apache/flink", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Flink documentation describes DataStream jobs, streaming SQL, checkpoints, and deployment options.", source_url: "https://nightlies.apache.org/flink/flink-docs/stable/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.3.1 confirmed via Official Apache Flink downloads page: 'Apache Flink 2.3.1 is the latest stable release'. (accessed 2026-12-12).", "source_url": "https://flink.apache.org/downloads/", "source_tier": "tier1_official_primary", "version_scope": "2.3.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Apache Iceberg documentation describes reading and writing Iceberg tables from Apache Flink."
    source_url: https://iceberg.apache.org/docs/latest/flink/
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Flink connector versions and managed service offerings were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["Docker", "tarball download", "Kubernetes"]
  primary_workflows: ["Submit DataStream or SQL jobs", "Checkpoint state for recovery", "Monitor jobs in the Flink dashboard"]
  ci_integration: true
---

# Apache Flink

## Overview
Apache Flink is a distributed framework for stateful stream processing over unbounded data. Jobs written with the DataStream API or streaming SQL run with event-time semantics, watermarks, and checkpointed state so they resume exactly once after failures.

## When to use
- Unbounded streams need event-time windows, watermarks, and checkpointed state restored after failures.
- Teams want DataStream or streaming SQL jobs over Kafka or Pulsar topics in a self-hosted cluster.

## When to avoid
- Your stream job is simple filtering an application can do in-process, or you cannot operate JobManager and TaskManager services.

## Installation and setup
```bash
docker run -d --name flink-jobmanager -p 8081:8081 flink:latest jobmanager
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id STRING,
  amount DECIMAL(18, 2),
  event_time TIMESTAMP(3),
  WATERMARK FOR event_time AS event_time - INTERVAL '5' SECOND
) WITH ('connector' = 'kafka', 'topic' = 'orders', 'properties.bootstrap.servers' = 'kafka:9092');
```

## Limitations and trade-offs
- Checkpointing and state backends give exactly-once recovery but add storage, tuning, and job-upgrade complexity.
- Late and out-of-order events force explicit watermark and allowed-lateness choices per job.

## Security and trust
- Submit jobs only from trusted build pipelines and enable Flink authentication and TLS; job code executes with cluster privileges.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
