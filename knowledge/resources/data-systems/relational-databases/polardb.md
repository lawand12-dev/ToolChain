---
schema_version: "2.0.0"
id: tech:polardb
record_revision: 1
kind: database_engine
name: "PolarDB"
aliases: ["Alibaba PolarDB"]
summary: "Cloud-native relational database from Alibaba Cloud providing MySQL and PostgreSQL compatibility with shared storage and scales-out nodes."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "mysql", "postgresql", "acid", "managed-saas", "distributed-systems"]
maintainer:
  name: "Alibaba Cloud"
  type: company
  url: "https://www.alibabacloud.com"
links:
  official_site: "https://www.alibabacloud.com/product/polardb"
  documentation: "https://www.alibabacloud.com/help/en/polardb/"
  repository: "https://github.com/polardb/polardb-postgresql"
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: paid
  summary: "PolarDB is a commercial Alibaba Cloud service billed by specification and usage; edition pricing was not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Basic Plan
      price_usd_month: 0
      summary: Free; included with all Alibaba Cloud services.
    - name: Developer Plan
      price_usd_month: null
      summary: USD 19.99 charged immediately after purchase; automatic renewal is optional. No monthly billing basis is stated.
    - name: Business Plan
      price_usd_month: null
      summary: Charges are based on usage of cloud products; starting from USD 100.00. Automatic renewal is optional.
    - name: Enterprise Plan
      price_usd_month: null
      summary: Charges are based on usage of cloud products; starting from USD 8,000.00. Consult your business manager for details.
platforms: ["linux", "cloud"]
languages: ["SQL", "MySQL dialect", "PostgreSQL dialect"]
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
    - {statement: "MySQL or PostgreSQL workloads needing cloud-native scale-out storage with point-in-time recovery in Alibaba Cloud.", evidence_ids: ["ev-002"]}
    - {statement: "Applications wanting managed backups, read scaling, and serverless or elastic specifications.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully self-hosted open-source engine, or your cloud estate is standardized outside Alibaba Cloud.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Shared-storage scale-out removes single-node storage ceilings, but engine editions, regions, and pricing are Alibaba Cloud-specific.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both serve MySQL-compatible relational workloads; PolarDB adds Alibaba Cloud shared storage and managed scaling features.", evidence_ids: ["ev-002"]}
  - {target_id: tech:aurora, relation: alternative_to, status: conditional, conditions: "Both are cloud-native relational databases with separated storage; PolarDB is Alibaba Cloud while Aurora is an AWS service.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both support PostgreSQL-compatible relational workloads; PolarDB provides managed cloud scale-out features beyond vanilla PostgreSQL.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "Use RAM accounts with least-privilege database permissions, enable SSL, and isolate PolarDB clusters in private VPCs."
lock_in:
  level: high
  notes: "Managed PolarDB clusters, parameters, and Alibaba Cloud tooling create significant cloud lock-in despite SQL compatibility."
evidence:
  - {id: ev-001, claim: "Alibaba Cloud publishes PolarDB as its cloud-native relational database product with MySQL and PostgreSQL compatibility.", source_url: "https://www.alibabacloud.com/product/polardb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official PolarDB documentation covers cluster architecture, engines, backup and recovery, and read scaling.", source_url: "https://www.alibabacloud.com/help/en/polardb/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:polardb: license.spdx (source: https://www.alibabacloud.com/product/polardb).'
    source_url: https://www.alibabacloud.com/product/polardb
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:polardb: pricing.tiers (source: https://www.alibabacloud.com/en/pricing?_p_lc=1).'
    source_url: https://www.alibabacloud.com/en/pricing?_p_lc=1
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "PolarDB engine edition differences, regional availability, and pricing tiers were not verified in this record."
spec:
  data_model: "relational_sql"
  query_languages: ["SQL", "MySQL dialect", "PostgreSQL dialect"]
  acid_support: true
  deployment_modes: ["managed", "distributed"]
---

# PolarDB

## Overview
PolarDB is Alibaba Cloud's cloud-native relational database family, offering MySQL-compatible and PostgreSQL-compatible engines. Compute nodes share a distributed storage layer, giving elastic scaling, fast backup and restore, and read replicas without application sharding.

## When to use
- MySQL or PostgreSQL workloads needing cloud-native scale-out storage with point-in-time recovery in Alibaba Cloud.
- Applications wanting managed backups, read scaling, and serverless or elastic specifications.

## When to avoid
- You require a fully self-hosted open-source engine, or your cloud estate is standardized outside Alibaba Cloud.

## Installation and setup
```bash
# PolarDB is provisioned as a managed Alibaba Cloud cluster; create it with the console or Terraform.
# Example Terraform resource abstract: alicloud_polardb_cluster with engine and storage specification.
```

## Configuration and usage
```sql
-- SQL against a PolarDB MySQL-compatible cluster.
CREATE TABLE orders (id BIGINT PRIMARY KEY, customer_id BIGINT, amount DECIMAL(18,2));
SELECT customer_id, SUM(amount) FROM orders GROUP BY customer_id;
```

## Limitations and trade-offs
- Shared-storage scale-out removes single-node storage ceilings, but engine editions, regions, and pricing are Alibaba Cloud-specific.
- Engine edition, storage type, and region choices constrain features and cost; verify failover and backup behaviour per edition.

## Security and trust
- Use RAM accounts with least-privilege database permissions, enable SSL, and isolate PolarDB clusters in private VPCs.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. PolarDB engine edition differences, regional availability, and pricing tiers were not verified in this record.
