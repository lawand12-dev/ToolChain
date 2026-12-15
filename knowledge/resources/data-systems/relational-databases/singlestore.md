---
schema_version: "2.0.0"
id: tech:singlestore
record_revision: 2
kind: database_engine
name: "SingleStore"
aliases: ["SingleStoreDB"]
summary: "Distributed SQL database combining transactional and analytical workloads on one MySQL-compatible engine with columnar storage and non-sharded tables."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "mysql", "distributed-systems", "acid", "analytics"]
maintainer:
  name: "SingleStore"
  type: company
  url: "https://www.singlestore.com"
links:
  official_site: "https://www.singlestore.com/"
  documentation: "https://docs.singlestore.com/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "SingleStore offers cloud and self-managed editions under commercial terms; exact edition terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Shared
      price_usd_month: 0
      summary: Free for evaluation, development and non-production testing; includes 1 free shared cluster, all SQL and Programmability features, monitoring, and self-support.
    - name: Standard
      price_usd_month: null
      summary: General-purpose production workloads; starts at $0.99/hr, with usage-based billing (clusters metered by the second); includes read-replicas, database branching, 30-day monitoring, and Standard Support.
    - name: Enterprise
      price_usd_month: null
      summary: Enhanced DR and security for customer-facing workloads; starts at $1.49/hr, with usage-based billing (clusters metered by the second); includes Standard features plus Online PITR, Smart DR, audit logging, and CMEK.
platforms: ["linux", "cloud"]
languages: ["SQL", "MySQL dialect"]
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
    - {statement: "One SQL system must serve transactional writes and analytical reads without copying data to a separate warehouse.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads need distributed SQL scaling with MySQL-compatible clients and drivers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully permissively licensed open-source engine with no commercial edition review.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hybrid transactional and analytical processing shares one cluster, so tuning rowstore versus columnstore tables matters per workload.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both speak MySQL-compatible SQL; SingleStore adds distributed columnar analytics a single MySQL primary cannot provide.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both run analytical queries; SingleStore also serves transactional writes while ClickHouse is analytics-focused.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are relational SQL databases; SingleStore is distributed and MySQL-compatible while PostgreSQL is a general-purpose open-source server.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable authentication, TLS, and least-privilege roles; database ports must not be exposed unauthenticated."
lock_in:
  level: medium
  notes: "MySQL-compatible SQL eases client migration, but columnstore, distributed DDL, and cloud workspaces are SingleStore-specific."
evidence:
  - {id: ev-001, claim: "SingleStore describes its distributed SQL database for transactional and analytical workloads on its official site.", source_url: "https://www.singlestore.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official SingleStore documentation covers workspaces, rowstore and columnstore tables, and distributed SQL.", source_url: "https://docs.singlestore.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official SingleStore site presents its distributed SQL database for transactional and analytical workloads."
    source_url: "https://www.singlestore.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:singlestore: pricing.tiers (source: https://www.singlestore.com/pricing/).'
    source_url: https://www.singlestore.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "SingleStore edition licensing, pricing, and self-managed support terms were not verified in this record."
spec:
  data_model: "distributed_relational_rowstore_columnstore"
  query_languages: ["SQL", "MySQL dialect"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# SingleStore

## Overview
SingleStore is a distributed SQL database that runs transactional and analytical workloads on a single engine. It combines rowstore tables for point writes with columnstore tables for scans, uses distributed joins and aggregation, and speaks the MySQL wire protocol.

## When to use
- One SQL system must serve transactional writes and analytical reads without copying data to a separate warehouse.
- Workloads need distributed SQL scaling with MySQL-compatible clients and drivers.

## When to avoid
- You require a fully permissively licensed open-source engine with no commercial edition review.

## Installation and setup
```bash
docker run -p 3306:3306 -e LICENSE=accept singlestore/db-dev:latest
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id BIGINT,
  customer_id BIGINT,
  amount DECIMAL(18, 2)
) REFERENCE;
CREATE VIEW revenue AS
SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id;
```

## Limitations and trade-offs
- Hybrid transactional and analytical processing shares one cluster, so tuning rowstore versus columnstore tables matters per workload.
- Distributed execution helps large scans, but small OLTP workloads may not need cluster overhead or commercial licensing.

## Security and trust
- Enable authentication, TLS, and least-privilege roles; database ports must not be exposed unauthenticated.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. SingleStore edition licensing, pricing, and self-managed support terms were not verified in this record.
