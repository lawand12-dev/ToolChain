---
schema_version: "2.0.0"
id: tech:rds
record_revision: 2
kind: cloud_service
name: "Amazon RDS"
aliases: []
summary: "AWS managed relational database service hosting MySQL, PostgreSQL, MariaDB, Oracle, and SQL Server engines with automated operations."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "managed-saas"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/rds/"
  documentation: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon RDS is a proprietary AWS managed service billed by usage; instance and storage pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free tier
      price_usd_month: 0
      summary: 'Free for up to 12 months for eligible signups before July 15, 2025: up to 750 hours per month on select single-AZ databases, plus 20 GB monthly General Purpose SSD storage and 20 GB monthly automated backup storage. For signups after that d'
    - name: Free Plan
      price_usd_month: 0
      summary: AWS Free Tier plan; offers $100 in credits and up to an additional $100 in credits for activating foundational AWS services, valid for up to 12 months.
    - name: Paid Plan
      price_usd_month: null
      summary: AWS Free Tier plan; offers $100 in credits and up to an additional $100 in credits for activating foundational AWS services, valid for up to 12 months.
    - name: Amazon RDS On-Demand Instances
      price_usd_month: null
      summary: Pay for compute capacity per hour the DB instance runs; no long-term commitment.
    - name: Amazon RDS Reserved Instances
      price_usd_month: null
      summary: Reserve a DB instance for a one- or three-year term for a discount versus On-Demand; payment options are No Upfront, Partial Upfront, and All Upfront.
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
    - {statement: "AWS applications needing managed MySQL, PostgreSQL, MariaDB, Oracle, or SQL Server instances without operating database hosts.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads needing automated backups, Multi-AZ failover, and point-in-time recovery inside AWS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need to run the database engine on your own hosts, control kernel parameters deeply, or leave the AWS control plane.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "RDS removes host operations, at the cost of AWS-specific APIs, parameter limits, and snapshot-based portability.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:aurora, relation: alternative_to, status: conditional, conditions: "Both are AWS managed relational databases; RDS hosts standard engines while Aurora uses the AWS distributed storage layer.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cloud-sql, relation: alternative_to, status: conditional, conditions: "Both are managed relational database services; RDS runs on AWS while Cloud SQL runs on Google Cloud.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Amazon RDS can host PostgreSQL engines as a managed relational database service.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use IAM least-privilege policies, TLS, and KMS encryption; never embed the master password in client applications."
lock_in:
  level: high
  notes: "AWS APIs, snapshots, and parameter groups bind operations to AWS even though engine SQL remains portable."
evidence:
  - {id: ev-001, claim: "AWS describes Amazon RDS as a managed relational database service with multiple engine options.", source_url: https://aws.amazon.com/rds/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Amazon RDS documentation covers provisioning, Multi-AZ, backups, and engine-specific administration.", source_url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official AWS site presents Amazon RDS as a managed relational database service with multiple engine options."
    source_url: "https://aws.amazon.com/rds/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:rds: pricing.tiers (source: https://aws.amazon.com/rds/pricing/).'
    source_url: https://aws.amazon.com/rds/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact RDS pricing tiers, instance limits, and regional availability were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["AWS API", "AWS CLI"]
  auth_methods: ["IAM", "Database credentials"]
---

# Amazon RDS

## Overview
Amazon RDS is AWS's managed relational database service for popular SQL engines. AWS operates provisioning, patching, backups, Multi-AZ failover, and point-in-time recovery while applications connect to a standard engine endpoint.

## When to use
- AWS applications needing managed MySQL, PostgreSQL, MariaDB, Oracle, or SQL Server instances without operating database hosts.
- Workloads needing automated backups, Multi-AZ failover, and point-in-time recovery inside AWS.

## When to avoid
- You need to run the database engine on your own hosts, control kernel parameters deeply, or leave the AWS control plane.

## Installation and setup
```bash
aws rds create-db-instance --db-instance-identifier app-db --db-instance-class db.t3.micro --engine postgres --master-username dbadmin --master-user-password "$DB_PASSWORD"
```

## Configuration and usage
```sql
CREATE TABLE orders (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, amount NUMERIC(18,2) NOT NULL);
```

## Limitations and trade-offs
- RDS removes host operations, at the cost of AWS-specific APIs, parameter limits, and snapshot-based portability.
- Engine version upgrades, parameter restrictions, and snapshot restore workflows are AWS-controlled; test upgrades in staging first.

## Security and trust
- Use IAM least-privilege policies, TLS, and KMS encryption; never embed the master password in client applications.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact RDS pricing tiers, instance limits, and regional availability were not verified in this record.
