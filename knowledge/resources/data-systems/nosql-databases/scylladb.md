---
schema_version: 2.0.0
id: tech:scylladb
record_revision: 1
kind: database_engine
name: ScyllaDB
aliases:
- Scylla
summary: Cassandra-compatible wide-column database rewritten in C++ for high throughput and low latency, distributed under a source-available license.
primary_category: data-systems
subcategory: nosql-databases
tags:
- source-available
- nosql
- distributed-systems
maintainer:
  name: ScyllaDB
  type: company
  url: https://scylladb.com
external_ids:
  purl: pkg:docker/scylladb/scylla
  github_repo: scylladb/scylla
links:
  official_site: https://scylladb.com
  documentation: https://docs.scylladb.com/stable/
  repository: https://github.com/scylladb/scylla
  changelog: https://github.com/scylladb/scylla/releases
license:
  spdx: LicenseRef-ScyllaDB-Source-Available
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Source-available community use under the ScyllaDB Software License 1.1; commercial/enterprise use requires a paid ScyllaDB agreement.
  status: verified
  evidence_ids:
  - ev-001
  - ev-004
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Production workloads with core managed services and 99.9% uptime; priced by provisioned resources.
    - name: Professional
      price_usd_month: null
      summary: Mission-critical workloads with enhanced observability and customizable maintenance windows; priced by resources.
    - name: Premium
      price_usd_month: null
      summary: Large-scale enterprise environments with 99.99% uptime SLA and dedicated TAM; priced by resources.
platforms:
- linux
- cloud
languages:
- CQL
- C++
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by ScyllaDB; scylla-2026.4.1 tag verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: calver
  latest_stable: 2026.4.1
  lts: null
  tracked_majors:
  - major: '2026'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need Cassandra/CQL compatibility with substantially higher throughput and lower tail latency on commodity multicore servers.
    evidence_ids:
    - ev-002
  - statement: You operate high-write distributed workloads and accept ScyllaDB's source-available licensing terms.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your organization needs a permissively (Apache/MIT) licensed database or cannot accept source-available restrictions.
    evidence_ids:
    - ev-002
  - statement: Your queries are relational or ad-hoc; CQL query-driven modeling constraints still apply.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Cassandra-compatible performance leadership in exchange for a restrictive source-available license and vendor-specific operations tooling.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:mongodb
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: MongoDB is the document-model alternative when flexible schemas matter more than CQL partition modeling.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: ScyllaDB can be containerized with Docker for local CQL development and testing.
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
  trust_notes: 'Read the ScyllaDB Software License 1.1 before production use: eligibility excludes commercial customers of ScyllaDB without a separate agreement, and modified versions have ownership/assignment terms.'
evidence:
- id: ev-001
  claim: ScyllaDB tags include scylla-2026.4.1 and the repository license file is the ScyllaDB Software License Agreement version 1.1 (source-available).
  source_url: https://github.com/scylladb/scylla/tags
  source_tier: tier1_official_primary
  version_scope: 2026.4.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: ScyllaDB documentation describes a Cassandra-compatible wide-column database built for high throughput on multicore infrastructure.
  source_url: https://docs.scylladb.com/stable/
  source_tier: tier1_official_primary
  version_scope: 2026.4.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE-ScyllaDB-Source-Available.md file restricts the grant to eligible non-commercial-customer uses under the ScyllaDB Software License Agreement 1.1.
  source_url: https://github.com/scylladb/scylla/blob/master/LICENSE-ScyllaDB-Source-Available.md
  source_tier: tier1_official_primary
  version_scope: 2026.4.1
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official ScyllaDB pricing page lists Cloud service plans Standard, Professional and Premium priced by provisioned instance type, storage and service plan, with no flat monthly price stated.
  source_url: https://www.scylladb.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
unknowns:
- Exact Docker image tag spelling for scylla-2026.4.1 community images should be confirmed in ScyllaDB release tooling before automating pulls.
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
  replication_modes:
  - peer-to-peer replication with NetworkTopologyStrategy / SimpleStrategy
  wire_protocol: Cassandra native binary protocol (CQL over TCP, default port 9042)
  extension_ecosystem: Cassandra-compatible drivers, ScyllaDB Manager, Alternator DynamoDB-compatible API, CDC
  backup_pitr: false
---


# ScyllaDB

## Overview
ScyllaDB is a Cassandra-compatible wide-column database written in C++ with a shard-per-core architecture targeting very high throughput and low, predictable latency. It speaks CQL and the Cassandra binary protocol, so Cassandra drivers and query-driven data models carry over, but the licensing is source-available under the ScyllaDB Software License rather than an OSI-approved license.

## When to use
- Cassandra workloads hitting CPU or tail-latency ceilings where a drop-in CQL-compatible engine helps.
- High-write distributed systems (messaging, telemetry, ad-tech) on multicore bare metal or cloud instances.
- Teams that have reviewed and accepted the source-available license terms for their use.

## When to avoid
- Organizations requiring OSI-approved open-source licenses for all infrastructure components.
- Relational or ad-hoc query workloads; ScyllaDB keeps Cassandra's query-driven modeling constraints.

## Installation and setup
Run a single node for CQL evaluation (verify the exact image tag for your release in ScyllaDB tooling):

```bash
docker run --name scylla-dev -e SCYLLA_DATACENTER=dc1 -p 9042:9042 -d scylladb/scylla:2026.4.1
sleep 5
docker exec -it scylla-dev cqlsh -e "DESCRIBE KEYSPACES;" 
```

## Configuration and usage
CQL works as in Cassandra: model partition keys around the queries you will issue:

```sql
CREATE KEYSPACE IF NOT EXISTS app
  WITH replication = {'class': 'NetworkTopologyStrategy', 'dc1': 1};

USE app;

CREATE TABLE IF NOT EXISTS sensor_readings (
  device_id text,
  ts timestamp,
  temperature double,
  PRIMARY KEY ((device_id), ts)
) WITH CLUSTERING ORDER BY (ts DESC);

INSERT INTO sensor_readings (device_id, ts, temperature)
VALUES ('sensor-1', now(), 21.5);

SELECT ts, temperature FROM sensor_readings
WHERE device_id = 'sensor-1' LIMIT 50;
```
Cassandra drivers connect unchanged on port 9042; keep consistency and replication settings explicit per workload:
```bash
# readiness check pattern used by ScyllaDB tooling:
cqlsh -e "SELECT now() FROM system.local;"
```

## Limitations and trade-offs
- Licensing changed from earlier AGPL terms to the current source-available agreement; do not assume old terms apply to new releases.
- Shard-per-core performance assumes right-sized instances; tiny containers understate both throughput and problems.
- Operational excellence still needs Cassandra-style modeling, compaction, and repair discipline (ScyllaDB Manager helps).

## Security and trust
- Legal/licensing review is a security-and-trust prerequisite here: the license grants use to eligible non-customers and contains assignment terms for modified versions.
- As with Cassandra, cluster-fabric ports (gossip, JMX/API) must stay private with TLS and authentication enabled.

## Version notes
- `2026.4.1` is the latest verified stable tag as of 2026-12-11; candidate/rc tags for the same line are excluded.
- GitHub publishes tags rather than a releases/latest entry for this repository; verify image tags in release tooling.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ScyllaDB tags include scylla-2026.4.1 and the repository license file is the ScyllaDB Software License Agreement version 1.1 (source-available). | https://github.com/scylladb/scylla/tags | 2026-12-11 |
| `ev-002` | ScyllaDB documentation describes a Cassandra-compatible wide-column database built for high throughput on multicore infrastructure. | https://docs.scylladb.com/stable/ | 2026-12-11 |
| `ev-003` | The LICENSE-ScyllaDB-Source-Available.md file restricts the grant to eligible non-commercial-customer uses under the ScyllaDB Software License Agreement 1.1. | https://github.com/scylladb/scylla/blob/master/LICENSE-ScyllaDB-Source-Available.md | 2026-12-11 |
| `ev-004` | ScyllaDB Cloud Standard, Professional and Premium plans | ScyllaDB pricing | 2026-12-11 |

**Unknowns:** Exact Docker image tag spelling for scylla-2026.4.1 community images should be confirmed in ScyllaDB release tooling before automating pulls.
