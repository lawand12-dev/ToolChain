---
schema_version: "2.0.0"
id: tech:oracle
record_revision: 2
kind: database_engine
name: "Oracle Database"
aliases: []
summary: "Oracle enterprise relational database providing SQL and PL/SQL, RAC clustering, and ACID transactions for large transactional systems."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "self-hosted", "managed-saas"]
maintainer:
  name: "Oracle"
  type: company
  url: "https://www.oracle.com"
links:
  official_site: "https://www.oracle.com/database/"
  documentation: "https://docs.oracle.com/en/database/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "Oracle Database is proprietary commercial software; processor licensing and edition pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Base Database Service - Standard (x86 ECPU)
      price_usd_month: null
      summary: /bin/bash.0538 per ECPU per hour.
    - name: Base Database Service - Enterprise (x86 ECPU)
      price_usd_month: null
      summary: /bin/bash.1075 per ECPU per hour.
    - name: Base Database Service - High Performance (x86 ECPU)
      price_usd_month: null
      summary: /bin/bash.2218 per ECPU per hour.
    - name: Base Database Service - BYOL (x86 ECPU)
      price_usd_month: null
      summary: /bin/bash.0484 per ECPU per hour, bring-your-own-license.
platforms: ["linux", "windows", "cloud"]
languages: ["SQL", "PL/SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 26ai
  lts: null
  tracked_majors: [{"major": "26", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Large OLTP and mixed workloads needing Oracle RAC, partitioning, and mature enterprise database features with vendor support.", evidence_ids: ["ev-002"]}
    - {statement: "Established Oracle estates running PL/SQL applications that must stay on Oracle Database semantics.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an open-source engine, simple per-instance licensing, or a clean migration away from proprietary PL/SQL packages.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Oracle maturity and clustering are strong, at the cost of complex licensing, edition differences, and PL/SQL lock-in.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are mature relational SQL databases; Oracle Database is proprietary with PL/SQL and RAC while PostgreSQL is open source.", evidence_ids: ["ev-002"]}
  - {target_id: tech:gaussdb, relation: alternative_to, status: conditional, conditions: "Both target enterprise transactional workloads; GaussDB is Huawei PostgreSQL-lineage software while Oracle Database is Oracle proprietary SQL and PL/SQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both are mature relational SQL databases; Oracle Database is proprietary enterprise software while MySQL is a widely deployed open-source server.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Apply least-privilege database roles, TLS, and separated DBA accounts; audit privileged sessions and restrict listener exposure."
lock_in:
  level: high
  notes: "PL/SQL packages, Oracle-specific SQL, and RAC operations make exit expensive despite broadly standard core tables."
evidence:
  - {id: ev-001, claim: "Oracle publishes Oracle Database as its enterprise relational database for transactional and analytical workloads.", source_url: https://www.oracle.com/database/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Oracle Database documentation covers SQL, PL/SQL, RAC, partitioning, and database administration.", source_url: https://docs.oracle.com/en/database/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Oracle site presents Oracle Database as an enterprise relational database for transactional and analytical workloads."
    source_url: "https://www.oracle.com/database/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:oracle: pricing.tiers (source: https://www.oracle.com/database/base-database-service/pricing/).'
    source_url: https://www.oracle.com/database/base-database-service/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Oracle edition boundaries, processor and cloud licensing rules, and supported release versions were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL", "PL/SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Oracle Database

## Overview
Oracle Database is Oracle's proprietary relational database engine offering SQL and PL/SQL programmability, transactions, and Real Application Clusters for shared-disk scale-out. It underpins many large enterprise systems and is licensed by edition and processor.

## When to use
- Large OLTP and mixed workloads needing Oracle RAC, partitioning, and mature enterprise database features with vendor support.
- Established Oracle estates running PL/SQL applications that must stay on Oracle Database semantics.

## When to avoid
- You need an open-source engine, simple per-instance licensing, or a clean migration away from proprietary PL/SQL packages.

## Installation and setup
```bash
# Run Oracle Database Express Edition from Oracle Container Registry (after accepting its licence terms):
docker run -d --name oracle-xe -p 1521:1521 container-registry.oracle.com/database/express:latest
```

## Configuration and usage
```sql
CREATE TABLE orders (id NUMBER PRIMARY KEY, amount NUMBER(18,2) NOT NULL);
INSERT INTO orders VALUES (1, 19.99);
SELECT * FROM orders WHERE id = 1;
```

## Limitations and trade-offs
- Oracle maturity and clustering are strong, at the cost of complex licensing, edition differences, and PL/SQL lock-in.
- Licence metrics and audit exposure are material project risks; confirm processor and cloud entitlement rules before deployment.

## Security and trust
- Apply least-privilege database roles, TLS, and separated DBA accounts; audit privileged sessions and restrict listener exposure.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Oracle edition boundaries, processor and cloud licensing rules, and supported release versions were not verified in this record.
