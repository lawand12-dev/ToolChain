---
schema_version: "2.0.0"
id: tech:vitess
record_revision: 1
kind: database_engine
name: "Vitess"
aliases: ["Vitess"]
summary: "Horizontal sharding middleware for MySQL that transparently partitions relational data across shards while preserving SQL access at scale."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "mysql", "distributed-systems", "acid", "open-source", "self-hosted"]
maintainer:
  name: "Vitess contributors"
  type: community
  url: "https://vitess.io"
external_ids:
  github_repo: vitessio/vitess
links:
  official_site: "https://vitess.io/"
  documentation: "https://vitess.io/docs/"
  repository: "https://github.com/vitessio/vitess"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Vitess is Apache-2.0 open source; the underlying MySQL servers and hosting are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "SQL", "MySQL dialect"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "24.0.6"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2016-07-12'
    - major: '3'
      status: eol
      released_at: '2018-12-10'
      snapshot_path: "knowledge/versions/tech-vitess/3.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2019-11-05'
      snapshot_path: "knowledge/versions/tech-vitess/4.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2020-01-13'
      snapshot_path: "knowledge/versions/tech-vitess/5.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2020-07-28'
      snapshot_path: "knowledge/versions/tech-vitess/7.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '8'
      status: eol
      released_at: '2020-10-27'
      snapshot_path: "knowledge/versions/tech-vitess/8.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '9'
      status: eol
      released_at: '2021-01-26'
      snapshot_path: "knowledge/versions/tech-vitess/9.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '10'
      status: eol
      released_at: '2021-04-27'
      snapshot_path: "knowledge/versions/tech-vitess/10.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '11'
      status: eol
      released_at: '2021-07-27'
      snapshot_path: "knowledge/versions/tech-vitess/11.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '12'
      status: eol
      released_at: '2021-10-26'
      snapshot_path: "knowledge/versions/tech-vitess/12.md"
      migration_url: "https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1"
    - major: '13'
      status: eol
      released_at: '2022-02-22'
      snapshot_path: "knowledge/versions/tech-vitess/13.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2023-02-22'
    - major: '14'
      status: eol
      released_at: '2022-06-28'
      snapshot_path: "knowledge/versions/tech-vitess/14.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2023-06-28'
    - major: '15'
      status: eol
      released_at: '2022-10-25'
      snapshot_path: "knowledge/versions/tech-vitess/15.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2023-10-25'
    - major: '16'
      status: eol
      released_at: '2023-02-28'
      snapshot_path: "knowledge/versions/tech-vitess/16.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2024-02-28'
    - major: '17'
      status: eol
      released_at: '2023-06-27'
      snapshot_path: "knowledge/versions/tech-vitess/17.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2024-06-27'
    - major: '18'
      status: eol
      released_at: '2023-11-06'
      snapshot_path: "knowledge/versions/tech-vitess/18.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2024-11-07'
    - major: '19'
      status: eol
      released_at: '2024-03-06'
      snapshot_path: "knowledge/versions/tech-vitess/19.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2025-03-06'
    - major: '20'
      status: eol
      released_at: '2024-06-27'
      snapshot_path: "knowledge/versions/tech-vitess/20.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2025-06-27'
    - major: '21'
      status: eol
      released_at: '2024-10-29'
      snapshot_path: "knowledge/versions/tech-vitess/21.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2025-10-29'
    - major: '22'
      status: eol
      released_at: '2025-04-29'
      snapshot_path: "knowledge/versions/tech-vitess/22.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2026-04-29'
    - major: '23'
      status: eol
      released_at: '2025-11-04'
      snapshot_path: "knowledge/versions/tech-vitess/23.md"
      migration_url: "https://endoflife.date/api/v1/products/vitess/releases/13"
      eol_at: '2026-11-04'
    - major: '24'
      status: current
      released_at: '2026-04-30'
fit:
  use_when:
    - {statement: "MySQL traffic has outgrown a single primary and needs transparent horizontal sharding for growing tables.", evidence_ids: ["ev-002"]}
    - {statement: "Existing MySQL applications must scale writes across shards without rewriting every query into manual shard routing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload fits comfortably on one well-tuned MySQL primary or managed replica set.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A shard key chosen early constrains future partitioning and cross-shard joins, so keyspace design must be settled before data grows.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mysql, relation: works_with, status: conditional, conditions: "Vitess routes SQL to MySQL shards, so MySQL servers remain the storage engines under each shard.", evidence_ids: ["ev-002"]}
  - {target_id: tech:tidb, relation: alternative_to, status: conditional, conditions: "Both scale relational SQL across nodes; Vitess shards MySQL transparently while TiDB is a distributed SQL database of its own.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Authenticate vtgate and vtctld clients, enable TLS, and keep MySQL shard credentials scoped per keyspace."
lock_in:
  level: low
  notes: "Apache-2.0 middleware on standard MySQL shards; shard keys, vindexes, and routing topology still shape migration effort."
evidence:
  - {id: ev-001, claim: "Vitess GitHub repository publishes the sharding middleware under the Apache License 2.0.", source_url: "https://github.com/vitessio/vitess", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Vitess documentation covers keyspaces, shards, vtgate routing, and MySQL-compatible access.", source_url: "https://vitess.io/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms vitessio/vitess latest stable version 24.0.6 (accessed 2026-12-12).","source_url":"https://github.com/vitessio/vitess/releases/tag/v24.0.6","source_tier":"tier2_registry_advisory","version_scope":"24.0.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:vitess: versions.tracked_majors (source: https://github.com/vitessio/vitess/releases).'
    source_url: https://github.com/vitessio/vitess/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/vitess/releases/13). endoflife.date product ''vitess'' (https://endoflife.date/api/v1/products/vitess), latest cycle ''24'', observed 202…'
    source_url: https://endoflife.date/api/v1/products/vitess/releases/13
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1). github releases vitessio/vitess: major 2 last tag v2.2 published 2018-05-31; major 4 first tag v…'
    source_url: https://api.github.com/repos/vitessio/vitess/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Vitess operator and managed-service offerings were not verified in this record."
spec:
  data_model: "sharded_relational_mysql"
  query_languages: ["SQL", "MySQL wire protocol"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# Vitess

## Overview
Vitess is a cloud-native sharding layer for MySQL originally built for very large web workloads. A vtgate proxy presents one MySQL-compatible endpoint, routes and fans out queries across shards defined by vindexes, and coordinates the tablets, topology service, and reparenting underneath.

## When to use
- MySQL traffic has outgrown a single primary and needs transparent horizontal sharding for growing tables.
- Existing MySQL applications must scale writes across shards without rewriting every query into manual shard routing.

## When to avoid
- Your workload fits comfortably on one well-tuned MySQL primary or managed replica set.

## Installation and setup
```bash
docker run -d --name vtctld -p 15999:15999 vitessio/vitess:latest
```

## Configuration and usage
```sql
-- SQL sent to a vtgate endpoint; Vitess routes by the customer_id shard key.
CREATE TABLE orders (
  id BIGINT,
  customer_id BIGINT,
  amount DECIMAL(18, 2),
  PRIMARY KEY (id)
);
SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id;
```

## Limitations and trade-offs
- A shard key chosen early constrains future partitioning and cross-shard joins, so keyspace design must be settled before data grows.
- Cross-shard operations such as distributed transactions and multi-shard joins carry extra cost and restrictions compared with a single MySQL instance.

## Security and trust
- Authenticate vtgate and vtctld clients, enable TLS, and keep MySQL shard credentials scoped per keyspace.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Vitess operator and managed-service offerings were not verified in this record.
