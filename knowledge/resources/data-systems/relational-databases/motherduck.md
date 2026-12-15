---
schema_version: "2.0.0"
id: tech:motherduck
record_revision: 2
kind: cloud_service
name: "MotherDuck"
aliases: []
summary: "Serverless cloud data warehouse built on DuckDB providing managed analytical SQL over uploaded data and attached remote files."
primary_category: data-systems
subcategory: relational-databases
tags: ["managed-saas", "analytics", "sql", "api-first"]
maintainer:
  name: "MotherDuck, Inc."
  type: company
  url: "https://motherduck.com"
links:
  official_site: "https://motherduck.com/"
  documentation: "https://motherduck.com/docs/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "MotherDuck is a proprietary cloud service billed by usage; plan pricing and compute rates were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Lite
      price_usd_month: 0
      summary: $0 per org/month; up to 3 internal active users and 2 service accounts, 10 GB storage, and 10 hours of Pulse compute per month included.
    - name: Business
      price_usd_month: 250
      summary: $250 per org/month plus usage; up to 10 internal active users and unlimited service accounts.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; unlimited internal active users and service accounts, with customized plans for large-scale deployments.
platforms: ["cloud"]
languages: ["SQL", "Python"]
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
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Analytical SQL workloads want DuckDB semantics and file formats without operating warehouse infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Multiple users or agents need isolated cloud compute while developing locally with DuckDB first.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is transactional OLTP, or data must stay entirely on infrastructure you operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A serverless DuckDB-native warehouse removes operations, at the cost of vendor hosting and per-usage billing control.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "MotherDuck is built on DuckDB, and DuckDB clients connect to MotherDuck databases through the MotherDuck extension.", evidence_ids: ["ev-002"]}
  - {target_id: tech:snowflake, relation: alternative_to, status: conditional, conditions: "Both are managed cloud analytical SQL warehouses; MotherDuck centers on DuckDB compatibility while Snowflake provides separated storage and compute warehouses.", evidence_ids: ["ev-002"]}
  - {target_id: tech:bigquery, relation: alternative_to, status: conditional, conditions: "Both are managed analytical SQL warehouses; MotherDuck centers on DuckDB compatibility while BigQuery is Google Cloud's serverless warehouse.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use access tokens scoped per project, keep tokens out of source control, and review which databases and shares each token can reach."
lock_in:
  level: medium
  notes: "Standard SQL and DuckDB file formats keep data portable, while MotherDuck-specific sharing, tokens, and hosted compute remain vendor services."
evidence:
  - {id: ev-001, claim: "MotherDuck presents itself as a serverless cloud data warehouse built on DuckDB.", source_url: "https://motherduck.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official MotherDuck documentation covers connecting DuckDB clients, drivers, and a Postgres endpoint, loading data, and authenticating with access tokens.", source_url: "https://motherduck.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The official MotherDuck site presents MotherDuck as a serverless cloud data warehouse built on DuckDB under commercial terms."
    source_url: "https://motherduck.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:motherduck: pricing.tiers (source: https://motherduck.com/product/pricing/).'
    source_url: https://motherduck.com/product/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "MotherDuck plan pricing, credit or compute rates, and regional availability were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["SQL", "DuckDB client extensions", "Postgres endpoint"]
  auth_methods: ["access token authentication"]
---

# MotherDuck

## Overview
MotherDuck is a serverless cloud data warehouse built on DuckDB. Users connect with DuckDB clients and drivers, load or attach data, and run analytical SQL on isolated cloud compute without operating warehouse infrastructure.

## When to use
- Analytical SQL workloads want DuckDB semantics and file formats without operating warehouse infrastructure.
- Multiple users or agents need isolated cloud compute while developing locally with DuckDB first.

## When to avoid
- Your workload is transactional OLTP, or data must stay entirely on infrastructure you operate.

## Installation and setup
```bash
duckdb -c "INSTALL motherduck; LOAD motherduck;"
```

## Configuration and usage
```sql
ATTACH 'md:analytics' AS md;
USE md;
CREATE TABLE orders (id BIGINT, amount DOUBLE);
INSERT INTO orders VALUES (1, 19.99);
SELECT customer_id, SUM(amount) FROM orders GROUP BY customer_id;
```

## Limitations and trade-offs
- A serverless DuckDB-native warehouse removes operations, at the cost of vendor hosting and per-usage billing control.
- Data residency, sharing scopes, and token permissions are governed by the hosted service rather than your own deployment.

## Security and trust
- Use access tokens scoped per project, keep tokens out of source control, and review which databases and shares each token can reach.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); the hosted service is vendor-controlled.
- Client and driver versions should be pinned from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. MotherDuck plan pricing, credit or compute rates, and regional availability were not verified in this record.
