---
schema_version: 2.0.0
id: tech:cassandra
record_revision: 1
kind: database_engine
name: Apache Cassandra
aliases:
- Cassandra
- Apache Cassandra 5
summary: Apache distributed wide-column database with peer-to-peer replication, tunable consistency, and linear write scaling for high-availability workloads.
primary_category: data-systems
subcategory: nosql-databases
tags:
- open-source
- nosql
- wide-column
- distributed
- apache
- high-availability
maintainer:
  name: Apache Software Foundation
  type: foundation
  url: https://cassandra.apache.org
external_ids:
  purl: pkg:docker/library/cassandra
  github_repo: apache/cassandra
links:
  official_site: https://cassandra.apache.org
  documentation: https://cassandra.apache.org/
  repository: https://github.com/apache/cassandra
  changelog: https://cassandra.apache.org/releases.html
  security_advisories: https://github.com/apache/cassandra/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source database; managed Cassandra services are separate offerings.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- SQL (CQL)
- Java
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by the Apache Software Foundation; cassandra-5.0.9 tag verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 5.0.9
  lts: null
  tracked_majors:
  - major: '5'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need always-on writes across multiple nodes or regions where downtime for maintenance is unacceptable.
    evidence_ids:
    - ev-002
  - statement: Your access patterns are known upfront and can be modeled as partition keys with clustering columns (time-series, messaging, IoT).
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your queries are ad-hoc, relational, or join-heavy and cannot be predefined around partition keys.
    evidence_ids:
    - ev-002
  - statement: You need single-primary simplicity and strong ad-hoc consistency checks; a relational database fits better.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Masterless availability and write scaling in exchange for query-model rigidity and eventual-consistency semantics you must design around.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:mongodb
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: MongoDB is the document-model alternative when flexible schemas matter more than partition-key modeling.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Cassandra can be run with Docker for local development and multi-node test topologies.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:clickhouse
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: ClickHouse is the columnar alternative when analytical scans matter more than transactional writes.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: Cassandra clusters rely on node-to-node trust; enable TLS and authentication/authorization, firewall gossip and JMX ports, and review internode encryption before exposing any port.
evidence:
- id: ev-001
  claim: Apache Cassandra tags include cassandra-5.0.9 and the trunk LICENSE.txt is the Apache License 2.0 text.
  source_url: https://github.com/apache/cassandra/tags
  source_tier: tier1_official_primary
  version_scope: 5.0.9
  observed_at: '2026-12-11'
- id: ev-002
  claim: Apache Cassandra documentation describes a distributed wide-column database with tunable consistency and peer-to-peer replication.
  source_url: https://cassandra.apache.org/
  source_tier: tier1_official_primary
  version_scope: 5.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE.txt file in the apache/cassandra repository is the Apache License 2.0 text.
  source_url: https://github.com/apache/cassandra/blob/trunk/LICENSE.txt
  source_tier: tier1_official_primary
  version_scope: 5.0.9
  observed_at: '2026-12-11'
unknowns:
- The exact release date and Java version requirements for cassandra-5.0.9 should be confirmed in Apache release announcements before production rollout.
spec:
  data_model: wide_column
  query_languages:
  - CQL (Cassandra Query Language)
  acid_support: false
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  indexing_engines:
  - primary-key partitioning and clustering
  - secondary indexes (limited)
  - materialized views
  - SASI indexes
  replication_modes:
  - peer-to-peer gossip with NetworkTopologyStrategy / SimpleStrategy replicas
  wire_protocol: Cassandra native binary protocol (CQL over TCP, default port 9042)
  extension_ecosystem: Drivers for Java, Python, Node, Go and C#; CDC, FQL (5.x), and ecosystem tooling such as Medusa backups
  backup_pitr: false
---


# Apache Cassandra

## Overview
Apache Cassandra is the Apache-2.0 distributed wide-column database originally from Facebook. Every node is equal: writes go to any replica, gossip maintains membership, and tunable consistency lets each query trade latency against replica agreement. Data modeling is query-driven, with CQL tables keyed by partition and clustering columns.

## When to use
- High-write, always-available workloads (events, messages, telemetry, IoT) across nodes or regions.
- Access patterns you can enumerate in advance and encode as partition/clustering keys.
- Multi-datacenter deployments needing local writes with replicated reads.

## When to avoid
- Relational schemas with joins, foreign keys, or unpredictable secondary filtering.
- Small applications where an embedded or single-server database removes a whole operational tier.

## Installation and setup
Run a single node for local CQL exploration with the pinned release line:

```bash
docker run --name cassandra-dev -e CASSANDRA_DC=dc1 -p 9042:9042 -d cassandra:5.0.9
sleep 5
docker exec -it cassandra-dev cqlsh -e "DESCRIBE KEYSPACES;" 
```

## Configuration and usage
Model tables around the query you will run; partition key first, clustering columns for ordering:

```sql
-- CQL, not standard SQL
CREATE KEYSPACE IF NOT EXISTS app
  WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};

USE app;

CREATE TABLE IF NOT EXISTS user_events (
  user_id   uuid,
  created_at timestamp,
  event_type text,
  payload text,
  PRIMARY KEY ((user_id), created_at)
) WITH CLUSTERING ORDER BY (created_at DESC);

INSERT INTO user_events (user_id, created_at, event_type, payload)
VALUES (b3d5a1c2-0000-4000-8000-000000000001, now(), 'login', '{"ip":"127.0.0.1"}');

SELECT event_type, created_at FROM user_events
WHERE user_id = b3d5a1c2-0000-4000-8000-000000000001
LIMIT 20;
```
Read with an explicit consistency level when the driver allows it, matching your latency/accuracy trade-off:
```python
# python driver example (cassandra-driver), consistency is per-statement:
# from cassandra.consistency import ConsistencyLevel
# session.execute(
#     "SELECT * FROM user_events WHERE user_id = %s",
#     (user_id,),
#     consistency=ConsistencyLevel.LOCAL_QUORUM,
# )
```

## Limitations and trade-offs
- Query-driven modeling is unforgiving: tables without ALLOW FILTERING-usable keys will scan the cluster.
- Eventual consistency and tombstone/garbage-collection behavior must be understood before deleting data at scale.
- Single-node Docker defaults (SimpleStrategy, RF=1) are for development only, never production topology.

## Security and trust
- Enable client-to-node and internode TLS plus authorizer-based roles before any shared environment; default local setups are trusting.
- JMX and gossip ports must stay on private networks; Cassandra's security model assumes a trusted cluster fabric.

## Version notes
- `5.0.9` is the latest verified stable 5.0.x tag as of 2026-12-11; 6.0 tags are alpha prereleases and excluded.
- The repository publishes release tags and Apache announcements rather than GitHub Releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache Cassandra tags include cassandra-5.0.9 and the trunk LICENSE.txt is the Apache License 2.0 text. | https://github.com/apache/cassandra/tags | 2026-12-11 |
| `ev-002` | Apache Cassandra documentation describes a distributed wide-column database with tunable consistency and peer-to-peer replication. | https://cassandra.apache.org/ | 2026-12-11 |
| `ev-003` | The LICENSE.txt file in the apache/cassandra repository is the Apache License 2.0 text. | https://github.com/apache/cassandra/blob/trunk/LICENSE.txt | 2026-12-11 |

**Unknowns:** The exact release date and Java version requirements for cassandra-5.0.9 should be confirmed in Apache release announcements before production rollout.
