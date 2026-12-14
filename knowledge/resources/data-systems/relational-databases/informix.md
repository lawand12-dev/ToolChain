---
schema_version: "2.0.0"
id: "tech:informix"
record_revision: 1
kind: "database_engine"
name: "IBM Informix"
aliases: ["Informix"]
summary: "IBM proprietary relational database engine for long-lived OLTP estates needing ACID SQL, mature administration tooling, and supported releases for existing Informix applications."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["sql", "acid", "self-hosted"]
maintainer: {name: "IBM", type: "company", url: "https://www.ibm.com"}
links: {official_site: "https://www.ibm.com/products/informix", documentation: "https://www.ibm.com/docs/en/informix-servers/15.0.0", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "IBM Informix is proprietary commercial software under IBM program licence terms; edition pricing and licence metrics were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Informix Developer Edition
      price_usd_month: 0
      summary: No-cost database server for individual application development, testing and prototyping.
    - name: Informix Innovator-C Edition
      price_usd_month: 0
      summary: Free database solution for development, testing, and small production use.
    - name: Informix Express Edition
      price_usd_month: null
      summary: For third-party developers who want to embed a database within their applications.
    - name: Informix Workgroup Edition
      price_usd_month: null
      summary: Targeted for midsize companies or departments looking for a turnkey server for production workloads.
    - name: Informix Enterprise Edition
      price_usd_month: null
      summary: Includes all Informix features on all supported platforms except for Informix Warehouse Accelerator.
    - name: Informix Advanced Enterprise Edition
      price_usd_month: null
      summary: Provides the complete suite of Informix features, including Informix Warehouse Accelerator.
platforms: ["linux", "windows", "cloud"]
languages: ["SQL"]
software_status:
  state: "active"
  replaced_by: null
  note: "IBM lists Informix Enterprise Edition 15.0.x as generally available 2024-11-19 with a 5-year support cycle; older-version continuing support ended 2025-04-30."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 15.0.2.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "An existing Informix application estate needs a supported IBM relational engine with ACID SQL and continuity for its current schema, jobs, and tooling.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "A long-lived OLTP system is already operationally committed to Informix administration, backup, and client drivers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a permissively licensed engine you can embed and redistribute without a commercial IBM licence, or a greenfield database with no Informix estate.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Continuity for installed Informix estates under IBM support, traded against proprietary licensing, Informix-specific SQL/tooling, and migration effort to portable engines.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "alternative_to", conditions: "Both are ACID relational SQL engines; Informix is IBM proprietary software for existing estates while PostgreSQL is the open-source engine commonly chosen for migrations.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:mssql", relation: "alternative_to", conditions: "Both are proprietary enterprise relational SQL engines; Informix centres continuity of Informix estates while SQL Server centres the Microsoft/T-SQL platform.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_service", "persistent_storage", "database_admin_rights"]
  trust_notes: "Run Informix with least-privilege database users, restrict the listener to application tiers, protect backups and admin access, and keep servers on supported IBM releases."
lock_in:
  level: "high"
  notes: "Proprietary IBM engine and licence terms plus Informix-specific SQL, jobs, and client tooling raise exit cost versus portable SQL engines."
evidence:
  - {id: "ev-001", claim: "IBM lists IBM Informix Enterprise Edition 15.0.x as generally available 19-Nov-2024 under the International Program License Agreement with a 5-year support cycle.", source_url: "https://www.ibm.com/support/pages/ibm-informix-enterprise-edition150x", source_tier: tier1_official_primary, version_scope: "15.0.x", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "IBM announced that Continuing Support for IBM Informix ends on 30 April 2025 for versions that had reached end of support.", source_url: "https://www.ibm.com/support/pages/continuing-support-ibm-informix-ends-30-april-2025", source_tier: tier1_official_primary, version_scope: "lifecycle", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:informix: license.spdx (source: https://www.ibm.com/products/informix).'
    source_url: https://www.ibm.com/products/informix
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:informix: versions.latest_stable (source: https://www.ibm.com/support/pages/recommended-fixes-informix-server-products).'
    source_url: https://www.ibm.com/support/pages/recommended-fixes-informix-server-products
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Informix release, supported-version matrix, and edition boundaries are not pinned here; check IBM lifecycle pages before adopting or upgrading."
  - "Claims that Informix sits in maintenance mode under another owner (e.g. Workday) were not verified against IBM primary sources in this record; do not rely on them without current IBM evidence."
  - "Current pricing, licence metrics, successor support offerings after Continuing Support, and managed-service availability were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted"]
---

# IBM Informix

## Overview
IBM Informix is IBM's proprietary relational database engine for long-lived OLTP estates. IBM's lifecycle page lists Informix Enterprise Edition 15.0.x as generally available from 19 November 2024 under the International Program License Agreement with a five-year support cycle, while IBM has also ended Continuing Support on 30 April 2025 for versions already past end of support — so status is version-specific, not a blanket "dead" or "current" label.

## When to use
- An existing Informix application estate needs a supported IBM relational engine with ACID SQL and continuity for its current schema, jobs, and tooling.
- A long-lived OLTP system is already operationally committed to Informix administration, backup, and client drivers.

## When to avoid
- You need a permissively licensed engine you can embed and redistribute without a commercial IBM licence, or a greenfield database with no Informix estate.

## Installation and setup
Install from IBM program media/packages under a valid IBM licence, then confirm the server/version you bought is on a supported lifecycle before production use:

```bash
# Licensed IBM installation media/packages only; verify edition and lifecycle first
# Then connect with the Informix client tools shipped for your release, e.g.:
dbaccess -  # interactive SQL client; verify flags in IBM Informix documentation
```

## Configuration and usage
Standard relational DDL/DML against an Informix database:

```sql
CREATE TABLE orders (id SERIAL PRIMARY KEY, amount DECIMAL(18,2) NOT NULL);
INSERT INTO orders (amount) VALUES (19.99);
SELECT id, amount FROM orders WHERE amount > 10;
```

## Limitations and trade-offs
- Continuity for installed Informix estates under IBM support, traded against proprietary licensing, Informix-specific SQL/tooling, and migration effort to portable engines.
- Support is lifecycle-bound: releases past end of support lost Continuing Support on 30 April 2025, so upgrade timing is a licensing decision as much as a technical one.

## Security and trust
- Run Informix with least-privilege database users, restrict the listener to application tiers, and protect backups and administrative access.
- Keep servers on IBM-supported releases, apply IBM fixes, and audit privileged database accounts and client-driver exposure.

## Version notes
- Enterprise Edition 15.0.x reached general availability on 19 November 2024 with a 5-year support cycle per IBM (ev-001); exact latest stable release is not pinned (`versions.latest_stable: null`).
- Reports placing Informix in maintenance mode under another owner were not verified against IBM primary sources here — treat ownership/support claims as unknowns until IBM lifecycle evidence confirms them.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | IBM lists Informix Enterprise Edition 15.0.x GA 19-Nov-2024, IPLA licence type, 5-year support cycle. | ibm.com | 2026-12-11 |
| `ev-002` | IBM announced Continuing Support for Informix ends 30 April 2025 for end-of-support versions. | ibm.com | 2026-12-11 |

**Unknowns:** Exact latest stable Informix release, supported-version matrix, and edition boundaries are not pinned here; check IBM lifecycle pages before adopting or upgrading. Claims that Informix sits in maintenance mode under another owner (e.g. Workday) were not verified against IBM primary sources in this record; do not rely on them without current IBM evidence. Current pricing, licence metrics, successor support offerings after Continuing Support, and managed-service availability were not verified in this record.
