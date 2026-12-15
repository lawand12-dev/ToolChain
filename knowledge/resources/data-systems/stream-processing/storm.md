---
schema_version: "2.0.0"
id: tech:storm
record_revision: 2
kind: developer_tool
name: "Apache Storm"
aliases: ["Storm"]
summary: "Distributed realtime computation system running topologies of spouts and bolts over streams, now maintained at a slower release pace."
primary_category: data-systems
subcategory: stream-processing
tags: ["open-source", "self-hosted", "distributed-systems", "java", "workflows", "messaging"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://storm.apache.org"
external_ids:
  github_repo: apache/storm
links:
  official_site: "https://storm.apache.org/"
  documentation: "https://storm.apache.org/releases/current/"
  repository: "https://github.com/apache/storm"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Storm is Apache-2.0 open source; managed Storm offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Clojure"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Release and feature pace is slower than Flink and Spark; verify current support before adopting for new systems."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.2.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2025-01-09"
    - major: '3'
      status: current
      released_at: "2026-07-22"
fit:
  use_when:
    - {statement: "Existing Storm topologies must keep running realtime tuple processing on a self-hosted cluster.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads need simple spout and bolt pipelines over message queues with at-least-once processing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new streaming platform and can choose actively developed Flink or Spark instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Storm's tuple model is conceptually simple, but maintenance-paced development and weaker SQL support trail modern alternatives.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:flink, relation: alternative_to, status: conditional, conditions: "Both process distributed streams; Storm runs spout and bolt topologies while Flink provides DataStream APIs with event-time checkpointing.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Storm spouts commonly consume Kafka topics as the input stream for topologies.", evidence_ids: ["ev-002"]}
  - target_id: "tech:zookeeper"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "A ZooKeeper cluster is required to coordinate the Storm cluster (Nimbus and workers)."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Submit topologies only from trusted build pipelines and secure Nimbus and supervisors with authentication and network restrictions."
lock_in:
  level: low
  notes: "Apache-2.0 engine with topology APIs; spout and bolt code is portable Java but tied to Storm runtime semantics."
evidence:
  - {id: ev-001, claim: "Apache Storm GitHub repository publishes Storm under the Apache License 2.0.", source_url: "https://github.com/apache/storm", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Storm documentation covers topologies, spouts and bolts, Nimbus submission, and cluster setup.", source_url: "https://storm.apache.org/releases/current/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apache/storm release v3.2.0 corresponds to recorded latest stable version 3.2.0.", source_url: "https://github.com/apache/storm/releases/tag/v3.2.0", source_tier: "tier1_official_primary", version_scope: "3.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apache/storm releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/apache/storm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Storm cluster setup documentation lists setting up a Zookeeper cluster as a first step and states Storm uses Zookeeper for coordinating the cluster, not for message passing."
    source_url: "https://storm.apache.org/releases/current/Setting-up-a-Storm-cluster.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Storm maintenance cadence, connector support, and managed offerings were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["tarball download", "Docker"]
  primary_workflows: ["Define topologies of spouts and bolts", "Submit topologies to Nimbus", "Monitor topology task workers"]
---

# Apache Storm

## Overview
Apache Storm is a distributed realtime computation system where topologies of spouts and bolts process streams of tuples continuously. Nimbus assigns topologies to supervisor workers, making Storm an early design for stream processing that now evolves at a maintenance pace behind Flink and Spark.

## When to use
- Existing Storm topologies must keep running realtime tuple processing on a self-hosted cluster.
- Workloads need simple spout and bolt pipelines over message queues with at-least-once processing.

## When to avoid
- You are starting a new streaming platform and can choose actively developed Flink or Spark instead.

## Installation and setup
```bash
docker run -d --name storm-nimbus -p 6627:6627 apache/storm:nimbus
```

## Configuration and usage
```java
TopologyBuilder builder = new TopologyBuilder();
builder.setSpout("orders", new KafkaSpout());
builder.setBolt("total", new SumBolt()).shuffleGrouping("orders");
Config conf = new Config();
StormSubmitter.submitTopology("orders-topology", conf, builder.createTopology());
```

## Limitations and trade-offs
- Storm's tuple model is conceptually simple, but maintenance-paced development and weaker SQL support trail modern alternatives.
- Tuple-at-a-time APIs and acking overhead limit throughput tuning; SQL-first and stateful streaming needs favor current engines.

## Security and trust
- Submit topologies only from trusted build pipelines and secure Nimbus and supervisors with authentication and network restrictions.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Software status is `maintenance` in this record; factor the maintenance pace into adoption decisions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Storm maintenance cadence, connector support, and managed offerings were not verified in this record.
