---
schema_version: "2.0.0"
id: tech:bigquery
record_revision: 2
kind: cloud_service
name: "Google BigQuery"
aliases: ["BigQuery"]
summary: "Google Cloud serverless data warehouse providing SQL analytics over petabyte-scale columnar storage with separation of storage and compute."
primary_category: data-systems
subcategory: nosql-databases
tags: ["sql", "analytics", "managed-saas", "serverless", "api-first"]
maintainer:
  name: "Google Cloud"
  type: company
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com/bigquery"
  documentation: "https://cloud.google.com/bigquery/docs"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Google BigQuery is a proprietary Google Cloud service billed by query and storage usage; pricing tiers were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard edition
      price_usd_month: null
      summary: 'Slot-based compute; billed hourly at $0.04 per slot-hour by default, with 1-year and 3-year commitment rates of $0.036 and $0.032 per slot-hour. No commitment; billed per second with a 1-minute minimum (Fluid scaling can provide per-second '
    - name: Enterprise
      price_usd_month: null
      summary: BigQuery edition available for compute-capacity reservations and BigQuery ML; no fixed monthly price is shown.
    - name: Enterprise Plus
      price_usd_month: null
      summary: BigQuery edition available for compute-capacity reservations and BigQuery ML; no fixed monthly price is shown.
platforms: ["cloud"]
languages: ["SQL", "Google Cloud APIs"]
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
    - {statement: "Analysts need serverless SQL over very large datasets without provisioning or tuning warehouse clusters.", evidence_ids: ["ev-002"]}
    - {statement: "Pipelines land data in Google Cloud and want scheduled or on-demand analytical queries beside it.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is low-latency transactional serving, or you require self-hosting data inside your own infrastructure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Serverless elasticity removes cluster management, but per-byte query pricing punishes unpartitioned full-table scans.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both run columnar analytical SQL; BigQuery is serverless and Google-managed while ClickHouse is operated as a database deployment.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: alternative_to, status: conditional, conditions: "Both answer analytical SQL; BigQuery is a hosted petabyte warehouse while DuckDB is an embedded local analytical engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:snowflake, relation: alternative_to, status: conditional, conditions: "BigQuery and Snowflake are both cloud data warehouses for analytical SQL; BigQuery is serverless and Google-managed.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope service accounts to specific datasets, enable VPC controls where required, and audit query jobs and data-access logs."
lock_in:
  level: high
  notes: "Standard SQL helps portability, but storage APIs, partitioning, and Google Cloud IAM create significant vendor lock-in."
evidence:
  - {id: ev-001, claim: "Google Cloud describes BigQuery as a serverless data warehouse for analytics at petabyte scale.", source_url: "https://cloud.google.com/bigquery", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official BigQuery documentation covers datasets, tables, partitioning, and standard SQL queries.", source_url: "https://cloud.google.com/bigquery/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Google Cloud presents BigQuery as a serverless data warehouse for analytics on its official BigQuery page."
    source_url: "https://cloud.google.com/bigquery"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:bigquery: pricing.tiers (source: https://cloud.google.com/bigquery/pricing).'
    source_url: https://cloud.google.com/bigquery/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "BigQuery pricing tiers, quotas, and regional availability were not verified in this record."
spec:
  service_model: "serverless"
  self_hostable: false
  api_styles: ["SQL", "REST API", "Storage API"]
  auth_methods: ["OAuth 2.0", "IAM", "service accounts"]
---

# Google BigQuery

## Overview
Google BigQuery is a serverless columnar warehouse on Google Cloud. Tables are queried with standard SQL executed across separated storage and compute, with partitioning and clustering controlling scan cost, and no clusters for users to provision.

## When to use
- Analysts need serverless SQL over very large datasets without provisioning or tuning warehouse clusters.
- Pipelines land data in Google Cloud and want scheduled or on-demand analytical queries beside it.

## When to avoid
- Your workload is low-latency transactional serving, or you require self-hosting data inside your own infrastructure.

## Installation and setup
```bash
bq mk --dataset analytics
```

## Configuration and usage
```sql
SELECT customer_id, SUM(amount) AS total
FROM `analytics.orders`
GROUP BY customer_id;
```

## Limitations and trade-offs
- Serverless elasticity removes cluster management, but per-byte query pricing punishes unpartitioned full-table scans.
- Query cost scales with bytes scanned; partition pruning and clustering are mandatory habits, not optimizations.

## Security and trust
- Scope service accounts to specific datasets, enable VPC controls where required, and audit query jobs and data-access logs.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. BigQuery pricing tiers, quotas, and regional availability were not verified in this record.
