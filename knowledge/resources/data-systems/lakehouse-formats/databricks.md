---
schema_version: "2.0.0"
id: tech:databricks
record_revision: 1
kind: cloud_service
name: "Databricks"
aliases: []
summary: "Databricks managed lakehouse platform providing Spark-based analytics, Delta Lake tables, SQL warehouses, and ML workspaces on cloud storage."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["analytics", "sql", "managed-saas", "distributed-systems", "workflows"]
maintainer:
  name: "Databricks"
  type: company
  url: "https://www.databricks.com"
links:
  official_site: "https://www.databricks.com/product/data-lakehouse"
  documentation: "https://docs.databricks.com/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Databricks is a proprietary managed platform billed by usage; workspace and DBUs pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'DBU list prices by workload: All-Purpose Compute $0.55/DBU, Lakeflow Jobs Serverless $0.35/DBU, SQL Compute $0.22/DBU, Lakebase $0.40/DBU (list, before discounts).'
platforms: ["cloud"]
languages: ["SQL", "Python", "Scala"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Data teams building Lakehouse architectures on Delta Lake with Spark processing, SQL warehouses, and managed workspaces.", evidence_ids: ["ev-002"]}
    - {statement: "Organizations standardizing ETL, streaming, BI, and ML development on Databricks rather than assembling Spark infrastructure.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a self-hosted open-source lakehouse only, single-node analytics, or cloud-neutral operation without Databricks control planes.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Databricks integrates storage, compute, and governance, at the cost of proprietary platform pricing and workspace coupling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:snowflake, relation: alternative_to, status: conditional, conditions: "Both serve cloud analytical SQL; Databricks centers on Spark and Delta Lake lakehouse while Snowflake centers on its warehouse service.", evidence_ids: ["ev-002"]}
  - {target_id: tech:delta-lake, relation: works_with, status: conditional, conditions: "Databricks is the commercial platform built around Delta Lake open table storage on cloud object stores.", evidence_ids: ["ev-002"]}
  - {target_id: tech:spark, relation: works_with, status: conditional, conditions: "Databricks runs Apache Spark clusters as its processing engine under managed workspace orchestration.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials", "persistent_storage"]
  trust_notes: "Scope Databricks workspace roles, Unity Catalog grants, and cloud storage credentials per team; audit job and SQL activity."
lock_in:
  level: high
  notes: "Workspace APIs, Unity Catalog, and job configuration bind lakehouse operations to Databricks even on open Delta tables."
evidence:
  - {id: ev-001, claim: "Databricks describes its platform as a unified data and AI lakehouse built on lakehouse architecture.", source_url: https://www.databricks.com/product/data-lakehouse, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Databricks documentation covers workspaces, Delta Lake, SQL warehouses, jobs, and Unity Catalog.", source_url: https://docs.databricks.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:databricks: license.spdx (source: https://www.databricks.com/product/data-lakehouse).'
    source_url: https://www.databricks.com/product/data-lakehouse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:databricks: pricing.tiers (source: https://www.databricks.com/product/pricing/product-pricing/instance-types).'
    source_url: https://www.databricks.com/product/pricing/product-pricing/instance-types
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Databricks DBUs pricing, workspace limits, and regional availability were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST API", "SQL Warehouse", "Spark APIs"]
  auth_methods: ["OAuth 2.0", "Workspace tokens", "Cloud IAM"]
---

# Databricks

## Overview
Databricks is a managed lakehouse platform running Apache Spark and Delta Lake over cloud object storage. Workspaces combine notebooks, jobs, SQL warehouses, streaming, and Unity Catalog governance for analytics and machine learning teams.

## When to use
- Data teams building Lakehouse architectures on Delta Lake with Spark processing, SQL warehouses, and managed workspaces.
- Organizations standardizing ETL, streaming, BI, and ML development on Databricks rather than assembling Spark infrastructure.

## When to avoid
- You need a self-hosted open-source lakehouse only, single-node analytics, or cloud-neutral operation without Databricks control planes.

## Installation and setup
```bash
# Provision a Databricks workspace from your cloud marketplace, then authenticate the CLI:
pip install databricks-cli
# databricks configure --token
```

## Configuration and usage
```sql
SELECT date_trunc('day', event_time) AS day, COUNT(*) AS events
FROM orders_delta.events
GROUP BY 1 ORDER BY 1;
```

## Limitations and trade-offs
- Databricks integrates storage, compute, and governance, at the cost of proprietary platform pricing and workspace coupling.
- Databricks pricing follows DBUs and cloud costs rather than single-node licences; workload mix determines totals, so benchmark jobs and queries.

## Security and trust
- Scope Databricks workspace roles, Unity Catalog grants, and cloud storage credentials per team; audit job and SQL activity.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Databricks DBUs pricing, workspace limits, and regional availability were not verified in this record.
