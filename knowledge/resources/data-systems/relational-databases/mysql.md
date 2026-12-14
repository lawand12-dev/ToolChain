---
schema_version: 2.0.0
id: tech:mysql
record_revision: 3
kind: database_engine
name: MySQL
aliases:
- MySQL Server
- MySQL Community
summary: Oracle's GPL-licensed relational database server with InnoDB transactions, MySQL-dialect SQL, replication, and broad driver and tooling support.
primary_category: data-systems
subcategory: relational-databases
tags:
- open-source
- sql
- acid
- gpl
- self-hosted
- mysql
maintainer:
  name: Oracle
  type: company
  url: https://www.mysql.com
external_ids:
  purl: pkg:docker/library/mysql
  github_repo: mysql/mysql-server
  context7_id: /mysql/mysql-server
links:
  official_site: https://www.mysql.com
  documentation: https://dev.mysql.com/doc/
  repository: https://github.com/mysql/mysql-server
  changelog: https://github.com/mysql/mysql-server/releases
  pricing: https://www.mysql.com/products/community/
license:
  spdx: GPL-2.0-only
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: MySQL Community Server is GPL-2.0 licensed and free; Oracle commercial editions and HeatWave services are paid.
  status: verified
  evidence_ids:
  - ev-001
  tiers:
    - name: MySQL Community Edition
      price_usd_month: 0
      summary: Freely downloadable version of MySQL, available under the GPL license.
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
  note: Actively maintained by Oracle; mysql-26.10.0 tag verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 26.10.0
  lts: null
  tracked_majors:
  - major: '26'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need a widely supported ACID SQL database with huge driver, ORM, and hosting ecosystems and MySQL-dialect SQL.
    evidence_ids:
    - ev-002
  - statement: Your workload is transactional OLTP that benefits from InnoDB row locking, replication, and mature operational tooling.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need PostgreSQL-specific features (rich types, extensibility, JSONB operators) that MySQL lacks or expresses differently.
    evidence_ids:
    - ev-002
  - statement: You require distributed multi-region strong consistency; evaluate CockroachDB or TiDB style architectures instead.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Operational maturity and ecosystem breadth in exchange for GPL licensing terms and dialect differences from PostgreSQL.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:mariadb
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: MariaDB is the community fork alternative in the MySQL-compatible family.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:postgresql
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: PostgreSQL is the alternative when extensibility and advanced SQL features matter more than MySQL compatibility.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:drizzle-orm
  relation: works_with
  source_version_range: '>=26'
  target_version_range: null
  conditions: Drizzle ORM connects to MySQL through its MySQL dialect and mysql2 driver.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 5.1
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: MySQL Community licensing is GPL-2.0 with additional permissions for linking certain libraries; review distribution terms and keep root credentials out of images and compose files.
lock_in:
  level: low
evidence:
- id: ev-001
  claim: MySQL Server tags include mysql-26.10.0 and the trunk LICENSE identifies MySQL 26.10.0 Community under GPLv2 with additional permissions.
  source_url: https://github.com/mysql/mysql-server/tags
  source_tier: tier1_official_primary
  version_scope: 26.10.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: MySQL documentation describes the Community Server as a GPL-licensed relational database with InnoDB transactional storage.
  source_url: https://dev.mysql.com/doc/
  source_tier: tier1_official_primary
  version_scope: 26.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The mysql/mysql-server LICENSE file states this MySQL 26.10.0 Community release is under version 2 of the GNU GPL with additional permissions.
  source_url: https://github.com/mysql/mysql-server/blob/trunk/LICENSE
  source_tier: tier1_official_primary
  version_scope: 26.10.0
  observed_at: '2026-12-11'
unknowns:
- Whether mysql-26.10.0.1 respin supersedes 26.10.0 for new deployments should be confirmed in Oracle release notes for the exact patch you pin.
spec:
  data_model: relational
  query_languages:
  - SQL (MySQL dialect)
  acid_support: true
  deployment_modes:
  - self_hosted
  - managed
  indexing_engines:
  - B-tree (InnoDB)
  - full-text
  - spatial
  replication_modes:
  - asynchronous replication
  - Group Replication / InnoDB Cluster
  wire_protocol: MySQL wire protocol, default port 3306
  extension_ecosystem: InnoDB storage engine, plugins, Connector drivers, MySQL Router, HeatWave (commercial)
  backup_pitr: true
---


# MySQL

## Overview
MySQL Community Server is Oracle's GPL-licensed relational database. InnoDB provides ACID transactions with row-level locking, while MySQL-dialect SQL, replication, and Group Replication cover the standard transactional workload. Its enormous driver, ORM, and managed-hosting ecosystem makes it the default choice for countless web applications.

## When to use
- General-purpose OLTP with mature backup, replication, and monitoring tooling available everywhere.
- Applications already written against MySQL dialect SQL or tools (WordPress-class stacks, legacy PHP/Java estates).
- Teams wanting the widest choice of managed MySQL hosting and compatible alternatives.

## When to avoid
- Workloads needing PostgreSQL extensions, array/composite types, or advanced JSONB querying.
- Distributed active-active writes across regions; plain MySQL replication is asynchronous and single-primary by default.

## Installation and setup
Run the pinned Community Server with Docker for local development:

```bash
docker run --name mysql-dev -e MYSQL_ROOT_PASSWORD=dev-only-change-me -e MYSQL_DATABASE=app -p 3306:3306 -d mysql:26.10.0
docker exec -it mysql-dev mysql -uroot -pdev-only-change-me -e "SELECT VERSION();"
```

## Configuration and usage
Create a transactional table and exercise InnoDB constraints (MySQL dialect):

```sql
CREATE TABLE users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO users (email) VALUES ('dev@example.com');
SELECT id, email, created_at FROM users;
```
Point an ORM/driver at it with least-privilege credentials (never root in app code):
```bash
# app connection string shape (driver-specific):
# mysql://app_user:app_secret@127.0.0.1:3306/app
mysql -h127.0.0.1 -P3306 -uapp_user -p app -e "SHOW TABLES;"
```

## Limitations and trade-offs
- MySQL dialect differs from PostgreSQL in types, identifiers, and functions; porting SQL between them is real work.
- Asynchronous replication can lose transactions on primary failure; Group Replication or managed HA changes that trade-off.
- GPL-2.0 licensing with additional permissions needs legal review if you embed or redistribute MySQL Server itself.

## Security and trust
- Never ship the example root password beyond throwaway local instances; create scoped users and rotate secrets.
- Expose 3306 only on trusted networks; MySQL wire traffic and auth should not cross untrusted networks unencrypted.

## Version notes
- `26.10.0` is the latest verified server tag as of 2026-12-11; the repository publishes tags rather than GitHub Releases.
- The trunk LICENSE identifies this line as MySQL 26.10.0 Community under GPLv2 with additional permissions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MySQL Server tags include mysql-26.10.0 and the trunk LICENSE identifies MySQL 26.10.0 Community under GPLv2 with additional permissions. | https://github.com/mysql/mysql-server/tags | 2026-12-11 |
| `ev-002` | MySQL documentation describes the Community Server as a GPL-licensed relational database with InnoDB transactional storage. | https://dev.mysql.com/doc/ | 2026-12-11 |
| `ev-003` | The mysql/mysql-server LICENSE file states this MySQL 26.10.0 Community release is under version 2 of the GNU GPL with additional permissions. | https://github.com/mysql/mysql-server/blob/trunk/LICENSE | 2026-12-11 |

**Unknowns:** Whether mysql-26.10.0.1 respin supersedes 26.10.0 for new deployments should be confirmed in Oracle release notes for the exact patch you pin.
