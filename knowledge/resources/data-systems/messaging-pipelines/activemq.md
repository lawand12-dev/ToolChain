---
schema_version: "2.0.0"
id: tech:activemq
record_revision: 2
kind: developer_tool
name: "Apache ActiveMQ"
aliases: ["ActiveMQ"]
summary: "Java message broker providing JMS queues and topics, multiple wire protocols, clustering, and store-and-forward delivery for applications."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "open-source", "self-hosted", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://activemq.apache.org"
external_ids:
  github_repo: apache/activemq
links:
  official_site: "https://activemq.apache.org/"
  documentation: "https://activemq.apache.org/components/classic/documentation"
  repository: "https://github.com/apache/activemq"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache ActiveMQ Classic is Apache-2.0 open source; managed broker offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "JMS"]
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
  latest_stable: "6.4.0"
  lts: null
  tracked_majors:
    - major: "6"
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "Java applications need a self-hosted JMS broker with queues, topics, and durable store-and-forward delivery.", evidence_ids: ["ev-002"]}
    - {statement: "Existing JMS estates must keep standard APIs while consolidating onto an Apache broker.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are standardizing new messaging on the ActiveMQ Artemis line, or you need log-based replayable streaming.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Classic ActiveMQ carries legacy broker design and configuration; new deployments often evaluate Artemis as its successor line.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:rabbitmq, relation: alternative_to, status: conditional, conditions: "Both broker messages to workers; ActiveMQ Classic centers on JMS while RabbitMQ centers on AMQP routing and exchanges.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Both move messages between systems; ActiveMQ is a traditional broker while Kafka is a replayable partitioned log.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:java", relation: "requires", source_version_range: null, target_version_range: null, conditions: "ActiveMQ Classic 6.4.0 lists Java compatibility 17, 21, and 25 (25+ recommended for Virtual Threads).", status: "verified", evidence_ids: ["ev-004"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Disable or authenticate the management interface, enable broker authentication and TLS, and scope queue permissions per application."
lock_in:
  level: low
  notes: "Apache-2.0 broker speaking JMS and AMQP; broker XML configuration and plugins shape operational migration effort."
evidence:
  - {id: ev-001, claim: "Apache ActiveMQ GitHub repository publishes ActiveMQ under the Apache License 2.0.", source_url: "https://github.com/apache/activemq", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official ActiveMQ Classic documentation covers brokers, queues, topics, persistence, and clustering.", source_url: "https://activemq.apache.org/components/classic/documentation", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 6.4.0 confirmed via Official ActiveMQ homepage news: 'ActiveMQ 6.4.0 Release ... starting the 6.4.x series' (Oct 27 2026); GitHub latest release tag activemq-6.4.0 and Maven Central activemq-broker release 6.4.0 agree. Classic 5.19.x…", "source_url": "https://activemq.apache.org/", "source_tier": "tier1_official_primary", "version_scope": "6.4.0", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official ActiveMQ Classic 6.4.0 download page lists Java compatibility: 17, 21, 25 (25+ recommended for Virtual Threads).", source_url: "https://activemq.apache.org/components/classic/download/classic-06-04-00", source_tier: "tier1_official_primary", version_scope: "6.4.0", observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "ActiveMQ Classic migration guidance toward Artemis and managed offerings were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["tarball download", "Docker"]
  primary_workflows: ["Send and receive on JMS queues and topics", "Configure broker persistence and clustering", "Monitor queues via the web console"]
---

# Apache ActiveMQ

## Overview
Apache ActiveMQ Classic is a Java message broker implementing JMS queues and topics with store-and-forward persistence. It speaks several protocols including AMQP, OpenWire, and MQTT, supports clustering for availability, and is the long-running classic line alongside Artemis.

## When to use
- Java applications need a self-hosted JMS broker with queues, topics, and durable store-and-forward delivery.
- Existing JMS estates must keep standard APIs while consolidating onto an Apache broker.

## When to avoid
- You are standardizing new messaging on the ActiveMQ Artemis line, or you need log-based replayable streaming.

## Installation and setup
```bash
docker run -d --name activemq -p 61616:61616 -p 8161:8161 apache/activemq-classic:latest
```

## Configuration and usage
```xml
<beans xmlns="http://www.springframework.org/schema/beans">
  <broker xmlns="http://activemq.apache.org/schema/1.0" brokerName="localhost" persistent="true">
    <persistenceAdapter><kahaDB directory="${data-directory}/kahadb"/></persistenceAdapter>
  </broker>
</beans>
```

## Limitations and trade-offs
- Classic ActiveMQ carries legacy broker design and configuration; new deployments often evaluate Artemis as its successor line.
- Classic broker internals and XML configuration reflect its era; evaluate Artemis for new brokers needing modern performance.

## Security and trust
- Disable or authenticate the management interface, enable broker authentication and TLS, and scope queue permissions per application.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. ActiveMQ Classic migration guidance toward Artemis and managed offerings were not verified in this record.
