---
schema_version: "2.0.0"
id: tech:opengauss
record_revision: 2
kind: database_engine
name: "openGauss"
aliases: []
summary: "Open-source relational database derived from PostgreSQL offering SQL compatibility, ACID transactions, and enterprise workload features."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "postgresql", "acid", "open-source", "self-hosted", "distributed-systems"]
maintainer:
  name: "openGauss community"
  type: community
  url: "https://opengauss.org"
external_ids:
  github_repo: opengauss/openGauss-server
links:
  official_site: "https://opengauss.org/"
  documentation: "https://docs.opengauss.org/en/docs/latest/"
  repository: "https://github.com/opengauss/openGauss-server"
license:
  spdx: "MulanPSL-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "openGauss is open source under Mulan PSL v2; commercial support and cloud offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["SQL", "C", "C++"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 7.0.0
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Applications needing a PostgreSQL-compatible relational database with ACID transactions and SQL standards coverage.", evidence_ids: ["ev-002"]}
    - {statement: "Teams standardizing on openGauss for self-hosted transactional workloads with extensions and tooling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is committed to a commercial Oracle-style database, or you have not evaluated openGauss ecosystem support needs.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PostgreSQL lineage eases migration, but the openGauss extension, tooling, and vendor ecosystem differ from upstream PostgreSQL.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are PostgreSQL-lineage relational databases; openGauss develops its own features and ecosystem beyond upstream PostgreSQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:oceanbase, relation: alternative_to, status: conditional, conditions: "Both target enterprise relational workloads; openGauss is PostgreSQL-compatible while OceanBase focuses on distributed MySQL-compatible deployment.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both are open-source relational databases; openGauss follows PostgreSQL lineage while MySQL uses its own server and replication model.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Create least-privilege database roles, enable TLS, and keep administrative superuser access restricted to operators."
lock_in:
  level: low
  notes: "Open-source SQL engine with PostgreSQL-compatible interfaces; extensions and operational tooling still shape migration effort."
evidence:
  - {id: ev-001, claim: "openGauss server GitHub repository publishes the server under the Mulan PSL v2 license.", source_url: "https://github.com/opengauss/openGauss-server", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official openGauss documentation covers installation, SQL, vectorized execution, and distributed deployment options.", source_url: "https://docs.opengauss.org/en/docs/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official openGauss download page lists openGauss 7.0.0 (LTS) among available versions."
    source_url: "https://opengauss.org/en/download/?version=all"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "openGauss distributed-mode feature boundaries and commercial support terms were not verified in this record."
spec:
  data_model: "relational_sql"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# openGauss

## Overview
openGauss is an open-source relational database rooted in PostgreSQL technology, extended with features for enterprise transactional and analytical workloads. It supports standard SQL, stored procedures, and extensions, and can run as a single-node server or in distributed deployments.

## When to use
- Applications needing a PostgreSQL-compatible relational database with ACID transactions and SQL standards coverage.
- Teams standardizing on openGauss for self-hosted transactional workloads with extensions and tooling.

## When to avoid
- Your stack is committed to a commercial Oracle-style database, or you have not evaluated openGauss ecosystem support needs.

## Installation and setup
```bash
docker run -d --name opengauss -p 5432:5432 -e GS_PASSWORD='Gauss@123' opengauss/opengauss:latest
```

## Configuration and usage
```sql
-- PostgreSQL-compatible SQL against openGauss.
CREATE TABLE accounts (id BIGINT PRIMARY KEY, balance NUMERIC(18,2) NOT NULL);
INSERT INTO accounts VALUES (1, 100.00);
SELECT id, balance FROM accounts WHERE id = 1;
```

## Limitations and trade-offs
- PostgreSQL lineage eases migration, but the openGauss extension, tooling, and vendor ecosystem differ from upstream PostgreSQL.
- SQL dialect and extension differences from upstream PostgreSQL and MySQL require compatibility testing before migration.

## Security and trust
- Create least-privilege database roles, enable TLS, and keep administrative superuser access restricted to operators.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. openGauss distributed-mode feature boundaries and commercial support terms were not verified in this record.
