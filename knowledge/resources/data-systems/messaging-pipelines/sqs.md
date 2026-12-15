---
schema_version: "2.0.0"
id: tech:sqs
record_revision: 2
kind: cloud_service
name: "Amazon SQS"
aliases: ["SQS"]
summary: "AWS-managed message queue service providing standard and FIFO queues with at-least-once delivery for decoupling distributed components."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "managed-saas", "api-first", "serverless"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/sqs/"
  documentation: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon SQS is a proprietary AWS managed service billed by usage; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Amazon SQS Free Tier
      price_usd_month: null
      summary: Usage-based; 1 million Amazon SQS requests free each month across regions (except GovCloud); unused free usage does not roll over.
platforms: ["cloud"]
languages: ["AWS SDKs"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are already on AWS and need managed queues to decouple services without running brokers.", evidence_ids: ["ev-002"]}
    - {statement: "Producers and consumers need FIFO ordering and deduplication for selected queues.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs durable replayable event streaming or low-latency pub/sub fan-out from a log-based system.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Standard queues offer at-least-once, best-effort ordering; only FIFO queues guarantee order and deduplication, at throughput trade-offs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:rabbitmq, relation: alternative_to, status: conditional, conditions: "Both queue messages for workers; SQS is AWS-managed while RabbitMQ is a self-hosted broker with routing.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Both move messages between systems; SQS is a managed work queue while Kafka is a replayable partitioned log.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nats"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "NATS is a self-hostable high-throughput messaging system while SQS is an AWS-managed work queue service."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Apply least-privilege IAM and queue policies; dead-letter queues and visibility timeouts should be reviewed as delivery controls too."
lock_in:
  level: high
  notes: "Queue APIs, FIFO semantics, and AWS IAM integration create significant vendor lock-in."
evidence:
  - {id: ev-001, claim: "AWS describes Amazon SQS as a managed message queuing service for decoupling distributed components.", source_url: "https://aws.amazon.com/sqs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official SQS documentation covers standard and FIFO queues, visibility timeouts, dead-letter queues, and SDK access.", source_url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Amazon SQS page describes the managed message queuing service for decoupling distributed components."
    source_url: "https://aws.amazon.com/sqs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:sqs: pricing.tiers (source: https://aws.amazon.com/sqs/pricing/).'
    source_url: https://aws.amazon.com/sqs/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "SQS pricing tiers, quotas, and regional availability were not verified in this record."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["Query API", "AWS SDKs"]
  auth_methods: ["IAM", "AWS Signature Version 4"]
---

# Amazon SQS

## Overview
Amazon SQS is AWS's managed message queue service with standard and FIFO queue types. Producers send messages that consumers receive with visibility timeouts, retries, and dead-letter queues, decoupling services without operating brokers.

## When to use
- You are already on AWS and need managed queues to decouple services without running brokers.
- Producers and consumers need FIFO ordering and deduplication for selected queues.

## When to avoid
- Your workload needs durable replayable event streaming or low-latency pub/sub fan-out from a log-based system.

## Installation and setup
```bash
aws sqs create-queue --queue-name orders
```

## Configuration and usage
```bash
aws sqs send-message \
  --queue-url "$QUEUE_URL" \
  --message-body '{"order_id":1}'
```

## Limitations and trade-offs
- Standard queues offer at-least-once, best-effort ordering; only FIFO queues guarantee order and deduplication, at throughput trade-offs.
- Long polling, visibility timeout, and redrive policies determine delivery behavior; tune them per queue workload.

## Security and trust
- Apply least-privilege IAM and queue policies; dead-letter queues and visibility timeouts should be reviewed as delivery controls too.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. SQS pricing tiers, quotas, and regional availability were not verified in this record.
