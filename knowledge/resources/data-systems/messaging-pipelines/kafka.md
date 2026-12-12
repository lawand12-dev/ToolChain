---
schema_version: 2.0.0
id: tech:kafka
record_revision: 2
kind: framework
name: Apache Kafka
aliases:
- apache-kafka
- kafka
summary: Distributed event-streaming platform organizing durable, partitioned, replicated log records into topics consumed by stream processors and services at scale.
primary_category: data-systems
subcategory: messaging-pipelines
tags:
- open-source
- workflows
- self-hosted
- api-first
maintainer:
  name: Apache Software Foundation
  type: foundation
  url: https://kafka.apache.org
external_ids:
  github_repo: apache/kafka
  purl: pkg:github/apache/kafka@4.4.0
  context7_id: /apache/kafka
links:
  official_site: https://kafka.apache.org
  documentation: https://kafka.apache.org/documentation/
  repository: https://github.com/apache/kafka
  changelog: https://kafka.apache.org/downloads
  security_advisories: https://github.com/apache/kafka/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source platform; managed Kafka (Confluent etc.) bills separately.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Java
- Scala
software_status:
  state: active
  replaced_by: null
  note: 4.4.0 verified on 2026-12-11 via Apache downloads listing and the GitHub 4.4.0 tag (Kafka publishes no GitHub Releases); Apache-2.0 via GitHub license API.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 4.4.0
  lts: null
  tracked_majors:
  - major: '4'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need durable, replayable event streams (audit logs, CDC, clickstreams) retained for days to months and consumed independently by many services.
    evidence_ids:
    - ev-002
  - statement: Your architecture is event-driven and ordering within a partition plus consumer-group scaling are core requirements.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need simple request/reply or work-queue semantics with per-message routing to workers; RabbitMQ/NATS/Temporal model that directly.
    evidence_ids:
    - ev-002
  - statement: Your team is small and you only need pub/sub between a few services; operating a Kafka cluster (KRaft controllers, storage, rebalancing) is heavyweight.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Unmatched throughput, retention, and replay semantics, at the cost of cluster operations (brokers/controllers, disk retention tuning, partition planning) that lightweight brokers avoid.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:nats
  relation: alternative_to
  source_version_range: '>=4.0'
  target_version_range: null
  conditions: NATS is a lighter multi-paradigm messaging system; Kafka is the durable-log/streaming choice with replay and retention semantics.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:rabbitmq
  relation: alternative_to
  source_version_range: '>=4.0'
  target_version_range: null
  conditions: RabbitMQ routes messages to queues with AMQP semantics; Kafka appends records to replicated topic partitions for consumer replay.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:temporal
  relation: works_with
  source_version_range: '>=4.0'
  target_version_range: null
  conditions: Event/change streams from Kafka commonly feed durable workflow systems; they solve different layers (log vs execution).
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: maven
  openssf_scorecard: 6
  permissions_required:
  - network_listen_9092
  - filesystem_log_storage
  trust_notes: 'Kafka listeners default to plaintext/no-auth in local setups: production clusters must require TLS + SASL and per-topic ACLs, or any network client can produce/consume every topic.'
evidence:
- id: ev-001
  claim: Apache Kafka 4.4.0 is the current release listed by Apache downloads and tagged refs/tags/4.4.0 on GitHub under Apache-2.0.
  source_url: https://kafka.apache.org/downloads
  source_tier: tier1_official_primary
  version_scope: 4.4.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Kafka documentation describes topics, partitions, replication, producers/consumers, and KRaft mode.
  source_url: https://kafka.apache.org/documentation/
  source_tier: tier1_official_primary
  version_scope: 4.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Kafka quickstart walks through starting a KRaft cluster, creating topics, and producing/consuming records.
  source_url: https://kafka.apache.org/quickstart
  source_tier: tier1_official_primary
  version_scope: 4.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Apache downloads index lists kafka 4.4.0 as the newest available release directory.
  source_url: https://downloads.apache.org/kafka/
  source_tier: tier1_official_primary
  version_scope: 4.4.0
  observed_at: '2026-12-11'
unknowns:
- Scala/binary bundle naming and Docker image tags for 4.4.0 should be confirmed on the downloads page at install time; managed Kafka tiers version independently.
spec:
  domain: messaging_event_streaming
  primary_languages:
  - Java
  - Scala
  rendering_or_execution_model: Partitioned replicated append-only logs (topics) with offset-based consumer groups over TCP/TLS
  install_command: docker run -p 9092:9092 apache/kafka:4.4.0
  routing_model: topic_partitions_with_key_hashing
  deployment_targets:
  - kubernetes
  - linux
  - macos
  - cloud
  built_in_capabilities:
  - durable_topic_logs
  - consumer_groups
  - retention_and_compaction
  - kraft_consensus
  - exactly_once_transactions
  starter_cli: kafka-topics.sh
---

# Apache Kafka

## Overview
Apache Kafka is a distributed commit log: producers append keyed records to partitioned topics, brokers replicate partitions across the cluster, and consumer groups track offsets independently so each subscriber can replay history at its own pace. Since Kafka 3.x the cluster runs in KRaft mode (no ZooKeeper) with controller quorums managing metadata, and the platform adds tiered storage, transactions, and exactly-once stream processing foundations. It is the default event backbone for CDC pipelines, audit trails, and data-platform streaming.

## When to use
- You need durable, replayable event streams (audit logs, CDC, clickstreams) retained for days to months and consumed independently by many services.
- Your architecture is event-driven and ordering within a partition plus consumer-group scaling are core requirements.
- You already run (or will run) a serious data platform where Kafka is the connective log between databases, stream processors, and warehouses.

## When to avoid
- You need simple request/reply or work-queue semantics with per-message routing to workers; RabbitMQ/NATS/Temporal model that directly.
- Your team is small and you only need pub/sub between a few services; operating a Kafka cluster (KRaft controllers, storage, rebalancing) is heavyweight.

## Installation and setup
Run a single-node KRaft broker from the official image pinned to the verified release:

```bash
docker run -d --name kafka -p 9092:9092 apache/kafka:4.4.0
```

## Configuration and usage
Create a topic, produce records, and consume them (commands ship with the broker distribution and image):

```bash
kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 3 --replication-factor 1
printf '{"order_id":1,"total":42.50}\n' | kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning --max-messages 1
```

## Limitations and trade-offs
- Operational weight is real even in KRaft mode: controller quorum, disk/retention sizing, partition-key design, and rebalancing are ongoing concerns.
- Not a message broker for complex routing/RPC: no per-message acknowledgement routing or request/reply primitives like RabbitMQ.
- Ordering is only guaranteed within a partition: key design determines parallelism vs ordering trade-offs application-wide.

## Security and trust
- Production listeners must use TLS and SASL (SCRAM/OAuth) with topic ACLs; the plaintext default is for local development only.
- Separate credentials per service with least-privilege ACLs (produce-only vs consume-only), and audit admin operations — admin rights are cluster-wide.

## Version notes
`4.4.0` is the latest release in the Apache downloads listing verified on 2026-12-11 (GitHub `refs/tags/4.4.0`; Kafka does not publish GitHub Releases).
Pin broker and client versions together within the documented compatibility window; upgrade controllers/brokers rolling, never across multiple minors at once.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache Kafka 4.4.0 is the current release listed by Apache downloads and tagged refs/tags/4.4.0 on GitHub under Apache-2.0. | kafka.apache.org | 2026-12-11 |
| `ev-002` | Official Kafka documentation describes topics, partitions, replication, producers/consumers, and KRaft mode. | kafka.apache.org | 2026-12-11 |
| `ev-003` | Official Kafka quickstart walks through starting a KRaft cluster, creating topics, and producing/consuming records. | kafka.apache.org | 2026-12-11 |
| `ev-004` | Apache downloads index lists kafka 4.4.0 as the newest available release directory. | downloads.apache.org | 2026-12-11 |

**Unknowns:** Scala/binary bundle naming and Docker image tags for 4.4.0 should be confirmed on the downloads page at install time; managed Kafka tiers version independently.
