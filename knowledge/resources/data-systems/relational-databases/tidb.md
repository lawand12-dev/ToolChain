---
schema_version: 2.0.0
id: tech:tidb
record_revision: 4
kind: database_engine
name: TiDB
aliases:
- TiDB Server
- PingCAP TiDB
summary: PingCAP's distributed MySQL-compatible SQL database with TiKV transactional storage, PD scheduling, horizontal scaling, and optional TiFlash HTAP.
primary_category: data-systems
subcategory: relational-databases
tags:
- open-source
- sql
- distributed-systems
- mysql
- acid
maintainer:
  name: PingCAP
  type: company
  url: https://www.pingcap.com
external_ids:
  purl: pkg:docker/pingcap/tidb
  github_repo: pingcap/tidb
  context7_id: /pingcap/tidb
links:
  official_site: https://www.pingcap.com
  documentation: https://docs.pingcap.com/tidb/stable
  repository: https://github.com/pingcap/tidb
  changelog: https://github.com/pingcap/tidb/releases
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Apache-2.0 self-managed TiDB is free; TiDB Cloud and enterprise support are paid.
  status: verified
  evidence_ids:
  - ev-001
  - ev-004
  tiers:
    - name: TiDB Cloud Starter
      price_usd_month: 0
      summary: $0/month with free monthly allowance (25 GiB row storage, 250M request units); usage beyond is billed.
    - name: TiDB Cloud Essential
      price_usd_month: 400
      summary: Compute from $400/month; minimum capacity charges apply, storage extra.
    - name: TiDB Cloud Premium
      price_usd_month: 1800
      summary: Compute from $1,800/month; minimum capacity charges apply, storage extra.
    - name: TiDB Cloud Dedicated
      price_usd_month: 1376
      summary: Cluster from $1,376/month; rates vary by provider, region and configuration.
platforms:
- linux
- macos
- windows
- cloud
languages:
- SQL
- Go
- Rust
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by PingCAP; v8.5.8 stable release verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 8.5.8
  lts: null
  tracked_majors:
  - major: '8'
    status: current
    released_at: '2026-08-27'
    eol_at: null
    snapshot_path: null
    migration_url: null
  - major: '7'
    status: maintenance
    released_at: '2026-09-17'
    eol_at: null
    snapshot_path: knowledge/versions/tech-tidb/7.md
    migration_url: https://github.com/pingcap/tidb/releases/tag/v7.5.8
fit:
  use_when:
  - statement: You need MySQL-compatible SQL that scales writes and storage horizontally without manual sharding.
    evidence_ids:
    - ev-002
  - statement: You want one system for OLTP plus HTAP analytics via TiFlash instead of a separate warehouse pipeline.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your dataset fits comfortably on one PostgreSQL/MySQL primary; TiDB's multi-process topology is operational overhead.
    evidence_ids:
    - ev-002
  - statement: You need PostgreSQL dialect or extensions that TiDB's MySQL compatibility does not provide.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Elastic distributed transactions in exchange for operating PD, TiKV, and TiDB processes and higher baseline latency than a single-node RDBMS.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:postgresql
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: PostgreSQL is the single-primary alternative when simple operations outweigh distributed scaling.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:mariadb
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: MariaDB is the single-server MySQL-family alternative when compatibility matters more than distribution.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: TiDB's PD, TiKV, and TiDB processes can be containerized with Docker for development and evaluation.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 8.2
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: TiDB exposes the MySQL wire protocol on port 4000; restrict network access, use TLS and scoped accounts in production, and review TiCDC/table-filter configuration for data leakage.
lock_in:
  level: low
evidence:
- id: ev-001
  claim: TiDB v8.5.8 is a published stable release in the pingcap/tidb repository under the Apache-2.0 License.
  source_url: https://github.com/pingcap/tidb/releases/tag/v8.5.8
  source_tier: tier1_official_primary
  version_scope: 8.5.8
  observed_at: '2026-12-11'
- id: ev-002
  claim: TiDB documentation describes a MySQL-compatible distributed SQL database built on TiKV storage with PD scheduling and optional TiFlash HTAP analytics.
  source_url: https://docs.pingcap.com/tidb/stable
  source_tier: tier1_official_primary
  version_scope: 8.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the pingcap/tidb repository is the Apache License 2.0 text.
  source_url: https://github.com/pingcap/tidb/blob/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: 8.5.8
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official TiDB pricing page lists Cloud Starter starting at $0/month with free allowance, Essential compute from $400/month, Premium compute from $1,800/month, and Dedicated cluster from $1,376/month.
  source_url: https://www.pingcap.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
unknowns:
- Date-based v26.x tags exist without matching GitHub Releases at verification time, and releases/latest resolves to the later-published v7.5.8 LTS patch; confirm the intended line before pinning.
spec:
  data_model: distributed_relational_newsql
  query_languages:
  - SQL (MySQL dialect)
  acid_support: true
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  indexing_engines:
  - B-tree (TiKV coprocessor)
  - unique and compound indexes
  replication_modes:
  - multi-raft replication managed by PD across TiKV peers
  wire_protocol: MySQL wire protocol, default port 4000
  extension_ecosystem: TiCDC change data capture, TiFlash HTAP columnar engine, BR backup and restore, TiUP tooling
  backup_pitr: true
---


# TiDB

## Overview
TiDB is PingCAP's Apache-2.0 distributed SQL database. It speaks the MySQL wire protocol and dialect, stores data in TiKV with multi-raft replication scheduled by PD, and scales reads and writes by adding TiKV/TiDB nodes. Optional TiFlash adds columnar HTAP analytics beside the transactional store.

## When to use
- MySQL-compatible applications outgrowing single-primary storage or painful manual sharding.
- HTAP workloads needing analytical queries over freshly written operational data without ETL lag.
- Teams wanting strong consistency with horizontal write scaling and online schema changes.

## When to avoid
- Small or medium datasets where PostgreSQL or MySQL on one node is simpler and faster.
- PostgreSQL-dialect workloads, exotic extensions, or stored-procedure-heavy estates that do not port cleanly.

## Installation and setup
Run a minimal three-process PD/TiKV/TiDB topology with Docker for evaluation (production uses TiUP or Kubernetes operators):

```bash
docker pull pingcap/tidb:v8.5.8
# see docker-compose snippet below; give TiKV and PD persistent volumes in real deployments
```

## Configuration and usage
Minimal Docker Compose topology for local evaluation of the pinned TiDB 8.5.8 line:

```yaml
services:
  pd:
    image: pingcap/pd:v8.5.8
    command: --name=pd --data-dir=/data/pd --client-urls=http://0.0.0.0:2379 --peer-urls=http://0.0.0.0:2380
    ports: ["2379:2379"]
  tikv:
    image: pingcap/tikv:v8.5.8
    command: --addr=0.0.0.0:20160 --data-dir=/data/tikv --pd-endpoints=pd:2379
    ports: ["20160:20160"]
  tidb:
    image: pingcap/tidb:v8.5.8
    command: --store=tikv --path=pd:2379 --host=0.0.0.0 --port=4000
    ports: ["4000:4000"]
```
Connect with any MySQL client on port 4000 and use standard MySQL-dialect SQL:
```sql
CREATE TABLE events (
  id BIGINT NOT NULL AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user (user_id)
);
INSERT INTO events (user_id) VALUES (42);
SELECT id, user_id FROM events;
```

## Limitations and trade-offs
- Operating PD, TiKV, and TiDB (plus TiCDC/TiFlash if enabled) is materially more work than one database process.
- Distributed transactions add network latency; single-node PostgreSQL/MySQL wins on small workloads.
- MySQL compatibility is broad but not total: check unsupported syntax and per-feature behavior before migrating.

## Security and trust
- TiDB speaks MySQL protocol on 4000; firewall it, enable TLS, and never reuse the default root account from examples in production.
- TiCDC filters and backup scopes determine what data leaves the cluster; review them like egress policy.

## Version notes
- `v8.5.8` is the latest major-line stable GitHub release verified as of 2026-12-11 (published 2026-08-27); the 7.5 LTS line remains in maintenance with v7.5.8 published later.
- Pin PD, TiKV, TiDB (and TiFlash/TiCDC if used) to the same minor version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TiDB v8.5.8 is a published stable release in the pingcap/tidb repository under the Apache-2.0 License. | https://github.com/pingcap/tidb/releases/tag/v8.5.8 | 2026-12-11 |
| `ev-002` | TiDB documentation describes a MySQL-compatible distributed SQL database built on TiKV storage with PD scheduling and optional TiFlash HTAP analytics. | https://docs.pingcap.com/tidb/stable | 2026-12-11 |
| `ev-003` | The LICENSE file in the pingcap/tidb repository is the Apache License 2.0 text. | https://github.com/pingcap/tidb/blob/master/LICENSE | 2026-12-11 |
| `ev-004` | TiDB Cloud Starter, Essential, Premium and Dedicated pricing | TiDB Cloud pricing | 2026-12-11 |

**Unknowns:** Date-based v26.x tags exist without matching GitHub Releases at verification time, and releases/latest resolves to the later-published v7.5.8 LTS patch; confirm the intended line before pinning.
