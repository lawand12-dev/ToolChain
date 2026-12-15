---
schema_version: "2.0.0"
id: tech:pubsub
record_revision: 2
kind: cloud_service
name: "Google Cloud Pub/Sub"
aliases: ["Pub/Sub", "Cloud Pub/Sub"]
summary: "Google Cloud managed messaging service providing globally distributed publish/subscribe topics and subscriptions with at-least-once delivery."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "managed-saas", "api-first", "serverless"]
maintainer:
  name: "Google"
  type: company
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com/pubsub"
  documentation: "https://cloud.google.com/pubsub/docs"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Google Cloud Pub/Sub is a proprietary managed service billed by usage; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Message delivery throughput $40 per TiB after first 10 GiB/month free per billing account; BigQuery and Cloud Storage subscriptions $50 per TiB; Lite storage $0.04/GiB-month-zone.
platforms: ["cloud"]
languages: ["gRPC", "REST", "Python", "Go"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are on Google Cloud and need managed pub/sub fan-out to many independent subscribers.", evidence_ids: ["ev-002"]}
    - {statement: "Event ingestion needs globally distributed topics with at-least-once delivery and dead-letter policies.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a self-hosted broker, strict ordering for all traffic, or replay/log semantics of Kafka.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "At-least-once delivery requires idempotent consumers; global replication and retention limits differ from self-managed logs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Both distribute events to subscribers; Pub/Sub is Google-managed pub/sub while Kafka is a self-hosted replayable log.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rabbitmq, relation: alternative_to, status: conditional, conditions: "Both move messages asynchronously; Pub/Sub is a managed global pub/sub service while RabbitMQ is a routable broker you operate.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqs, relation: alternative_to, status: conditional, conditions: "Both are managed messaging services; Pub/Sub supports publish/subscribe topics while SQS provides message queues between decoupled components.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use Google Cloud IAM service accounts with publish and subscribe roles scoped per topic; never embed keys in client applications."
lock_in:
  level: high
  notes: "Topic and subscription APIs, ordering keys, and Google IAM bind workloads to Google Cloud."
evidence:
  - {id: ev-001, claim: "Google describes Cloud Pub/Sub as a managed messaging service for scalable event ingestion and delivery.", source_url: "https://cloud.google.com/pubsub", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Pub/Sub documentation covers topics, subscriptions, ordering keys, dead-letter policies, and client libraries.", source_url: "https://cloud.google.com/pubsub/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Google Cloud site presents Pub/Sub as a managed messaging service for event ingestion and delivery."
    source_url: "https://cloud.google.com/pubsub"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:pubsub: pricing.tiers (source: https://cloud.google.com/pubsub/pricing?hl=es-419).'
    source_url: https://cloud.google.com/pubsub/pricing?hl=es-419
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Pub/Sub pricing tiers, quotas, and regional availability were not verified in this record."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "gRPC", "Client SDKs"]
  auth_methods: ["Google Cloud IAM", "OAuth 2.0"]
---

# Google Cloud Pub/Sub

## Overview
Google Cloud Pub/Sub is a globally distributed managed messaging service built around topics and subscriptions. Publishers write messages to topics and independent subscriptions deliver them at-least-once to subscribers with acknowledgement deadlines and dead-letter policies.

## When to use
- You are on Google Cloud and need managed pub/sub fan-out to many independent subscribers.
- Event ingestion needs globally distributed topics with at-least-once delivery and dead-letter policies.

## When to avoid
- You need a self-hosted broker, strict ordering for all traffic, or replay/log semantics of Kafka.

## Installation and setup
```bash
gcloud pubsub topics create orders
gcloud pubsub subscriptions create orders-sub --topic=orders
```

## Configuration and usage
```bash
gcloud pubsub topics publish orders --message='{"order_id":1}'
gcloud pubsub subscriptions pull --auto-ack orders-sub
```

## Limitations and trade-offs
- At-least-once delivery requires idempotent consumers; global replication and retention limits differ from self-managed logs.
- Message retention, ack deadlines, and schema validation are configured per topic and subscription; default expiry can drop undelivered messages.

## Security and trust
- Use Google Cloud IAM service accounts with publish and subscribe roles scoped per topic; never embed keys in client applications.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Pub/Sub pricing tiers, quotas, and regional availability were not verified in this record.
