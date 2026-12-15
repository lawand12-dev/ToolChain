---
schema_version: "2.0.0"
id: tech:samza
record_revision: 2
kind: developer_tool
name: "Apache Samza"
aliases: ["Samza"]
summary: "Distributed stream processing framework running stateful tasks over Kafka streams with pluggable stores and checkpointing, now in maintenance."
primary_category: data-systems
subcategory: stream-processing
tags: ["open-source", "self-hosted", "distributed-systems", "java", "workflows", "messaging"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://samza.apache.org"
external_ids:
  github_repo: apache/samza
links:
  official_site: "https://samza.apache.org/"
  documentation: "https://samza.apache.org/learn/documentation/latest/"
  repository: "https://github.com/apache/samza"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Samza is Apache-2.0 open source; hosted Kafka and processing platforms are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Scala", "SQL"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Development proceeds at maintenance pace; verify roadmap and connector support before adopting for new systems."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.8.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Existing Samza jobs over Kafka must continue with local state stores and checkpointed recovery.", evidence_ids: ["ev-002"]}
    - {statement: "Teams need stream tasks tightly integrated with Kafka topics and changelog compaction.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are building a new streaming platform and can choose actively developed Flink or Spark instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Samza's Kafka-native design is elegant for its niche, but maintenance-paced development narrows its ecosystem versus Flink and Spark.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:flink, relation: alternative_to, status: conditional, conditions: "Both run stateful stream jobs; Samza embeds tasks deployed on Kafka streams while Flink is a general distributed streaming engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Samza jobs consume Kafka topics as input streams and publish results back to Kafka topics.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spark"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Samza and Spark Structured Streaming both process event streams; Samza runs stream tasks against Kafka, while Spark executes on its own cluster engine."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Deploy jobs only from trusted pipelines and scope Kafka and store credentials per job; task code runs with cluster privileges."
lock_in:
  level: low
  notes: "Apache-2.0 framework tied closely to Kafka; job tasks, stores, and configs are portable artifacts to version carefully."
evidence:
  - {id: ev-001, claim: "Apache Samza GitHub repository publishes Samza under the Apache License 2.0.", source_url: "https://github.com/apache/samza", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Samza documentation covers stream tasks, state stores, deployment on YARN or standalone, and Samza SQL.", source_url: "https://samza.apache.org/learn/documentation/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.8.0 confirmed via Apache CDN samza listing: newest distribution directory is 1.8.0 (above 1.7.0/1.6.0). (accessed 2026-12-12).", "source_url": "https://dlcdn.apache.org/samza/1.8.0/", "source_tier": "tier1_official_primary", "version_scope": "1.8.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Samza maintenance cadence, release plans, and managed offerings were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["tarball download", "hello-samza quickstart"]
  primary_workflows: ["Run stream tasks over Kafka topics", "Maintain local state stores with checkpointing", "Deploy jobs on YARN or standalone"]
---

# Apache Samza

## Overview
Apache Samza is a distributed stream processing framework closely integrated with Kafka. Stream tasks read topics, maintain local state in pluggable stores, and write results back, with checkpointing and host affinity for recovery. Development continues at a maintenance pace, behind Flink and Spark adoption.

## When to use
- Existing Samza jobs over Kafka must continue with local state stores and checkpointed recovery.
- Teams need stream tasks tightly integrated with Kafka topics and changelog compaction.

## When to avoid
- You are building a new streaming platform and can choose actively developed Flink or Spark instead.

## Installation and setup
```bash
tar -xzf apache-samza-dist.tar.gz && cd samza && ./gradlew hello-samza:run
```

## Configuration and usage
```properties
job.factory.class=org.apache.samza.job.yarn.YarnJobFactory
task.class=example.SamzaTask
systems.kafka.samza.factory=org.apache.samza.system.kafka.KafkaSystemFactory
systems.kafka.consumer.bootstrap.servers=kafka:9092
```

## Limitations and trade-offs
- Samza's Kafka-native design is elegant for its niche, but maintenance-paced development narrows its ecosystem versus Flink and Spark.
- Kafka coupling is both Samza's strength and limit; non-Kafka sources and modern SQL ecosystems are thinner than on Flink.

## Security and trust
- Deploy jobs only from trusted pipelines and scope Kafka and store credentials per job; task code runs with cluster privileges.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Software status is `maintenance` in this record; factor the maintenance pace into adoption decisions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Samza maintenance cadence, release plans, and managed offerings were not verified in this record.
