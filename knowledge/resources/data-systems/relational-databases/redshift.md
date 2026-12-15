---
schema_version: "2.0.0"
id: tech:redshift
record_revision: 2
kind: cloud_service
name: "Amazon Redshift"
aliases: ["Redshift"]
summary: "AWS-managed petabyte-scale data warehouse providing columnar SQL analytics, massively parallel query execution, and integrations with AWS storage."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "analytics", "managed-saas", "api-first"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/redshift/"
  documentation: "https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon Redshift is a proprietary AWS managed service billed by usage; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Provisioned starts at $0.543 per hour; Serverless begins at $1.50 per hour (per-second compute billing, no idle charges); Reserved and Serverless Reservations discounts available.
platforms: ["cloud"]
languages: ["SQL", "AWS SDKs"]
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
    - {statement: "Analytical queries over large AWS-resident datasets need a managed columnar warehouse without operating clusters.", evidence_ids: ["ev-002"]}
    - {statement: "Teams already on AWS want SQL analytics integrated with S3, IAM, and Glue catalogs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is transactional OLTP that needs row-level writes at application latency.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Columnar MPP execution excels at scans and aggregations, but frequent small updates and point reads are a poor fit for warehouse design.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both accept SQL; Redshift is a columnar MPP warehouse while PostgreSQL is a general-purpose transactional database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both run analytical SQL at scale; Redshift is AWS-managed while ClickHouse is a self-hosted or cloud columnar database service of its own.", evidence_ids: ["ev-002"]}
  - {target_id: tech:snowflake, relation: alternative_to, status: conditional, conditions: "Both are cloud data warehouses for analytical SQL; Redshift is AWS-managed while Snowflake is a multi-cloud managed platform.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Apply least-privilege IAM roles for data loading, encrypt clusters, and separate analyst SQL users from administration credentials."
lock_in:
  level: high
  notes: "Warehouse SQL, storage formats, and AWS IAM and S3 integrations create significant vendor lock-in."
evidence:
  - {id: ev-001, claim: "AWS describes Amazon Redshift as a managed data warehouse service for analytics at scale.", source_url: "https://aws.amazon.com/redshift/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Redshift documentation covers clusters, columnar storage, loading data, and SQL querying.", source_url: "https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official AWS site presents Amazon Redshift as a managed data warehouse service for analytics at scale."
    source_url: "https://aws.amazon.com/redshift/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:redshift: pricing.tiers (source: https://aws.amazon.com/redshift/pricing/).'
    source_url: https://aws.amazon.com/redshift/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Redshift pricing tiers, region availability, and feature limits were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["SQL", "JDBC/ODBC", "AWS SDKs"]
  auth_methods: ["IAM", "database credentials", "AWS Signature Version 4"]
---

# Amazon Redshift

## Overview
Amazon Redshift is AWS's managed columnar data warehouse. Data is distributed across compute nodes for massively parallel SQL execution, loaded from S3 and streaming sources, and queried by BI tools over standard SQL interfaces.

## When to use
- Analytical queries over large AWS-resident datasets need a managed columnar warehouse without operating clusters.
- Teams already on AWS want SQL analytics integrated with S3, IAM, and Glue catalogs.

## When to avoid
- Your workload is transactional OLTP that needs row-level writes at application latency.

## Installation and setup
```bash
aws redshift create-cluster --cluster-identifier analytics --node-type ra3.xlplus --cluster-size 2 --master-username admin --master-user-password "$REDSHIFT_PASSWORD"
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id BIGINT,
  customer_id BIGINT,
  amount DECIMAL(18, 2)
)
DISTSTYLE KEY;

SELECT customer_id, SUM(amount) AS total
FROM orders
GROUP BY customer_id;
```

## Limitations and trade-offs
- Columnar MPP execution excels at scans and aggregations, but frequent small updates and point reads are a poor fit for warehouse design.
- Sort keys, distribution styles, and vacuum behaviour must be tuned for the dominant query patterns.

## Security and trust
- Apply least-privilege IAM roles for data loading, encrypt clusters, and separate analyst SQL users from administration credentials.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Redshift pricing tiers, region availability, and feature limits were not verified in this record.
