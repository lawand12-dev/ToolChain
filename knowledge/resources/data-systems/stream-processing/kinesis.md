---
schema_version: "2.0.0"
id: tech:kinesis
record_revision: 2
kind: cloud_service
name: "Amazon Kinesis"
aliases: ["Amazon Kinesis Data Streams"]
summary: "Managed streaming data service ingesting high-volume records into reshardable streams for real-time analytics and processing."
primary_category: data-systems
subcategory: stream-processing
tags: ["messaging", "analytics", "managed-saas", "serverless", "distributed-systems"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/kinesis/"
  documentation: "https://docs.aws.amazon.com/kinesis/latest/dev/introduction.html"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon Kinesis is a paid AWS service billed by stream usage; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: On-demand Standard
      price_usd_month: null
      summary: Pay per GB of data written and read, plus an hourly charge per stream; optional charges apply for extended and long-term retention and Enhanced Fan-Out. Data-In records are rounded up to the nearest 1 KB; default retention is 24 hours.
    - name: On-demand Advantage
      price_usd_month: null
      summary: Pay per GB of data written and read, with an account-level minimum of 25 MB/s ingested and 25 MB/s retrieved across on-demand streams; no stream-hour charge. Extended retention is an additional charge; Enhanced Fan-Out has no additional cha
platforms: ["cloud"]
languages: ["Python", "Java", "REST API"]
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
    - {statement: "Applications need fully managed ingestion of ordered event streams with per-shard partitioning and retention.", evidence_ids: ["ev-002"]}
    - {statement: "Real-time pipelines must land on AWS destinations such as S3, OpenSearch, or Lambda consumers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosted streaming, open log formats you control, or replay beyond the configured retention window.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Managed streams remove broker operations, at the cost of AWS-only placement and shard-capacity planning.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Both ingest partitioned event streams; Kinesis is an AWS-managed service while Kafka is a self-hosted or managed open log.", evidence_ids: ["ev-002"]}
  - {target_id: tech:flink, relation: works_with, status: conditional, conditions: "Managed Flink and other processors consume Kinesis Data Streams through AWS connectors for stream analytics.", evidence_ids: ["ev-002"]}
  - {target_id: tech:confluent, relation: alternative_to, status: conditional, conditions: "Both provide managed streaming platforms; Kinesis is AWS-native while Confluent centers on Kafka ecosystems.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope IAM stream policies per producer and consumer, enable encryption, and isolate streams in private VPC endpoints where needed."
lock_in:
  level: high
  notes: "Managed AWS streams, shard model, and APIs create significant vendor lock-in despite standard record payloads."
evidence:
  - {id: ev-001, claim: "AWS publishes Amazon Kinesis as its managed service for collecting and processing streaming data in real time.", source_url: "https://aws.amazon.com/kinesis/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Kinesis documentation covers streams, shards, producers, consumers, and enhanced fan-out.", source_url: "https://docs.aws.amazon.com/kinesis/latest/dev/introduction.html", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "AWS publishes Amazon Kinesis as its managed service for collecting and processing streaming data in real time."
    source_url: "https://aws.amazon.com/kinesis/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Amazon Kinesis Data Streams pricing page lists pricing for the managed streaming service."
    source_url: "https://aws.amazon.com/kinesis/data-streams/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Kinesis regional availability, pricing tiers, and shard quotas were not verified in this record."
spec:
  service_model: "serverless"
  self_hostable: false
  api_styles: ["AWS API", "SDKs"]
  auth_methods: ["IAM"]
---

# Amazon Kinesis

## Overview
Amazon Kinesis Data Streams is a managed service for streaming data. Producers put records into shards of a stream, consumers read them in near-real time with pull or fan-out delivery, and AWS handles replication and scaling behind the API.

## When to use
- Applications need fully managed ingestion of ordered event streams with per-shard partitioning and retention.
- Real-time pipelines must land on AWS destinations such as S3, OpenSearch, or Lambda consumers.

## When to avoid
- You require self-hosted streaming, open log formats you control, or replay beyond the configured retention window.

## Installation and setup
```bash
pip install boto3
```

## Configuration and usage
```python
import boto3, json
kinesis = boto3.client('kinesis', region_name='us-east-1')
kinesis.create_stream(StreamName='orders', ShardCount=2)
kinesis.put_record(StreamName='orders', Data=json.dumps({'id': 1}), PartitionKey='42')
```

## Limitations and trade-offs
- Managed streams remove broker operations, at the cost of AWS-only placement and shard-capacity planning.
- Shards cap throughput per partition key; hot keys and retention limits must be planned before production traffic.

## Security and trust
- Scope IAM stream policies per producer and consumer, enable encryption, and isolate streams in private VPC endpoints where needed.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Kinesis regional availability, pricing tiers, and shard quotas were not verified in this record.
