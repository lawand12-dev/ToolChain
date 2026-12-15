---
schema_version: "2.0.0"
id: tech:dynamodb
record_revision: 2
kind: database_engine
name: "Amazon DynamoDB"
aliases: ["DynamoDB"]
summary: "AWS-managed serverless NoSQL database using key-value and document items, with single-digit-millisecond access at virtually any scale."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "managed-saas", "api-first", "distributed-systems"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/dynamodb/"
  documentation: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "DynamoDB is a proprietary AWS managed service billed by usage; pricing details were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: DynamoDB free tier
      price_usd_month: 0
      summary: 'Free monthly benefits per Region, per-payer account: 25 WCUs and 25 RCUs, 25 rWCUs for global tables deployed across two Regions, 25 GB storage, 2.5 million DynamoDB Streams read requests, and 1 GB data transfer out (15 GB for the first 12 '
platforms: ["cloud"]
languages: ["HTTP/JSON", "AWS SDKs"]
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
    - {statement: "You are already on AWS and need a fully managed key-value/document store with no cluster operations.", evidence_ids: ["ev-002"]}
    - {statement: "Your access patterns fit primary-key lookups and queries by partition key at high request volume.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs ad hoc joins, rich secondary querying, or complex transactions across many tables.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Data modeling is access-pattern driven; poor partition-key design causes hot partitions and throttling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both are NoSQL stores; DynamoDB is AWS-hosted key/document while MongoDB is a broader document database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cassandra, relation: alternative_to, status: conditional, conditions: "Both target high-scale key/document workloads; DynamoDB is fully managed by AWS.", evidence_ids: ["ev-002"]}
  - {target_id: tech:documentdb, relation: alternative_to, status: conditional, conditions: "Amazon DocumentDB is AWS's managed MongoDB-compatible document service, an alternative to DynamoDB's key-value model.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Use IAM least-privilege policies and encryption at rest; never embed AWS credentials in client applications."
lock_in:
  level: high
  notes: "Proprietary AWS APIs, consistency model, and PartiQL create significant vendor lock-in."
evidence:
  - {id: ev-001, claim: "AWS describes DynamoDB as a serverless NoSQL database service for key-value and document data at any scale.", source_url: "https://aws.amazon.com/dynamodb/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "AWS DynamoDB developer guide documents tables, items, queries, PartiQL, and transactions.", source_url: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "AWS describes DynamoDB as a serverless key-value and document database service offered under AWS proprietary terms."
    source_url: "https://aws.amazon.com/dynamodb/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:dynamodb: pricing.tiers (source: https://aws.amazon.com/dynamodb/pricing/).'
    source_url: https://aws.amazon.com/dynamodb/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "DynamoDB pricing tiers, quotas, and regional availability were not verified in this record."
spec:
  data_model: "key_value_and_document"
  query_languages: ["DynamoDB API", "PartiQL"]
  acid_support: true
  deployment_modes: ["managed"]
  wire_protocol: "HTTPS API"
---

# Amazon DynamoDB

## Overview
Amazon DynamoDB is AWS's managed serverless NoSQL database storing items in tables identified by partition and optional sort keys. It is designed for predictable single-digit-millisecond performance at large scale.

## When to use
- You are already on AWS and need a fully managed key-value/document store with no cluster operations.
- Your access patterns fit primary-key lookups and queries by partition key at high request volume.

## When to avoid
- Your workload needs ad hoc joins, rich secondary querying, or complex transactions across many tables.

## Installation and setup
```bash
docker run -p 8000:8000 amazon/dynamodb-local
```

## Configuration and usage
```bash
aws dynamodb create-table \
  --table-name notes \
  --attribute-definitions AttributeName=id,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --endpoint-url http://localhost:8000
```

## Limitations and trade-offs
- Data modeling is access-pattern driven; poor partition-key design causes hot partitions and throttling.
- Vendor lock-in is significant: APIs, consistency model, and PartiQL differ from portable NoSQL engines.

## Security and trust
- Use IAM least-privilege policies and encryption at rest; never embed AWS credentials in client applications.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; the engine version is vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AWS product page | Official source | 2026-12-11 |
| `ev-002` | AWS developer guide | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. DynamoDB pricing tiers, quotas, and regional availability were not verified in this record.
