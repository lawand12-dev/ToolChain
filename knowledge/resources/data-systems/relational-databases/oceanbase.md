---
schema_version: "2.0.0"
id: tech:oceanbase
record_revision: 2
kind: database_engine
name: "OceanBase"
aliases: []
summary: "Distributed relational database providing MySQL and PostgreSQL compatible SQL, strong consistency, and horizontal scaling across commodity servers."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "mysql", "acid", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "OceanBase"
  type: company
  url: "https://www.oceanbase.com"
external_ids:
  github_repo: oceanbase/oceanbase
links:
  official_site: "https://www.oceanbase.com/"
  documentation: "https://docs.oceanbase.com/"
  repository: "https://github.com/oceanbase/oceanbase"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "OceanBase community edition is Apache-2.0 open source; commercial cloud and enterprise offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: OceanBase Database Community Edition
      price_usd_month: 0
      summary: Open-source database management system; GUI/O&M/migration tools downloadable for free.
    - name: OceanBase Database Enterprise Edition
      price_usd_month: null
      summary: Enterprise-level distributed database; commercial expert team support, no USD price stated.
platforms: ["linux", "cloud"]
languages: ["SQL", "MySQL dialect"]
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
  latest_stable: "4.6.0_CE_BP1"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "A distributed SQL database must scale across nodes while keeping strong consistency and MySQL compatibility.", evidence_ids: ["ev-002"]}
    - {statement: "You want an Apache-2.0 distributed relational engine that can be self-hosted.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload fits a single-node PostgreSQL or MySQL server and does not need distributed transactions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Distributed consensus through Paxos gives strong consistency but adds operational and latency overhead versus a single primary.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both expose MySQL-compatible SQL; OceanBase distributes data across nodes while MySQL typically runs as one primary.", evidence_ids: ["ev-002"]}
  - {target_id: tech:tidb, relation: alternative_to, status: conditional, conditions: "Both are distributed MySQL-compatible SQL databases; OceanBase integrates storage and compute differently from TiDB.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "OceanBase also offers a PostgreSQL dialect mode, while PostgreSQL is the single-node upstream relational engine.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable authentication, TLS, and least-privilege roles for every tenant; observer ports must not be exposed unauthenticated."
lock_in:
  level: low
  notes: "Apache-2.0 engine with MySQL-compatible clients; tenant, zone, and unit concepts remain OceanBase-specific."
evidence:
  - {id: ev-001, claim: "OceanBase GitHub repository publishes the distributed database under the Apache License 2.0.", source_url: "https://github.com/oceanbase/oceanbase", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official OceanBase documentation covers deployment, tenants, SQL compatibility, and distributed transactions.", source_url: "https://docs.oceanbase.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official oceanbase/oceanbase release v4.6.0_CE_BP1 publishes OceanBase 4.6.0_CE_BP1.","source_url":"https://github.com/oceanbase/oceanbase/releases/tag/v4.6.0_CE_BP1","source_tier":"tier1_official_primary","version_scope":"4.6.0_CE_BP1","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:oceanbase: pricing.tiers (source: https://docs.oceanbase.com/oceanbase-database/V4.3.1-differences-between-enterprise-edition-and-community-edition).'
    source_url: https://docs.oceanbase.com/oceanbase-database/V4.3.1-differences-between-enterprise-edition-and-community-edition
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "OceanBase cloud pricing, supported platform matrix, and edition differences were not verified in this record."
spec:
  data_model: "distributed_relational"
  query_languages: ["SQL", "MySQL dialect", "PostgreSQL dialect"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# OceanBase

## Overview
OceanBase is a distributed relational database that partitions data across nodes while presenting MySQL-compatible (and PostgreSQL-mode) SQL. It uses Paxos-based replication for strong consistency and scales storage and compute horizontally on commodity hardware.

## When to use
- A distributed SQL database must scale across nodes while keeping strong consistency and MySQL compatibility.
- You want an Apache-2.0 distributed relational engine that can be self-hosted.

## When to avoid
- Your workload fits a single-node PostgreSQL or MySQL server and does not need distributed transactions.

## Installation and setup
```bash
docker run -d --name oceanbase -p 2881:2881 oceanbase/oceanbase-ce:latest
```

## Configuration and usage
```sql
CREATE USER app@'%' IDENTIFIED BY 'change-me';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO app@'%';
CREATE TABLE shop.orders (id BIGINT PRIMARY KEY, total DECIMAL(18, 2));
```

## Limitations and trade-offs
- Distributed consensus through Paxos gives strong consistency but adds operational and latency overhead versus a single primary.
- Partition key design controls data placement; poor keys create hot partitions and uneven load.

## Security and trust
- Enable authentication, TLS, and least-privilege roles for every tenant; observer ports must not be exposed unauthenticated.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. OceanBase cloud pricing, supported platform matrix, and edition differences were not verified in this record.
