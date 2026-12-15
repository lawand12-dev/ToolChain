---
schema_version: "2.0.0"
id: tech:sap-hana
record_revision: 2
kind: database_engine
name: "SAP HANA"
aliases: []
summary: "SAP in-memory relational database combining row and column storage, SQL execution, and ACID transactions for SAP and analytic workloads."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "analytics", "self-hosted", "managed-saas"]
maintainer:
  name: "SAP"
  type: company
  url: "https://www.sap.com"
links:
  official_site: "https://www.sap.com/products/technology-platform/hana.html"
  documentation: "https://help.sap.com/docs/hana"
  repository: https://github.com/sap-architecture/sap-hana
license:
  spdx: EPL-2.0
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "SAP HANA is proprietary commercial software; license and subscription terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: SAP HANA Cloud
      price_usd_month: null
      summary: Flexible usage-based billing in blocks of 1 Capacity Unit per month; contract duration 3 to 36 months; auto-renewal. Licensed via SAP Business Data Cloud core capacity.
    - name: Pay-As-You-Go for SAP BTP for Cloud test, demo, and development
      price_usd_month: null
      summary: Consumption-based; in blocks of 1 Flat Fee; minimum contract 3 months; auto-renewal. Pay for usage beyond Fair Use Limit thresholds; Free Tier is available.
platforms: ["linux", "cloud"]
languages: ["SQL", "SQLScript"]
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
  latest_stable: 2.0 SPS 08
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "SAP S/4HANA and BW/4HANA estates needing an in-memory transactional and analytical platform with SAP support.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads combining OLTP with real-time analytics over columnar in-memory storage.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a lightweight general-purpose open-source database, or workloads that cannot justify in-memory sizing and SAP licensing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "HANA merges transactions and analytics in memory, at the cost of memory sizing economics and SAP-specific tooling and skills.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:snowflake, relation: alternative_to, status: conditional, conditions: "Both serve analytical SQL workloads; SAP HANA is an SAP in-memory transactional platform while Snowflake is a cloud separation of storage and compute.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are relational SQL databases; SAP HANA is proprietary in-memory SAP platform software while PostgreSQL is an open-source disk-based engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:oracle, relation: alternative_to, status: conditional, conditions: "Both are enterprise relational databases; SAP HANA is an SAP in-memory platform while Oracle Database is a separate enterprise RDBMS.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Protect HANA system users and roles, encrypt connections, and separate application, administration, and backup credentials."
lock_in:
  level: high
  notes: "SAP applications, SQLScript, and HANA modelling artefacts bind data design tightly to the SAP platform."
evidence:
  - {id: ev-001, claim: "SAP publishes SAP HANA as its in-memory database platform for transactional and analytical applications.", source_url: https://www.sap.com/products/technology-platform/hana.html, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official SAP HANA documentation covers SQL, administration, clustering, and SAP application integration.", source_url: https://help.sap.com/docs/hana, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The sap-architecture/sap-hana GitHub repository publishes a reference architecture for SAP HANA."
    source_url: "https://github.com/sap-architecture/sap-hana"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:sap-hana: pricing.tiers (source: https://www.sap.com/products/data-cloud/hana/pricing.html).'
    source_url: https://www.sap.com/products/data-cloud/hana/pricing.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-005"
    claim: "Official SAP HANA Platform documentation is published on help.sap.com."
    source_url: "https://help.sap.com/docs/SAP_HANA_PLATFORM"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact SAP HANA license metrics, edition boundaries, and supported release versions were not verified in this record."
spec:
  data_model: "in_memory_relational_columnar"
  query_languages: ["SQL", "SQLScript"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# SAP HANA

## Overview
SAP HANA stores data in memory using row storage for transactions and column storage for analytics on the same platform. It powers SAP S/4HANA and analytical applications and exposes SQL plus SQLScript procedures.

## When to use
- SAP S/4HANA and BW/4HANA estates needing an in-memory transactional and analytical platform with SAP support.
- Workloads combining OLTP with real-time analytics over columnar in-memory storage.

## When to avoid
- You need a lightweight general-purpose open-source database, or workloads that cannot justify in-memory sizing and SAP licensing.

## Installation and setup
```bash
# SAP HANA is installed from SAP software downloads or provisioned as HANA Cloud; on the host, unpack the SAP media and run the installer:
sudo ./hdblcm --action=install
```

## Configuration and usage
```sql
CREATE TABLE orders (id BIGINT PRIMARY KEY, amount DECIMAL(18,2) NOT NULL);
INSERT INTO orders VALUES (1, 19.99);
SELECT SUM(amount) AS total FROM orders;
```

## Limitations and trade-offs
- HANA merges transactions and analytics in memory, at the cost of memory sizing economics and SAP-specific tooling and skills.
- In-memory sizing drives cost: tables resident in memory must fit RAM economics, and persistence and backup design remain essential.

## Security and trust
- Protect HANA system users and roles, encrypt connections, and separate application, administration, and backup credentials.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact SAP HANA license metrics, edition boundaries, and supported release versions were not verified in this record.
