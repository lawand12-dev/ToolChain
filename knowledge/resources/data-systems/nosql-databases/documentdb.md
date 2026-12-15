---
schema_version: "2.0.0"
id: tech:documentdb
record_revision: 2
kind: cloud_service
name: "Amazon DocumentDB"
aliases: []
summary: "AWS managed MongoDB-compatible document database service providing clustered JSON storage without operating MongoDB infrastructure."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "managed-saas", "api-first", "distributed-systems"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/documentdb/"
  documentation: "https://docs.aws.amazon.com/documentdb/latest/developerguide/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon DocumentDB is a proprietary AWS managed service billed by usage; instance and I/O pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Amazon DocumentDB Standard (pay-per-use I/O configuration)
      price_usd_month: null
      summary: Usage-based; billed for on-demand instances, database I/O, database storage, and backup storage. Designed for low to moderate I/O consumption.
    - name: Amazon DocumentDB I/O-Optimized (I/O included configuration)
      price_usd_month: null
      summary: Usage-based; billed for on-demand instances, database storage, and backup storage, with database I/O operations included. Designed for I/O-intensive applications or price predictability.
platforms: ["cloud"]
languages: ["MongoDB wire protocol", "Python"]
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
    - {statement: "AWS applications needing MongoDB-compatible document storage without operating replica sets or storage engines.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads migrating from MongoDB that accept DocumentDB query and API differences on AWS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need full MongoDB feature parity, self-hosted MongoDB, or multi-cloud operation outside AWS.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "DocumentDB removes operations, at the cost of MongoDB API subset differences and AWS-specific clustering and I/O billing.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both store JSON-like documents; DocumentDB is AWS managed MongoDB-compatible service while MongoDB can be self-hosted with full feature surface.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cosmosdb, relation: alternative_to, status: conditional, conditions: "Both are managed document services; DocumentDB targets MongoDB compatibility on AWS while Cosmos DB offers multiple APIs on Azure.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dynamodb, relation: alternative_to, status: conditional, conditions: "DynamoDB is AWS's serverless key-value and document service, an alternative managed NoSQL offering to DocumentDB.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use IAM and TLS for DocumentDB connections, scope database users per application, and store master credentials in AWS Secrets Manager."
lock_in:
  level: high
  notes: "AWS cluster APIs, storage behaviour, and MongoDB subset differences bind workloads to AWS despite wire compatibility."
evidence:
  - {id: ev-001, claim: "AWS describes Amazon DocumentDB as a managed MongoDB-compatible document database service.", source_url: https://aws.amazon.com/documentdb/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Amazon DocumentDB documentation covers clusters, compatibility, migrations, and administration.", source_url: https://docs.aws.amazon.com/documentdb/latest/developerguide/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "AWS describes Amazon DocumentDB as a managed MongoDB-compatible document database service offered under AWS proprietary service terms."
    source_url: "https://aws.amazon.com/documentdb/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:documentdb: pricing.tiers (source: https://aws.amazon.com/documentdb/pricing/).'
    source_url: https://aws.amazon.com/documentdb/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact DocumentDB pricing tiers, instance limits, and API compatibility gaps per version were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["MongoDB wire protocol", "AWS API"]
  auth_methods: ["IAM", "Database credentials", "TLS client certificates"]
---

# Amazon DocumentDB

## Overview
Amazon DocumentDB is AWS's managed document database with a MongoDB-compatible wire protocol. Clusters replicate storage across Availability Zones while applications use MongoDB drivers, accepting documented compatibility differences from MongoDB itself.

## When to use
- AWS applications needing MongoDB-compatible document storage without operating replica sets or storage engines.
- Workloads migrating from MongoDB that accept DocumentDB query and API differences on AWS.

## When to avoid
- You need full MongoDB feature parity, self-hosted MongoDB, or multi-cloud operation outside AWS.

## Installation and setup
```bash
aws docdb create-db-cluster --db-cluster-identifier orders --master-username dbadmin --master-user-password "$DB_PASSWORD" --engine docdb
```

## Configuration and usage
```python
from pymongo import MongoClient
client = MongoClient('mongodb://dbadmin:***@cluster-endpoint:27017/orders?tls=true')
client.orders.insert_one({'id': 1, 'amount': 19.99})
```

## Limitations and trade-offs
- DocumentDB removes operations, at the cost of MongoDB API subset differences and AWS-specific clustering and I/O billing.
- DocumentDB is MongoDB-compatible, not MongoDB: aggregation features, transaction scope, and index behaviour must be tested against the target version.

## Security and trust
- Use IAM and TLS for DocumentDB connections, scope database users per application, and store master credentials in AWS Secrets Manager.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact DocumentDB pricing tiers, instance limits, and API compatibility gaps per version were not verified in this record.
