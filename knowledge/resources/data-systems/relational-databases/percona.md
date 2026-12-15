---
schema_version: "2.0.0"
id: tech:percona
record_revision: 2
kind: database_engine
name: "Percona Server"
aliases: ["Percona Server for MySQL"]
summary: "MySQL-compatible relational database server adding enhanced InnoDB performance, diagnostics, pluggable storage engines, and backup tooling."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "mysql", "acid", "open-source", "self-hosted", "gpl", "performance"]
maintainer:
  name: "Percona"
  type: company
  url: "https://www.percona.com"
external_ids:
  github_repo: percona/percona-server
links:
  official_site: "https://www.percona.com/software/mysql-distribution/percona-server"
  documentation: "https://docs.percona.com/percona-server/latest/"
  repository: "https://github.com/percona/percona-server"
license:
  spdx: "GPL-2.0-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Percona Server is GPL-2.0 open source; Percona support, consulting, and managed services are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["SQL", "C++"]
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
  latest_stable: "8.4.13-13"
  lts: null
  tracked_majors: [{"major": "8", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "MySQL workloads needing enhanced InnoDB performance, thread pooling, and operational diagnostics without changing SQL dialect.", evidence_ids: ["ev-002"]}
    - {statement: "Existing MySQL deployments where Percona Server backup and monitoring tooling replaces community defaults.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need PostgreSQL-specific extensibility or a fully distributed multi-primary database rather than a MySQL-compatible server.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "MySQL compatibility preserves drivers and skills, at the cost of GPL terms and Percona-specific plugins and defaults.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both are MySQL-dialect relational servers; Percona Server enhances upstream MySQL with performance and tooling features.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mariadb, relation: alternative_to, status: conditional, conditions: "Both are MySQL-compatible servers; Percona Server tracks MySQL releases with Percona plugins while MariaDB maintains its own fork and features.", evidence_ids: ["ev-002"]}
  - target_id: "tech:postgresql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Percona Server is a MySQL-compatible relational database server, while PostgreSQL is an independent object-relational database system."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Create least-privilege application users and keep root credentials out of images; enable TLS and restrict port 3306 to trusted networks."
lock_in:
  level: low
  notes: "MySQL wire compatibility and standard SQL keep exit simple; Percona plugins and XtraBackup formats add operational specifics."
evidence:
  - {id: ev-001, claim: "Percona Server GitHub repository publishes Percona Server under the GNU GPL version 2.", source_url: https://github.com/percona/percona-server, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Percona Server documentation covers installation, InnoDB enhancements, XtraBackup, and monitoring plugins.", source_url: https://docs.percona.com/percona-server/latest/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 8.4.13-13 confirmed via Official Percona Server for MySQL docs release-notes index first (newest) entry: 'Percona Server for MySQL 8.4.13-13 (2026-11-30)'. (accessed 2026-12-12).", "source_url": "https://docs.percona.com/percona-server/latest/", "source_tier": "tier1_official_primary", "version_scope": "8.4.13-13", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Percona Server version alignment with each MySQL release and support terms were not verified in this record."
spec:
  data_model: "relational_sql"
  query_languages: ["SQL", "MySQL dialect"]
  acid_support: true
  deployment_modes: ["self_hosted"]
---

# Percona Server

## Overview
Percona Server for MySQL is a MySQL-compatible relational server enhanced by Percona. It keeps the MySQL dialect and InnoDB storage while adding thread pooling, diagnostics, pluggable engines, and operational tooling such as XtraBackup.

## When to use
- MySQL workloads needing enhanced InnoDB performance, thread pooling, and operational diagnostics without changing SQL dialect.
- Existing MySQL deployments where Percona Server backup and monitoring tooling replaces community defaults.

## When to avoid
- You need PostgreSQL-specific extensibility or a fully distributed multi-primary database rather than a MySQL-compatible server.

## Installation and setup
```bash
docker run -d --name percona -e MYSQL_ROOT_PASSWORD=dev-only-change-me -p 3306:3306 percona/percona-server:8.0
```

## Configuration and usage
```sql
CREATE TABLE orders (id BIGINT AUTO_INCREMENT PRIMARY KEY, amount DECIMAL(18,2) NOT NULL) ENGINE=InnoDB;
INSERT INTO orders (amount) VALUES (19.99);
SELECT id, amount FROM orders;
```

## Limitations and trade-offs
- MySQL compatibility preserves drivers and skills, at the cost of GPL terms and Percona-specific plugins and defaults.
- Thread pooling, audit, and backup plugins need explicit configuration; defaults alone do not deliver the full Percona performance gains.

## Security and trust
- Create least-privilege application users and keep root credentials out of images; enable TLS and restrict port 3306 to trusted networks.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Percona Server version alignment with each MySQL release and support terms were not verified in this record.
