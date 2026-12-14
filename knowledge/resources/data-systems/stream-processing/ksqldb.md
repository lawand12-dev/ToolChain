---
schema_version: "2.0.0"
id: tech:ksqldb
record_revision: 1
kind: developer_tool
name: "ksqlDB"
aliases: []
summary: "Streaming SQL engine for Apache Kafka providing continuous queries, materialized views, and event streaming pipelines in SQL."
primary_category: data-systems
subcategory: stream-processing
tags: ["sql", "messaging", "analytics", "open-source", "self-hosted", "distributed-systems"]
maintainer:
  name: "Confluent"
  type: company
  url: "https://ksqldb.io"
external_ids:
  github_repo: confluentinc/ksqldb
links:
  official_site: "https://ksqldb.io/"
  documentation: "https://docs.ksqldb.io/en/latest/"
  repository: "https://github.com/confluentinc/ksqldb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "ksqlDB is Apache-2.0 open source; Kafka clusters and managed Confluent offerings are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["SQL", "Java"]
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
  latest_stable: 5.0.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Kafka topics need continuous SQL queries, filtering, joins, and aggregations without writing stream processor code.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want materialized views and derived streams maintained continuously over retained topic data.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your streaming state and joins exceed Kafka Streams semantics, or you have no Kafka cluster to run against.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Declarative streaming SQL accelerates pipelines, but state-store sizing and retention still require Kafka operations expertise.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: requires, status: conditional, conditions: "ksqlDB reads and writes Kafka topics, so a reachable Kafka cluster with adequate retention is mandatory.", evidence_ids: ["ev-002"]}
  - {target_id: tech:flink, relation: alternative_to, status: conditional, conditions: "Both process unbounded streams with state; ksqlDB uses streaming SQL over Kafka while Flink is a general dataflow engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:confluent, relation: works_with, status: conditional, conditions: "Confluent Platform and Confluent Cloud commonly deploy ksqlDB against managed Kafka clusters.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Authenticate ksqlDB server access, enable TLS to Kafka, and scope topic ACLs per application."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but streams, tables, and push queries tightly couple pipelines to Kafka topics and retention."
evidence:
  - {id: ev-001, claim: "ksqlDB GitHub repository publishes ksqlDB under the Apache License 2.0.", source_url: "https://github.com/confluentinc/ksqldb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official ksqlDB documentation covers streams, tables, continuous queries, connectors, and deployment.", source_url: "https://docs.ksqldb.io/en/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:ksqldb: versions.latest_stable (source: https://github.com/confluentinc/ksql/releases/tag/v5.0.0).'
    source_url: https://github.com/confluentinc/ksql/releases/tag/v5.0.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Confluent managed ksqlDB feature boundaries and pricing were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["Docker", "tarball download", "Kubernetes"]
  primary_workflows: ["Create streams and tables over Kafka topics", "Run continuous queries and materialized views", "Serve push queries over derived streams"]
---

# ksqlDB

## Overview
ksqlDB is a streaming SQL engine built for Apache Kafka. It defines streams and tables over topics, executes continuous INSERT SELECT queries and aggregations, and maintains materialized views that applications can poll or subscribe to.

## When to use
- Kafka topics need continuous SQL queries, filtering, joins, and aggregations without writing stream processor code.
- Teams want materialized views and derived streams maintained continuously over retained topic data.

## When to avoid
- Your streaming state and joins exceed Kafka Streams semantics, or you have no Kafka cluster to run against.

## Installation and setup
```bash
docker run -d --name ksqldb -p 8088:8088 confluentinc/ksqldb-server:latest
```

## Configuration and usage
```sql
CREATE STREAM orders (id BIGINT KEY, amount DOUBLE) WITH (kafka_topic='orders', value_format='JSON');
CREATE TABLE totals AS SELECT customer_id, SUM(amount) AS total FROM orders WINDOW TUMULUS (SIZE 1 MINUTE) GROUP BY customer_id;
SELECT * FROM totals EMIT CHANGES;
```

## Limitations and trade-offs
- Declarative streaming SQL accelerates pipelines, but state-store sizing and retention still require Kafka operations expertise.
- Query state lives in Kafka Streams state stores; window and join design must respect retention and repartitioning costs.

## Security and trust
- Authenticate ksqlDB server access, enable TLS to Kafka, and scope topic ACLs per application.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Confluent managed ksqlDB feature boundaries and pricing were not verified in this record.
