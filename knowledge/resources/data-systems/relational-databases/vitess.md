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
  tracked_majors: []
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
