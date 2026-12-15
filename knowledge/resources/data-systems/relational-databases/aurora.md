---
schema_version: "2.0.0"
id: tech:aurora
record_revision: 2
kind: database_engine
name: "Amazon Aurora"
aliases: ["Aurora"]
summary: "AWS-managed MySQL- and PostgreSQL-compatible relational database using a distributed storage layer separated from compute."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "managed-saas", "distributed-systems"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/aurora/"
  documentation: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon Aurora is a proprietary AWS managed service billed by usage; pricing tiers and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free plan
      price_usd_month: null
      summary: No cost; usage-based access to Aurora PostgreSQL serverless instances, up to 4 ACUs and 1 GiB of storage per cluster.
    - name: Paid plan
      price_usd_month: null
      summary: Usage-based; capacity can increase up to 384 ACUs and storage automatically scales up to 256 TiB.
platforms: ["cloud"]
languages: ["SQL"]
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
    - {statement: "You are already on AWS and need a managed MySQL- or PostgreSQL-compatible relational database with fast failover.", evidence_ids: ["ev-002"]}
    - {statement: "Your workload benefits from storage that scales independently of compute instances.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a self-hosted engine or control over the storage layer and multi-cloud portability.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The Aurora storage layer is AWS-proprietary; SQL compatibility helps migration but storage and operations lock in.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Amazon Aurora PostgreSQL-Compatible Edition targets PostgreSQL workloads wanting AWS-managed storage separation and failover.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Amazon Aurora MySQL-Compatible Edition offers MySQL compatibility with a distributed AWS storage layer.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rds, relation: works_with, status: conditional, conditions: "Amazon Aurora clusters are provisioned and managed as RDS database engines through Amazon RDS.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use IAM least-privilege policies and encryption at rest; never embed database master credentials in client applications."
lock_in:
  level: high
  notes: "Storage engine, failover, and backtracking features are AWS-proprietary despite SQL compatibility."
evidence:
  - {id: ev-001, claim: "AWS describes Amazon Aurora as a managed relational database with separated distributed storage and compute.", source_url: "https://aws.amazon.com/aurora/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Aurora documentation covers MySQL- and PostgreSQL-compatible editions, clusters, and reader instances.", source_url: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "AWS presents Amazon Aurora as a managed relational database service on its official Aurora page."
    source_url: "https://aws.amazon.com/aurora/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:aurora: pricing.tiers (source: https://aws.amazon.com/rds/aurora/pricing/).'
    source_url: https://aws.amazon.com/rds/aurora/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Aurora pricing tiers, instance limits, and regional availability were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL", "MySQL-compatible SQL", "PostgreSQL-compatible SQL"]
  acid_support: true
  deployment_modes: ["managed", "distributed"]
---

# Amazon Aurora

## Overview
Amazon Aurora is AWS's managed relational database that separates a distributed, replicated storage layer from compute instances. It offers MySQL- and PostgreSQL-compatible editions with fast failover, point-in-time recovery, and storage that grows automatically.

## When to use
- You are already on AWS and need a managed MySQL- or PostgreSQL-compatible relational database with fast failover.
- Your workload benefits from storage that scales independently of compute instances.

## When to avoid
- You need a self-hosted engine or control over the storage layer and multi-cloud portability.

## Installation and setup
```bash
aws rds create-db-cluster \
  --db-cluster-identifier app-db \
  --engine aurora-postgresql \
  --master-username dbadmin \
  --master-user-password "$DB_PASSWORD"
```

## Configuration and usage
```sql
CREATE TABLE users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT UNIQUE NOT NULL
);
```

## Limitations and trade-offs
- The Aurora storage layer is AWS-proprietary; SQL compatibility helps migration but storage and operations lock in.
- Instance and I/O costs scale differently from self-managed PostgreSQL or MySQL; benchmark storage-heavy queries before committing.

## Security and trust
- Use IAM least-privilege policies and encryption at rest; never embed database master credentials in client applications.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Aurora pricing tiers, instance limits, and regional availability were not verified in this record.
