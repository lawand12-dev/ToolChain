---
schema_version: "2.0.0"
id: tech:snowflake
record_revision: 2
kind: cloud_service
name: "Snowflake"
aliases: ["Snowflake AI Data Cloud"]
summary: "Cloud data platform providing separated storage and compute SQL warehousing with multi-cluster scaling and governed data sharing."
primary_category: data-systems
subcategory: nosql-databases
tags: ["sql", "analytics", "managed-saas", "api-first"]
maintainer:
  name: "Snowflake Inc."
  type: company
  url: "https://www.snowflake.com"
links:
  official_site: "https://www.snowflake.com/"
  documentation: "https://docs.snowflake.com/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Snowflake is a proprietary cloud service billed by credit-based usage; edition pricing and credit rates were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Consumption-based; $2.00 per credit (USD), not a fixed monthly price. Entry-level introductory offering with access to core functionality.
    - name: Enterprise
      price_usd_month: null
      summary: Consumption-based; $3.00 per credit (USD), not a fixed monthly price. For high-growth, large-scale customers; includes Standard features plus listed additional capabilities.
    - name: Business Critical
      price_usd_month: null
      summary: Consumption-based; $4.00 per credit (USD), not a fixed monthly price. For highly regulated industries handling sensitive data; includes Enterprise features plus listed additional capabilities.
    - name: Virtual Private Snowflake
      price_usd_month: null
      summary: No fixed monthly price shown; contact sales. Includes Business Critical Edition features in a separate Snowflake environment isolated from other accounts.
platforms: ["cloud"]
languages: ["SQL", "Snowpark APIs"]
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
    - {statement: "Multiple teams need governed SQL analytics on one cloud platform with independent warehouse scaling per workload.", evidence_ids: ["ev-002"]}
    - {statement: "Data must be shared across accounts or clouds without copying datasets to each consumer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is transactional OLTP, or you require self-hosted deployment on infrastructure you operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Elastic multi-cluster warehouses simplify scaling, while credit consumption makes idle or oversized warehouses a direct cost risk.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both serve columnar analytical SQL; Snowflake is a managed cloud platform while ClickHouse is a database engine you deploy.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: alternative_to, status: conditional, conditions: "Both run analytical SQL; Snowflake is a governed multi-user cloud warehouse while DuckDB is an embedded single-process engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:bigquery, relation: alternative_to, status: conditional, conditions: "Both are managed cloud data warehouses for analytical SQL; Snowflake is multi-cloud while BigQuery is Google Cloud's warehouse.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use SSO with MFA and role-based access, scope warehouse and storage integrations narrowly, and audit query history regularly."
lock_in:
  level: high
  notes: "SQL is portable in shape, but Snowflake warehouses, sharing, and cloud integrations create significant vendor lock-in."
evidence:
  - {id: ev-001, claim: "Snowflake describes its AI Data Cloud platform for governed data storage, processing, and sharing.", source_url: "https://www.snowflake.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Snowflake documentation covers warehouses, SQL querying, roles, and data sharing.", source_url: "https://docs.snowflake.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Snowflake documentation describes the AI Data Cloud for governed data storage, processing, and sharing."
    source_url: "https://docs.snowflake.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Snowflake edition pricing, credit rates, and regional availability were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["SQL", "JDBC/ODBC", "Snowpark APIs"]
  auth_methods: ["OAuth 2.0", "MFA", "key-pair authentication", "SSO federation"]
---

# Snowflake

## Overview
Snowflake is a cloud data platform where storage, compute warehouses, and cloud services are separated. Users run standard SQL against warehouses sized per workload, govern access with roles, and share data between accounts without copying underlying files.

## When to use
- Multiple teams need governed SQL analytics on one cloud platform with independent warehouse scaling per workload.
- Data must be shared across accounts or clouds without copying datasets to each consumer.

## When to avoid
- Your workload is transactional OLTP, or you require self-hosted deployment on infrastructure you operate.

## Installation and setup
```bash
snowsql -a "$SNOWFLAKE_ACCOUNT" -u "$SNOWFLAKE_USER" -q "SELECT CURRENT_VERSION();"
```

## Configuration and usage
```sql
CREATE WAREHOUSE analytics
  WAREHOUSE_SIZE = XSMALL
  AUTO_SUSPEND = 60
  AUTO_RESUME = TRUE;

SELECT customer_id, SUM(amount) AS total
FROM orders
GROUP BY customer_id;
```

## Limitations and trade-offs
- Elastic multi-cluster warehouses simplify scaling, while credit consumption makes idle or oversized warehouses a direct cost risk.
- Warehouse sizing, clustering keys, and auto-suspend settings determine both latency and credit spend.

## Security and trust
- Use SSO with MFA and role-based access, scope warehouse and storage integrations narrowly, and audit query history regularly.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Snowflake edition pricing, credit rates, and regional availability were not verified in this record.
