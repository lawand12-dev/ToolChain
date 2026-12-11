---
schema_version: "2.0.0"
id: "tech:nats"
record_revision: 1
kind: "framework"
name: "NATS"
aliases: ["nats-server", "nats-io"]
summary: "Lightweight high-performance messaging server by Synadia providing pub/sub, request-reply, queues, and JetStream durable streaming."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source", "messaging", "go", "distributed-systems"]
maintainer:
  name: "Synadia / NATS contributors"
  type: "company"
  url: "https://nats.io"
external_ids:
  purl: "pkg:golang/github.com/nats-io/nats-server/v2"
  github_repo: "nats-io/nats-server"
  context7_id: "/nats-io/nats-server"
links:
  official_site: "https://nats.io"
  documentation: "https://docs.nats.io/"
  repository: "https://github.com/nats-io/nats-server"
  changelog: "https://github.com/nats-io/nats-server/releases"
  security_advisories: "https://github.com/nats-io/nats-server/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server; optional commercial support/platforms from Synadia are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained messaging server; v2.15.3 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.15.3"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need low-latency pub/sub, request-reply, or queue groups between services with a small operational footprint."
      evidence_ids: ["ev-002"]
    - statement: "You need durable streams with replay and consumer acknowledgements via JetStream."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need AMQP 0-9-1 protocol compatibility or classic enterprise broker routing (prefer RabbitMQ)."
      evidence_ids: ["ev-002"]
    - statement: "Your workload is a long-retention distributed log needing Kafka's partitioning/rebalance model."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Single-binary simplicity and very high throughput, traded against subject-based (not topic-exchange) routing semantics."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:rabbitmq"
    relation: "alternative_to"
    source_version_range: ">=2.15"
    target_version_range: ">=4.4"
    conditions: "RabbitMQ speaks AMQP with exchanges/bindings; NATS uses subjects and JetStream streams."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:temporal"
    relation: "alternative_to"
    source_version_range: ">=2.15"
    target_version_range: ">=1.29"
    conditions: "Temporal is durable workflow execution; NATS is messaging/streaming without workflow semantics."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: ">=2.15"
    target_version_range: null
    conditions: "The NATS server and first-party Go client are written in Go."
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: "network_service"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_listen_4222", "tls_client_certs", "jetstream_storage"]
  trust_notes: "Default NATS is unauthenticated; require TLS plus users/permissions (or NKEYs/JWTs) and scope subjects per service before any shared deployment."
evidence:
  - id: "ev-001"
    claim: "NATS server v2.15.3 is released on GitHub under the Apache-2.0 License."
    source_url: "https://github.com/nats-io/nats-server/releases/tag/v2.15.3"
    source_tier: "tier1_official_primary"
    version_scope: "2.15.3"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official NATS documentation covers core pub/sub, queue groups, request-reply, JetStream streams/consumers, and clustering."
    source_url: "https://docs.nats.io/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for NATS lists versioned releases and changes."
    source_url: "https://github.com/nats-io/nats-server/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for NATS describes the product, its features, and intended use."
    source_url: "https://nats.io"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact JetStream storage limits and clustering behaviour for a given deployment should be validated against the server version in use."
spec:
  domain: "messaging_pubsub_streaming"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Subject-based pub/sub and queue groups with optional JetStream durable streams over TCP/TLS"
  install_command: "docker run -p 4222:4222 nats:2.15.3 -js"
  routing_model: "subject_wildcards_with_queue_groups"
  deployment_targets: ["kubernetes", "linux", "macos", "cloud", "edge"]
  built_in_capabilities: ["pubsub", "request_reply", "queue_groups", "jetstream_durable_streams", "clustering_and_leaf_nodes"]
  starter_cli: "nats"
---

# NATS

## Overview
NATS is a single-binary, Apache-2.0 messaging server from Synadia. Core NATS provides subject-based publish/subscribe, request-reply, and queue groups at very low latency; JetStream adds durable message storage, streams, and acknowledged consumers with replay. The same server runs from a laptop to clustered edge deployments.

## When to use
- Service-to-service events, telemetry ingestion, and command/request-reply with minimal operations.
- Durable streams where consumers must replay from a retained log (JetStream).
- Edge/IoT fan-out where a tiny footprint and leaf nodes matter.

## When to avoid
- AMQP 0-9-1 interoperability or exchange/binding routing (choose RabbitMQ).
- Long-retention partitioned log analytics modelled on Kafka semantics.

## Installation and setup

```bash
docker run -p 4222:4222 nats:2.15.3 -js
# JetStream (-js) enables durable streams on this server
```

Binary releases for the same version are published on GitHub.

## Configuration and usage
Publish/subscribe through a client library (Go shown):

```go
nc, _ := nats.Connect("nats://127.0.0.1:4222")
sub, _ := nc.Subscribe("sensor.temp", func(m *nats.Msg) {
    fmt.Println(string(m.Data))
})
nc.Publish("sensor.temp", []byte("22.5"))
nc.Flush()
```

Enable JetStream and create a durable stream/consumer with the `nats` CLI or client APIs for replayable delivery.

## Limitations and trade-offs
- Subject wildcards are powerful but not a substitute for AMQP exchange routing design.
- JetStream durability depends on storage sizing and cluster quorum choices.
- Core NATS without JetStream does not persist messages for offline consumers.

## Security and trust
- Never expose an unauthenticated 4222 listener beyond a trusted network.
- Use TLS everywhere and scope users to the subjects they may publish/subscribe.
- Protect JetStream storage volumes like any message log: they contain payloads.

## Version notes
- `v2.15.3` is the latest verified stable release as of 2026-12-11.
- Pin the server image/binary version; clients are separately versioned libraries.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.15.3`, Apache-2.0 license | GitHub releases | 2026-12-11 |
| `ev-002` | Pub/sub, queue groups, JetStream streams | docs.nats.io | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** JetStream limits for a specific deployment should be validated on the pinned version.
