---
schema_version: 2.0.0
id: tech:mariadb
record_revision: 4
kind: database_engine
name: MariaDB
aliases:
- mariadb-server
- mysql-fork
summary: Community-developed fork of MySQL with drop-in wire/client compatibility, multiple storage engines (InnoDB/Aria/MyRocks/ColumnStore), and GPLv2 server licensing.
primary_category: data-systems
subcategory: relational-databases
tags:
- open-source
- sql
- mysql
- gpl
- self-hosted
maintainer:
  name: MariaDB Foundation / MariaDB plc
  type: foundation
  url: https://mariadb.org
external_ids:
  purl: pkg:docker/library/mariadb
  github_repo: MariaDB/server
links:
  official_site: https://mariadb.org
  documentation: https://mariadb.com/docs/server/
  repository: https://github.com/MariaDB/server
  changelog: https://github.com/MariaDB/server/releases
  security_advisories: https://github.com/MariaDB/server/security/advisories
license:
  spdx: GPL-2.0-only
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: GPLv2-licensed community server (client libraries LGPL); MariaDB Enterprise Platform and managed cloud are commercial.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- SQL
- C++
- C
software_status:
  state: active
  replaced_by: null
  note: MariaDB 13.1.2 verified on 2026-12-11 from GitHub releases/latest (tag mariadb-13.1.2); server GPLv2 confirmed via COPYING/license endpoint (GPL-2.0). Docker tag mariadb:13.1.2 verified on Docker Hub.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 13.1.2
  lts: null
  tracked_majors:
  - major: '13'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
  - major: '12'
    status: supported
    released_at: null
    eol_at: 2029-06-12
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need a MySQL-compatible relational server with permissive deployment freedom under GPLv2, plus engines like MyRocks/ColumnStore for specific workloads.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your stack depends on MySQL-only features/certifications or Oracle MySQL Enterprise tooling.
    evidence_ids:
    - ev-002
  - statement: You require an OSI permissive license for embedding the server; GPL-2.0-only carries copyleft obligations for distribution.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: MySQL wire compatibility with community governance, traded against GPL copyleft and divergence from upstream MySQL features.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:postgresql
  relation: alternative_to
  source_version_range: null
  target_version_range: '>=19.0'
  conditions: Relational alternative with stricter SQL conformance and a permissive PostgreSQL license, but no MySQL wire compatibility.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:drizzle-orm
  relation: works_with
  source_version_range: '>=13.1'
  target_version_range: '>=0.45'
  conditions: Drizzle ORM supports MariaDB/MySQL dialects for typed queries and migrations.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=13.1'
  target_version_range: null
  conditions: Official Docker image mariadb:13.1.2 for local development and CI services.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 4.8
  permissions_required:
  - network_listener
  - filesystem_read_write
  trust_notes: GPL-2.0-only applies to the server binary; client libraries are LGPL. Enable TLS, least-privilege accounts, and audit plugins (validate_password, auditing) per deployment; test binary-log PITR restores.
lock_in:
  level: low
evidence:
- id: ev-001
  claim: MariaDB 13.1.2 is the latest GitHub release of MariaDB/server (tag mariadb-13.1.2, 2026-11-21) and the server is GPLv2-licensed (COPYING).
  source_url: https://github.com/MariaDB/server/releases
  source_tier: tier1_official_primary
  version_scope: 13.1.2
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official MariaDB docs describe storage engines, replication (asynchronous/semi-sync/multi-source), Galera clustering, and MySQL compatibility.
  source_url: https://mariadb.com/docs/server/
  source_tier: tier1_official_primary
  version_scope: 13.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official MariaDB/server release mariadb-13.1.2 confirms MariaDB Server version 13.1.2."
  source_url: "https://github.com/MariaDB/server/releases/tag/mariadb-13.1.2"
  source_tier: "tier1_official_primary"
  version_scope: "13.1.2"
  observed_at: "2026-12-15"
unknowns:
- MariaDB Enterprise (SkySQL/Enterprise Platform) feature and support terms are commercial and versioned separately from community 13.1.
spec:
  data_model: relational
  query_languages:
  - SQL (MySQL dialect)
  acid_support: true
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  indexing_engines:
  - B-tree (InnoDB)
  - full-text
  - spatial
  - prefix/full indexes
  replication_modes:
  - asynchronous and semi-synchronous replication
  - multi-source replication
  - Galera Cluster (virtual synchrony)
  wire_protocol: MySQL wire protocol, default port 3306
  extension_ecosystem: storage engines (InnoDB, Aria, RocksDB/MyRocks, ColumnStore), encryption/audit plugins
  backup_pitr: true
---

# MariaDB

## Overview
MariaDB started as a community fork of MySQL by its original authors and remains wire- and client-compatible with MySQL for most workloads, while diverging with its own features: pluggable storage engines (InnoDB, Aria, MyRocks, ColumnStore), multi-source replication, sequence support, and community governance through the MariaDB Foundation. The server is GPLv2-licensed (client libraries LGPL); MariaDB Enterprise Platform is the commercial tier.

## When to use
- MySQL-compatible workloads wanting a GPLv2 community server without Oracle MySQL licensing/roadmap constraints.
- OLTP with InnoDB plus analytical offloads to ColumnStore or MyRocks for write-heavy/LSM patterns.
- Replication topologies beyond single-source (multi-source, Galera clustering).

## When to avoid
- Hard dependencies on MySQL Enterprise-only features or Oracle support contracts.
- Embedding/distribution scenarios incompatible with GPL-2.0-only server terms (get legal review).

## Installation and setup
```bash
docker run -d --name mariadb \
  -e MARIADB_ROOT_PASSWORD=change-me-strong \
  -e MARIADB_DATABASE=catalog \
  -p 3306:3306 -v mariadb_data:/var/lib/mysql \
  mariadb:13.1.2

mariadb --version   # client from the same release train
```

Or install the MariaDB 13.1 apt repository (`apt-get install mariadb-server`) on Debian/Ubuntu.

## Configuration and usage
Tune InnoDB durability and slow-query visibility in `my.cnf`:

```ini
[mysqld]
bind-address = 127.0.0.1
character-set-server = utf8mb4
collation-server = utf8mb4_unicode_ci
innodb_flush_log_at_trx_commit = 1
sync_binlog = 1
slow_query_log = 1
long_query_time = 0.5
```

```sql
CREATE TABLE resources (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  slug VARCHAR(191) NOT NULL UNIQUE,
  kind VARCHAR(64) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_kind_created (kind, created_at)
) ENGINE=InnoDB;
```

## Limitations and trade-offs
- Feature divergence from MySQL grows over time; validate compatibility if migrating between them.
- GPL-2.0-only server terms need legal review for embedded/distributed products.
- Enterprise features (advanced auditing, support) sit in the commercial Enterprise Platform.

## Security and trust
- Bind to localhost/private network by default; enable TLS (`ssl_cert`/`ssl_key`) for remote clients.
- Use least-privilege app users (never root from apps), `validate_password` policy, and test PITR restores from binary logs + backups (MariaBackup).

## Version notes
- `13.1.2` is the latest verified stable release (GitHub tag `mariadb-13.1.2`, 2026-11-21, observed 2026-12-11; Docker tag verified). Long-term-support trains (e.g. 11.4/11.8 lines) receive fixes on their own cadence — pin your train deliberately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `mariadb-13.1.2` and GPLv2 server license | GitHub MariaDB/server releases + COPYING | 2026-12-11 |
| `ev-002` | Engines, replication, Galera, MySQL compatibility | mariadb.com/docs/server | 2026-12-11 |

**Unknowns:** Enterprise Platform feature matrix is commercial and versioned separately from community releases.
