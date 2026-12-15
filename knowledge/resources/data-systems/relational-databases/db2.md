---
schema_version: "2.0.0"
id: tech:db2
record_revision: 2
kind: database_engine
name: "IBM Db2"
aliases: []
summary: "IBM enterprise relational database providing SQL, ACID transactions, and mixed transactional and analytical workloads on Db2 editions."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "self-hosted", "managed-saas"]
maintainer:
  name: "IBM"
  type: company
  url: "https://www.ibm.com"
links:
  official_site: "https://www.ibm.com/products/db2-database"
  documentation: "https://www.ibm.com/docs/en/db2"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "IBM Db2 is proprietary commercial software; edition pricing and licensing terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Perpetually free tier; serverless trial configuration with single schema; 200 MB storage, up to 200 MB storage capacity, and 5 connections.
    - name: Performance
      price_usd_month: null
      summary: Usage-based, billed hourly; starting at USD 630 per month. Dedicated compute and storage; 4 vCPUs and 50 GB starting capacity, up to 128 vCPUs, 40 TB storage and 196K IOPS; unlimited connections.
    - name: Db2 AI Community
      price_usd_month: 0
      summary: Free entry point; Community license; 4 CPU cores and 16 GB memory; VPC for production and non-production, AU for non-production only.
    - name: Db2 AI Standard
      price_usd_month: null
      summary: Production-ready, business-critical applications; standalone perpetual or monthly, or cartridge perpetual or subscription licensing; 16 CPU cores and 128 GB memory; VPC for production and non-production, AU for non-production only.
    - name: Db2 AI Advanced
      price_usd_month: null
      summary: Fully featured for mission-critical workloads; standalone perpetual or monthly, or cartridge perpetual or subscription licensing; unlimited resources; VPC for production and non-production, AU for non-production, and AU (Sub Only) for produ
platforms: ["linux", "windows", "cloud"]
languages: ["SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 12.1.6
  lts: null
  tracked_majors:
    - major: "12"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Enterprise OLTP and warehouse workloads already standardized on IBM Db2, BLU columnar acceleration, or mainframe-adjacent estates.", evidence_ids: ["ev-002"]}
    - {statement: "Mixed transactional and analytical systems needing Db2 SQL compatibility with IBM support contracts.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a permissively licensed embeddable engine or a greenfield database without IBM edition and licensing complexity.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Db2 combines OLTP and analytical features in one engine, at the cost of edition differences and IBM-specific SQL behaviour.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both provide ACID relational SQL storage; Db2 is IBM proprietary enterprise software while PostgreSQL is open source.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both serve relational OLTP; Db2 targets IBM enterprise editions and analytic acceleration while MySQL targets broad web and application workloads.", evidence_ids: ["ev-002"]}
  - {target_id: tech:oracle, relation: alternative_to, status: conditional, conditions: "Oracle Database is Db2's proprietary enterprise relational rival for transactional and analytical workloads.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Run Db2 with least-privilege instance and database roles, TLS, and separated administrative accounts; restrict database ports."
lock_in:
  level: medium
  notes: "Core SQL is portable in spirit, but Db2 editions, BLU features, and IBM tooling shape migration effort."
evidence:
  - {id: ev-001, claim: "IBM publishes Db2 as its enterprise relational database for transactional and analytical workloads.", source_url: https://www.ibm.com/products/db2-database, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official IBM Db2 documentation covers SQL, installation, BLU acceleration, high availability, and administration.", source_url: https://www.ibm.com/docs/en/db2, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "IBM publishes Db2 Database as its proprietary enterprise relational database product for transactional and analytical workloads."
    source_url: "https://www.ibm.com/products/db2-database"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:db2: pricing.tiers (source: https://www.ibm.com/products/db2-database/pricing).'
    source_url: https://www.ibm.com/products/db2-database/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Db2 edition boundaries, licensing terms, and supported release versions were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed"]
---

# IBM Db2

## Overview
IBM Db2 is IBM's family of relational database offerings for OLTP, warehousing, and mixed workloads. Editions add columnar BLU acceleration and workload management beyond core SQL transactions, and Db2 integrates with IBM infrastructure estates.

## When to use
- Enterprise OLTP and warehouse workloads already standardized on IBM Db2, BLU columnar acceleration, or mainframe-adjacent estates.
- Mixed transactional and analytical systems needing Db2 SQL compatibility with IBM support contracts.

## When to avoid
- You need a permissively licensed embeddable engine or a greenfield database without IBM edition and licensing complexity.

## Installation and setup
```bash
# Start the official Db2 community image (set the instance password before first start):
docker run -d --name db2 -e LICENSE=accept -e DB2INST1_PASSWORD='Passw0rd!' -p 50000:50000 ibmcom/db2
```

## Configuration and usage
```sql
CREATE TABLE orders (id INTEGER PRIMARY KEY, amount DECIMAL(18,2) NOT NULL);
INSERT INTO orders VALUES (1, 19.99);
SELECT * FROM orders WHERE id = 1;
```

## Limitations and trade-offs
- Db2 combines OLTP and analytical features in one engine, at the cost of edition differences and IBM-specific SQL behaviour.
- Db2 editions differ greatly in analytic and availability features; validate the exact edition against required BLU and clustering functions.

## Security and trust
- Run Db2 with least-privilege instance and database roles, TLS, and separated administrative accounts; restrict database ports.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Db2 edition boundaries, licensing terms, and supported release versions were not verified in this record.
