---
schema_version: "2.0.0"
id: tech:apache-pulsar
record_revision: 1
kind: framework
name: "Apache Pulsar"
aliases: ["Pulsar"]
summary: "Distributed messaging and streaming platform combining publish/subscribe and queueing over segmented topics with geo-replication and tiered storage."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "distributed-systems", "open-source", "self-hosted", "api-first"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://pulsar.apache.org"
external_ids:
  context7_id: "/apache/pulsar"
  github_repo: apache/pulsar
links:
  official_site: "https://pulsar.apache.org"
  documentation: "https://pulsar.apache.org/docs/"
  repository: "https://github.com/apache/pulsar"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Pulsar is Apache-2.0 open source; managed Pulsar offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Go", "C++"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "5.0.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2016-08-31'
    - major: '2'
      status: eol
      released_at: '2018-10-26'
      snapshot_path: knowledge/versions/tech-apache-pulsar/2.md
      migration_url: https://endoflife.date/api/v1/products/apache-pulsar/releases/2.11
      eol_at: '2024-01-11'
    - major: '3'
      status: eol
      released_at: '2023-05-03'
      snapshot_path: knowledge/versions/tech-apache-pulsar/3.md
      migration_url: https://endoflife.date/api/v1/products/apache-pulsar/releases/2.11
      eol_at: '2024-12-05'
    - major: '4'
      status: eol
      released_at: '2024-10-21'
      snapshot_path: knowledge/versions/tech-apache-pulsar/4.md
      migration_url: https://endoflife.date/api/v1/products/apache-pulsar/releases/2.11
      eol_at: '2026-09-24'
    - major: '5'
      status: current
      released_at: '2026-10-05'
fit:
  use_when:
    - {statement: "You need pub/sub plus queueing semantics with per-message acknowledgement and multi-tenancy.", evidence_ids: ["ev-002"]}
    - {statement: "A streaming platform requires geo-replication, tiered storage, and schema governance across clusters.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team only needs a durable log with consumer offsets and cannot operate BookKeeper and Pulsar broker services.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pulsar adds BookKeeper storage and functions/worker services beyond brokers; the operational surface exceeds a single-process broker.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Both stream durable events over replicated topics; Pulsar adds native pub/sub and queueing semantics with BookKeeper storage.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rabbitmq, relation: alternative_to, status: conditional, conditions: "Both broker messages; Pulsar scales topics as segmented logs with geo-replication while RabbitMQ focuses on routed queues.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable Pulsar authentication and authorization for non-local deployments; unauthenticated clients can publish and subscribe in standalone mode."
lock_in:
  level: low
  notes: "Apache-2.0 platform with standard clients; topic configuration and schema policies remain Pulsar-specific."
evidence:
  - {id: ev-001, claim: "Apache Pulsar GitHub repository publishes Pulsar under the Apache License 2.0.", source_url: "https://github.com/apache/pulsar", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Pulsar documentation describes topics, subscriptions, BookKeeper storage, geo-replication, and tiered storage.", source_url: "https://pulsar.apache.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms apache/pulsar latest stable version 5.0.1 (accessed 2026-12-12).","source_url":"https://github.com/apache/pulsar/releases/tag/v5.0.1","source_tier":"tier2_registry_advisory","version_scope":"5.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:apache-pulsar: versions.tracked_majors (source: https://github.com/apache/pulsar/releases).'
    source_url: https://github.com/apache/pulsar/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/apache-pulsar/releases/2.11). endoflife.date product ''apache-pulsar'' (https://endoflife.date/api/v1/products/apache-pulsar), latest c…'
    source_url: https://endoflife.date/api/v1/products/apache-pulsar/releases/2.11
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/apache/pulsar/releases?per_page=100&page=1). github releases apache/pulsar: major 1 last tag v1.18 published 2017-06-17; major 2 first tag v2.2…'
    source_url: https://api.github.com/repos/apache/pulsar/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Pulsar standalone image tags and managed service versions should be confirmed at install time."
spec:
  domain: "messaging_event_streaming"
  primary_languages: ["Java", "Go", "C++"]
  rendering_or_execution_model: "Segmented topics over BookKeeper-backed storage with publish/subscribe and queue subscriptions"
  install_command: "docker run -d -p 6650:6650 -p 8080:8080 apachepulsar/pulsar:latest bin/pulsar standalone"
  routing_model: "topic_partitions_with_subscription_fanout"
  deployment_targets: ["kubernetes", "linux", "cloud"]
  built_in_capabilities: ["geo_replication", "tiered_storage", "schema_registry", "multi_tenancy"]
  starter_cli: "pulsar-admin"
---

# Apache Pulsar

## Overview
Apache Pulsar is a distributed messaging and streaming platform that separates broker ingress from BookKeeper storage. Topics are segmented logs served with publish/subscribe and queue subscriptions, plus geo-replication, tiered storage, and schema governance across clusters.

## When to use
- You need pub/sub plus queueing semantics with per-message acknowledgement and multi-tenancy.
- A streaming platform requires geo-replication, tiered storage, and schema governance across clusters.

## When to avoid
- Your team only needs a durable log with consumer offsets and cannot operate BookKeeper and Pulsar broker services.

## Installation and setup
```bash
docker run -d --name pulsar -p 6650:6650 -p 8080:8080 apachepulsar/pulsar:latest bin/pulsar standalone
```

## Configuration and usage
```bash
pulsar-admin topics create persistent://public/default/orders
pulsar-client produce -t orders -m '{"order_id":1}'
pulsar-client consume -t orders -s orders-sub -n 1
```

## Limitations and trade-offs
- Pulsar adds BookKeeper storage and functions/worker services beyond brokers; the operational surface exceeds a single-process broker.
- Subscription types (exclusive, failover, shared) change delivery semantics; choose subscription type per workload in design.

## Security and trust
- Enable Pulsar authentication and authorization for non-local deployments; unauthenticated clients can publish and subscribe in standalone mode.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Pulsar standalone image tags and managed service versions should be confirmed at install time.
