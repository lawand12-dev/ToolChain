---
schema_version: "2.0.0"
id: tech:gaussdb
record_revision: 1
kind: database_engine
name: "GaussDB"
aliases: []
summary: "Huawei enterprise relational database offering centralized and distributed SQL deployments with ACID transactions for transactional workloads."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "postgresql", "acid", "distributed-systems", "self-hosted", "managed-saas"]
maintainer:
  name: "Huawei"
  type: company
  url: "https://www.huawei.com"
links:
  official_site: "https://www.huawei.com/en/products/database/gaussdb"
  documentation: "https://support.huaweicloud.com/gaussdb/index.html"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "GaussDB is a proprietary Huawei offering; license and commercial terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Centralized (Single)
      price_usd_month: null
      summary: $1,396.22 USD/year (for reference only), general-purpose configuration shown on the international product page.
    - name: Centralized (1 primary + 2 standby)
      price_usd_month: null
      summary: $4,188.66 USD/year (for reference only) for enterprises with moderate data volumes and high reliability requirements.
    - name: Distributed (Combined)
      price_usd_month: null
      summary: $23,320.71 USD/year (for reference only) for enterprise applications requiring scalability.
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
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Enterprise OLTP workloads needing a PostgreSQL-lineage relational database with centralized or distributed SQL deployment.", evidence_ids: ["ev-002"]}
    - {statement: "Teams migrating from Oracle-class databases to GaussDB with Huawei support and migration tooling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully open-source database engine you can audit and redistribute without a vendor agreement.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "GaussDB lineage eases PostgreSQL migration, but its closed-source engine, extensions, and Huawei tooling differ from openGauss and PostgreSQL.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:opengauss, relation: alternative_to, status: conditional, conditions: "Both descend from PostgreSQL technology; GaussDB is Huawei's commercial engine while openGauss is the open-source community database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are relational SQL databases; GaussDB is a commercial Huawei engine while PostgreSQL is the open-source upstream project.", evidence_ids: ["ev-002"]}
  - {target_id: tech:oceanbase, relation: alternative_to, status: conditional, conditions: "Both target enterprise transactional workloads; GaussDB emphasizes Huawei centralized and distributed deployments while OceanBase emphasizes distributed MySQL compatibility.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Run GaussDB with least-privilege database roles, TLS, and separated administrative accounts; restrict network exposure to application tiers."
lock_in:
  level: medium
  notes: "PostgreSQL-compatible SQL reduces exit cost, but GaussDB-specific extensions, distributed semantics, and Huawei tooling shape migration."
evidence:
  - {id: ev-001, claim: "Huawei publishes GaussDB as its enterprise relational database product for core transactional systems.", source_url: https://www.huawei.com/en/products/database/gaussdb, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Huawei GaussDB documentation covers installation, SQL, distributed deployment, and administration.", source_url: https://support.huaweicloud.com/gaussdb/index.html, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:gaussdb: license.spdx (source: https://www.huawei.com/en/products/database/gaussdb).'
    source_url: https://www.huawei.com/en/products/database/gaussdb
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:gaussdb: pricing.tiers (source: https://www.huaweicloud.com/intl/en-us/product/gaussdb.html).'
    source_url: https://www.huaweicloud.com/intl/en-us/product/gaussdb.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact GaussDB edition boundaries, license terms, and distributed-mode feature limits were not verified in this record."
spec:
  data_model: "relational_sql"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# GaussDB

## Overview
GaussDB is Huawei's enterprise relational database built on PostgreSQL-derived technology also carried into openGauss. It offers centralized and distributed deployments, standard SQL interfaces, and ACID transactions for core transactional systems.

## When to use
- Enterprise OLTP workloads needing a PostgreSQL-lineage relational database with centralized or distributed SQL deployment.
- Teams migrating from Oracle-class databases to GaussDB with Huawei support and migration tooling.

## When to avoid
- You need a fully open-source database engine you can audit and redistribute without a vendor agreement.

## Installation and setup
```bash
# Download the GaussDB package for your OS from Huawei support, then install it with the package manager, for example:
sudo rpm -ivh GaussDB-*.rpm
```

## Configuration and usage
```sql
CREATE TABLE orders (id BIGINT PRIMARY KEY, amount NUMERIC(18,2) NOT NULL);
INSERT INTO orders VALUES (1, 19.99);
SELECT id, amount FROM orders WHERE id = 1;
```

## Limitations and trade-offs
- GaussDB lineage eases PostgreSQL migration, but its closed-source engine, extensions, and Huawei tooling differ from openGauss and PostgreSQL.
- Closed-source engine internals and Huawei release cadence mean upgrade paths and extension availability are vendor-controlled.

## Security and trust
- Run GaussDB with least-privilege database roles, TLS, and separated administrative accounts; restrict network exposure to application tiers.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact GaussDB edition boundaries, license terms, and distributed-mode feature limits were not verified in this record.
