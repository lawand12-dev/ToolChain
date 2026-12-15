---
schema_version: "2.0.0"
id: tech:artemis
record_revision: 2
kind: developer_tool
name: "Apache Artemis"
aliases: ["ActiveMQ Artemis"]
summary: "High-performance Java message broker providing JMS and AMQP messaging with journaling persistence, clustering, and fine-grained addressing."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "open-source", "self-hosted", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://activemq.apache.org/components/artemis"
external_ids:
  github_repo: apache/activemq-artemis
links:
  official_site: "https://activemq.apache.org/components/artemis/"
  documentation: "https://activemq.apache.org/artemis/docs/latest/"
  repository: "https://github.com/apache/activemq-artemis"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Artemis is Apache-2.0 open source; managed broker offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "JMS", "AMQP"]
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
  latest_stable: "2.57.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "New JMS or AMQP brokers need high throughput with modern journaling and clustering from the ActiveMQ project.", evidence_ids: ["ev-002"]}
    - {statement: "Applications migrating from ActiveMQ Classic want the successor broker line with compatible client APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs replayable log streaming, or you cannot operate broker clusters and shared storage.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Artemis performance and features exceed Classic, but broker tuning, paging, and cluster replication remain operational work.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:rabbitmq, relation: alternative_to, status: conditional, conditions: "Both broker messages with routing; Artemis is a Java JMS and AMQP broker while RabbitMQ is a multi-protocol Erlang broker.", evidence_ids: ["ev-002"]}
  - {target_id: tech:apache-pulsar, relation: alternative_to, status: conditional, conditions: "Both deliver messages between producers and consumers; Artemis is a traditional broker while Pulsar is a distributed log-based system.", evidence_ids: ["ev-002"]}
  - target_id: "tech:activemq"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Artemis is the successor broker line to ActiveMQ Classic within the Apache ActiveMQ project."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Configure Artemis security roles and TLS before exposing ports, and scope address permissions per producing application."
lock_in:
  level: low
  notes: "Apache-2.0 broker on standard JMS and AMQP APIs; Artemis-specific address settings and interceptors shape migration."
evidence:
  - {id: ev-001, claim: "Apache Artemis GitHub repository publishes Artemis under the Apache License 2.0.", source_url: "https://github.com/apache/activemq-artemis", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Artemis documentation covers brokers, addresses, queues, journaling, and clustering.", source_url: "https://activemq.apache.org/artemis/docs/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.57.0 confirmed via Official Apache Artemis download page: 'This is the current Artemis release' 2.57.0; Maven Central artemis-server release 2.57.0 agrees. (accessed 2026-12-12).", "source_url": "https://activemq.apache.org/components/artemis/download/", "source_tier": "tier1_official_primary", "version_scope": "2.57.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Artemis managed offerings and Classic-to-Artemis migration tooling were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["tarball download", "Docker"]
  primary_workflows: ["Create addresses and queues for producers", "Cluster brokers with replication", "Manage brokers via the Artemis console"]
---

# Apache Artemis

## Overview
Apache Artemis is the modern message broker from the ActiveMQ project. It serves JMS and AMQP clients through addresses and queues, persists messages to an asynchronous journal with paging for slow consumers, and clusters brokers for high availability.

## When to use
- New JMS or AMQP brokers need high throughput with modern journaling and clustering from the ActiveMQ project.
- Applications migrating from ActiveMQ Classic want the successor broker line with compatible client APIs.

## When to avoid
- Your workload needs replayable log streaming, or you cannot operate broker clusters and shared storage.

## Installation and setup
```bash
docker run -d --name artemis -p 61616:61616 -p 8161:8161 -e ARTEMIS_USER=admin -e ARTEMIS_PASSWORD=secret apache/activemq-artemis:latest
```

## Configuration and usage
```xml
<address name="orders">
  <anycast>
    <queue name="orders.queue"/>
  </anycast>
</address>
```

## Limitations and trade-offs
- Artemis performance and features exceed Classic, but broker tuning, paging, and cluster replication remain operational work.
- Paging, address settings, and replication topology need capacity planning; mis-tuned journals surface as latency under load.

## Security and trust
- Configure Artemis security roles and TLS before exposing ports, and scope address permissions per producing application.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Artemis managed offerings and Classic-to-Artemis migration tooling were not verified in this record.
