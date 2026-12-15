---
schema_version: "2.0.0"
id: tech:eventbridge
record_revision: 2
kind: cloud_service
name: "Amazon EventBridge"
aliases: ["EventBridge"]
summary: "AWS serverless event bus routing events from AWS services and applications to targets through rules, schemata, and event patterns."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "serverless", "managed-saas", "api-first", "workflows"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/eventbridge/"
  documentation: "https://docs.aws.amazon.com/eventbridge/latest/userguide/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon EventBridge is a proprietary AWS managed service billed by usage; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Custom event buses example: ingress first 5,000 GB at $0.18/GB then $0.12/GB, egress $0.05/GB, event evaluation $0.15 per million events.'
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
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "AWS-native producers need serverless event routing to Lambda, queues, or SaaS targets without running brokers.", evidence_ids: ["ev-002"]}
    - {statement: "Cross-account or cross-service events must be filtered by pattern and delivered with retries and dead-letter handling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs durable replayable streaming, ordered partitions, or broker semantics outside AWS.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "EventBridge simplifies routing but ties event patterns, targets, and IAM controls to AWS managed infrastructure.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:sqs, relation: integrates_with, status: conditional, conditions: "EventBridge rules commonly target SQS queues as downstream consumers of routed events.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Both move events between systems; EventBridge is a managed AWS router while Kafka is a replayable partitioned log.", evidence_ids: ["ev-002"]}
  - {target_id: tech:aws-lambda, relation: integrates_with, status: conditional, conditions: "EventBridge rules commonly target Lambda functions as the handlers for routed events.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope IAM policies per bus and target, validate event schemas, and use dead-letter queues so failed deliveries are auditable."
lock_in:
  level: high
  notes: "Event patterns, buses, and target integrations are AWS-specific; producers coupled to EventBridge schemas need an abstraction layer."
evidence:
  - {id: ev-001, claim: "AWS describes Amazon EventBridge as a serverless event bus for routing events from AWS services and applications.", source_url: "https://aws.amazon.com/eventbridge/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official EventBridge documentation covers event buses, rules, event patterns, targets, and schema registry.", source_url: "https://docs.aws.amazon.com/eventbridge/latest/userguide/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "AWS describes Amazon EventBridge as a serverless event bus service offered under AWS proprietary terms."
    source_url: "https://aws.amazon.com/eventbridge/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:eventbridge: pricing.tiers (source: https://aws.amazon.com/eventbridge/pricing/).'
    source_url: https://aws.amazon.com/eventbridge/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "EventBridge pricing tiers, quotas, and regional availability were not verified in this record."
spec:
  service_model: "serverless"
  self_hostable: false
  api_styles: ["AWS SDKs", "EventBridge API"]
  auth_methods: ["IAM", "AWS Signature Version 4"]
---

# Amazon EventBridge

## Overview
Amazon EventBridge is AWS's serverless event bus. Producers publish events to buses, rules match events by pattern, and targets such as queues, functions, and partner services receive them with retries and optional dead-letter queues.

## When to use
- AWS-native producers need serverless event routing to Lambda, queues, or SaaS targets without running brokers.
- Cross-account or cross-service events must be filtered by pattern and delivered with retries and dead-letter handling.

## When to avoid
- Your workload needs durable replayable streaming, ordered partitions, or broker semantics outside AWS.

## Installation and setup
```bash
aws events create-event-bus --name orders-bus
aws events put-rule --name orders-rule --event-pattern '{"source":["shop.orders"]}'
```

## Configuration and usage
```bash
aws events put-events --entries '[{"Source":"shop.orders","DetailType":"order.created","Detail":"{\"order_id\":1}"}]'
```

## Limitations and trade-offs
- EventBridge simplifies routing but ties event patterns, targets, and IAM controls to AWS managed infrastructure.
- Delivery is at-least-once to targets; consumers must be idempotent and handle duplicate events.

## Security and trust
- Scope IAM policies per bus and target, validate event schemas, and use dead-letter queues so failed deliveries are auditable.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. EventBridge pricing tiers, quotas, and regional availability were not verified in this record.
