---
schema_version: "2.0.0"
id: "tech:rabbitmq"
record_revision: 2
kind: "framework"
name: "RabbitMQ"
aliases: ["rabbitmq-server"]
summary: "Mature multi-protocol message broker (AMQP 0-9-1, AMQP 1.0, MQTT, STOMP, Stream) with quorum queues and exchange-based routing."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source", "messaging", "distributed-systems"]
maintainer:
  name: "VMware / Broadcom RabbitMQ team"
  type: "company"
  url: "https://www.rabbitmq.com"
external_ids:
  github_repo: "rabbitmq/rabbitmq-server"
  context7_id: "/rabbitmq/rabbitmq-server"
links:
  official_site: "https://www.rabbitmq.com"
  documentation: "https://www.rabbitmq.com/docs"
  repository: "https://github.com/rabbitmq/rabbitmq-server"
  changelog: "https://github.com/rabbitmq/rabbitmq-server/releases"
  security_advisories: "https://github.com/rabbitmq/rabbitmq-server/security/advisories"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Core server and tier-1 plugins are MPL-2.0 open source per LICENSE; some OCF files are Apache-2.0 and commercial support is separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Erlang", "Elixir"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained broker; v4.4.1 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.4.1"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need AMQP 0-9-1 exchanges/bindings, classic mirrored/quorum queues, or MQTT/STOMP protocol bridging."
      evidence_ids: ["ev-002"]
    - statement: "You need a proven broker with publisher confirms, dead-lettering, and a mature management UI/API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a single tiny binary for edge pub/sub without Erlang/VM operations (prefer NATS)."
      evidence_ids: ["ev-002"]
    - statement: "Your model is a retained partitioned log with consumer-group replay (prefer Kafka or JetStream)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich routing and protocol breadth traded against Erlang VM operational complexity and heavier footprint than NATS."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nats"
    relation: "alternative_to"
    source_version_range: ">=4.4"
    target_version_range: ">=2.15"
    conditions: "NATS favours subjects/JetStream simplicity; RabbitMQ favours AMQP exchanges and multi-protocol support."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=4.4"
    target_version_range: null
    conditions: "Official rabbitmq container images run single-node and clustered brokers in Docker/Kubernetes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RabbitMQ runs as a stateful broker workload on Kubernetes using persistent storage and service discovery."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: 6
  permissions_required: ["network_listen_5672_15672", "tls_client_auth", "cluster_cookie_secret"]
  trust_notes: "Disable the default guest user for anything beyond localhost, require TLS for AMQP/MQTT, and protect the Erlang cluster cookie and management API credentials."
evidence:
  - id: "ev-001"
    claim: "RabbitMQ server v4.4.1 is released on GitHub; LICENSE states core/tier-1 code is MPL-2.0 with some Apache-2.0 files."
    source_url: "https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.4.1"
    source_tier: "tier1_official_primary"
    version_scope: "4.4.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official RabbitMQ documentation covers AMQP 0-9-1, quorum queues, publisher confirms, clustering, and MQTT/STOMP plugins."
    source_url: "https://www.rabbitmq.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for RabbitMQ lists versioned releases and changes."
    source_url: "https://github.com/rabbitmq/rabbitmq-server/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for RabbitMQ describes the product, its features, and intended use."
    source_url: "https://www.rabbitmq.com"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact plugin set included in a given container image tag should be checked against that release's CHANGELOG."
spec:
  domain: "messaging_pubsub_streaming"
  primary_languages: ["Erlang", "Elixir"]
  rendering_or_execution_model: "Exchange/binding routing to classic and quorum queues over AMQP 0-9-1, AMQP 1.0, MQTT, and STOMP"
  install_command: "docker run -p 5672:5672 -p 15672:15672 rabbitmq:4.4.1-management"
  routing_model: "exchange_binding_key_routing"
  deployment_targets: ["kubernetes", "linux", "cloud", "docker"]
  built_in_capabilities: ["amqp_091", "quorum_queues", "publisher_confirms", "dead_lettering", "mqtt_stomp_plugins", "management_api"]
  starter_cli: "rabbitmqctl"
---

# RabbitMQ

## Overview
RabbitMQ is the long-running multi-protocol message broker. Producers publish to exchanges; bindings route messages by routing key/topic/headers into queues that consumers pull from. The 4.x line keeps AMQP 0-9-1 as the core protocol, adds quorum queues (Raft-replicated) for durability, and supports MQTT, STOMP, AMQP 1.0, and stream queues through plugins.

## When to use
- Enterprise messaging with exchange routing, publisher confirms, and dead-letter exchanges.
- Polyglot clients that need AMQP/MQTT/STOMP from one broker.
- Workloads needing replicated quorum queues with consumer acknowledgements.

## When to avoid
- Minimal edge deployments where a single static binary (NATS) is operationally simpler.
- Kafka-style retained-log analytics with partition replay as the primary model.

## Installation and setup

```bash
docker run -p 5672:5672 -p 15672:15672 rabbitmq:4.4.1-management
# Management UI: http://127.0.0.1:15672 (guest/guest on localhost only)
```

For production, pin the same `4.4.1` image digest and configure TLS plus non-default users.

## Configuration and usage
Declare topology with quorum queues and confirm-aware publishing (conceptual AMQP flow):

```bash
rabbitmq-diagnostics ping
rabbitmqctl status
rabbitmq-plugins enable rabbitmq_mqtt   # optional MQTT protocol support
```

```python
# pika-style sketch: declare a durable quorum queue and publish persistently
channel.queue_declare(queue="jobs", durable=True,
                      arguments={"x-queue-type": "quorum"})
channel.basic_publish(exchange="", routing_key="jobs",
                      body=b"job-1",
                      properties=pika.BasicProperties(delivery_mode=2))
```

## Limitations and trade-offs
- Erlang VM clustering, upgrades, and cookie handling are specialist operations.
- Classic mirrored queues are legacy; new HA designs should use quorum queues.
- Throughput/memory tuning (lazy queues, flow control) needs broker expertise at scale.

## Security and trust
- Remove or password-protect the default `guest` user outside localhost.
- The management API and Erlang distribution ports are high-value targets: firewall and TLS them.
- Rotate the cluster cookie and credentials like database secrets.

## Version notes
- `v4.4.1` is the latest verified stable release as of 2026-12-11.
- Minor upgrades can change plugin defaults; review the release notes before rolling clusters.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v4.4.1`; MPL-2.0 core licence | GitHub releases / LICENSE | 2026-12-11 |
| `ev-002` | AMQP, quorum queues, clustering, MQTT/STOMP | rabbitmq.com/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Per-image plugin inclusions should be checked in the release changelog.
