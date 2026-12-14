---
schema_version: "2.0.0"
id: tech:teradata
record_revision: 1
kind: database_engine
name: "Teradata"
aliases: []
summary: "Teradata enterprise analytical database providing massively parallel SQL, columnar storage, and ACID transactions for warehouse workloads."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "analytics", "distributed-systems", "self-hosted", "managed-saas"]
maintainer:
  name: "Teradata"
  type: company
  url: "https://www.teradata.com"
links:
  official_site: "https://www.teradata.com/"
  documentation: "https://docs.teradata.com/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "Teradata Vantage is proprietary commercial software; licensing and cloud pricing terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: 3-Year term commit
      price_usd_month: null
      summary: $1.50 committed price per Teradata Unit ($3.30 pay-as-you-go rate per Unit).
    - name: 1-Year term commit
      price_usd_month: null
      summary: $2.10 committed price per Teradata Unit ($3.30 pay-as-you-go rate per Unit).
    - name: Pay-as-you-go
      price_usd_month: null
      summary: $3.30 per Teradata Unit.
platforms: ["linux", "cloud"]
languages: ["SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: '17.20'
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Large data warehouses needing massively parallel SQL over shared-nothing clusters and mature analytic functions.", evidence_ids: ["ev-002"]}
    - {statement: "Established Teradata estates running enterprise warehouse workloads on Vantage deployments.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a small OLTP database, an open-source engine, or warehouse capacity that scales elastically by the query on cloud object storage.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Teradata MPP execution is proven at warehouse scale, at the cost of proprietary SQL, cluster operations, and licence economics.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:snowflake, relation: alternative_to, status: conditional, conditions: "Both serve enterprise analytical SQL; Teradata Vantage is cluster-based MPP software while Snowflake separates cloud storage and compute.", evidence_ids: ["ev-002"]}
  - {target_id: tech:redshift, relation: alternative_to, status: conditional, conditions: "Both are managed analytical warehouses; Teradata is a proprietary MPP platform while Redshift is the AWS managed warehouse service.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Run Teradata with least-privilege database roles and separated DBA accounts; restrict database ports and audit privileged access."
lock_in:
  level: high
  notes: "Teradata SQL dialect, analytic functions, and workload-management configuration make warehouse exit costly."
evidence:
  - {id: ev-001, claim: "Teradata publishes Vantage as its enterprise data platform for analytical workloads at scale.", source_url: https://www.teradata.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Teradata documentation covers Vantage SQL, administration, workload management, and cloud deployments.", source_url: https://docs.teradata.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:teradata: license.spdx (source: https://www.teradata.com/pricing).'
    source_url: https://www.teradata.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:teradata: versions.latest_stable (source: https://docs.teradata.com/r/Enterprise_IntelliFlex_VMware/Teradata-VantageTM-Analytics-Database-Release-Summary-17.20-What-s-New).'
    source_url: https://docs.teradata.com/r/Enterprise_IntelliFlex_VMware/Teradata-VantageTM-Analytics-Database-Release-Summary-17.20-What-s-New
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:teradata: pricing.tiers (source: https://www.teradata.com/pricing/teradata-cloud-service-tables).'
    source_url: https://www.teradata.com/pricing/teradata-cloud-service-tables
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Teradata Vantage edition boundaries, licensing terms, and supported release versions were not verified in this record."
spec:
  data_model: "relational_mpp_analytic"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Teradata

## Overview
Teradata Vantage is a massively parallel processing relational database designed for enterprise data warehousing. Data is partitioned across nodes and queried with Teradata SQL extensions for analytics.

## When to use
- Large data warehouses needing massively parallel SQL over shared-nothing clusters and mature analytic functions.
- Established Teradata estates running enterprise warehouse workloads on Vantage deployments.

## When to avoid
- You need a small OLTP database, an open-source engine, or warehouse capacity that scales elastically by the query on cloud object storage.

## Installation and setup
```bash
# Teradata Vantage is installed from Teradata software media on supported clusters or provisioned in cloud marketplaces; load media and run the installer:
sudo ./tdinstall
```

## Configuration and usage
```sql
CREATE TABLE orders (id INTEGER, amount DECIMAL(18,2)) PRIMARY INDEX (id);
INSERT INTO orders VALUES (1, 19.99);
SELECT SUM(amount) FROM orders;
```

## Limitations and trade-offs
- Teradata MPP execution is proven at warehouse scale, at the cost of proprietary SQL, cluster operations, and licence economics.
- Teradata primary-index distribution and skew management are expert operations; poor partitioning choices degrade parallel query plans.

## Security and trust
- Run Teradata with least-privilege database roles and separated DBA accounts; restrict database ports and audit privileged access.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Teradata Vantage edition boundaries, licensing terms, and supported release versions were not verified in this record.
