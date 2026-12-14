---
schema_version: "2.0.0"
id: tech:citus
record_revision: 1
kind: library
name: "Citus"
aliases: []
summary: "Distributed PostgreSQL extension that scales out tables and connections across nodes while keeping standard SQL and transactions."
primary_category: data-systems
subcategory: relational-databases
tags: ["postgresql", "sql", "distributed-systems", "acid", "extensible", "open-source"]
maintainer:
  name: "Citus contributors"
  type: community
  url: "https://www.citusdata.com"
external_ids:
  github_repo: citusdata/citus
links:
  official_site: "https://www.citusdata.com/"
  documentation: "https://docs.citusdata.com/en/stable/"
  repository: "https://github.com/citusdata/citus"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Citus community edition is Apache-2.0 open source; managed Citus offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["SQL", "C"]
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
  latest_stable: "14.4.1"
  lts: null
  tracked_majors:
    - major: '5'
      status: eol
      released_at: '2016-03-24'
    - major: '6'
      status: eol
      released_at: '2016-11-10'
      snapshot_path: knowledge/versions/tech-citus/6.md
      migration_url: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1
    - major: '7'
      status: eol
      released_at: '2017-08-28'
      snapshot_path: knowledge/versions/tech-citus/7.md
      migration_url: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1
    - major: '8'
      status: eol
      released_at: '2018-10-31'
      snapshot_path: knowledge/versions/tech-citus/8.md
      migration_url: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1
    - major: '9'
      status: eol
      released_at: '2019-10-10'
      snapshot_path: knowledge/versions/tech-citus/9.md
      migration_url: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1
    - major: '10'
      status: eol
      released_at: '2021-02-16'
      snapshot_path: knowledge/versions/tech-citus/10.md
      migration_url: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1
    - major: '11'
      status: eol
      released_at: '2022-06-16'
      snapshot_path: knowledge/versions/tech-citus/11.md
      migration_url: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1
    - major: '12'
      status: unknown
      released_at: '2023-07-18'
    - major: '13'
      status: current
      released_at: '2025-02-06'
    - major: '14'
      status: current
      released_at: '2026-02-17'
fit:
  use_when:
    - {statement: "PostgreSQL tables have outgrown one node and need distributed tables with sharding by a tenant or key column.", evidence_ids: ["ev-002"]}
    - {statement: "Multi-tenant SaaS workloads need per-tenant sharding while retaining PostgreSQL SQL and extensions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload fits one well-tuned PostgreSQL primary, or queries are dominated by uncoordinated cross-shard joins.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Transparent distribution keeps SQL familiar, but shard-key choice and distributed plans constrain later schema and query design.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Citus runs as a PostgreSQL extension, so PostgreSQL remains the underlying database on every coordinator and worker node.", evidence_ids: ["ev-002"]}
  - {target_id: tech:vitess, relation: alternative_to, status: conditional, conditions: "Both scale relational SQL horizontally; Citus distributes PostgreSQL tables while Vitess shards MySQL transparently.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Citus runs inside PostgreSQL with database credentials; restrict coordinator access and use least-privilege worker roles."
lock_in:
  level: low
  notes: "Apache-2.0 extension on standard PostgreSQL; shard keys and distributed-table definitions shape migration effort."
evidence:
  - {id: ev-001, claim: "Citus GitHub repository publishes the distributed PostgreSQL extension under the Apache License 2.0.", source_url: "https://github.com/citusdata/citus", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Citus documentation covers distributed tables, sharding, reference tables, and PostgreSQL compatibility.", source_url: "https://docs.citusdata.com/en/stable/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms citusdata/citus latest stable version 14.4.1 (accessed 2026-12-12).","source_url":"https://github.com/citusdata/citus/releases/tag/v14.4.1","source_tier":"tier2_registry_advisory","version_scope":"14.4.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:citus: versions.tracked_majors (source: https://github.com/citusdata/citus/releases).'
    source_url: https://github.com/citusdata/citus/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1). github releases citusdata/citus: major 5 last tag v5.2.2 published 2016-11-07; major 8 first tag…'
    source_url: https://api.github.com/repos/citusdata/citus/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/citusdata/citus/releases/tag/v14.4.1). GitHub GET /repos/citusdata/citus/releases/latest tag_name=v14.4.1 prerelease=false; tag stripped of leading v = 1…'
    source_url: https://github.com/citusdata/citus/releases/tag/v14.4.1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Citus enterprise and managed service feature boundaries were not verified in this record."
spec:
  package_ecosystem: "PostgreSQL extension"
  package_name: "citus"
  install_command: "CREATE EXTENSION citus;"
  module_formats: ["postgresql_extension"]
---

# Citus

## Overview
Citus is an extension that turns PostgreSQL into a distributed database. Tables can be sharded across worker nodes by a distribution column, reference tables replicate lookup data, and the planner pushes queries down while presenting one PostgreSQL endpoint.

## When to use
- PostgreSQL tables have outgrown one node and need distributed tables with sharding by a tenant or key column.
- Multi-tenant SaaS workloads need per-tenant sharding while retaining PostgreSQL SQL and extensions.

## When to avoid
- Your workload fits one well-tuned PostgreSQL primary, or queries are dominated by uncoordinated cross-shard joins.

## Installation and setup
```bash
docker run -d --name citus -p 5432:5432 -e POSTGRES_PASSWORD=secret citusdata/citus:latest
```

## Configuration and usage
```sql
CREATE EXTENSION citus;
CREATE TABLE orders (tenant_id BIGINT, order_id BIGINT, amount NUMERIC);
SELECT create_distributed_table('orders', 'tenant_id');
SELECT tenant_id, sum(amount) FROM orders GROUP BY tenant_id;
```

## Limitations and trade-offs
- Transparent distribution keeps SQL familiar, but shard-key choice and distributed plans constrain later schema and query design.
- Queries that cannot use the shard key fan out to every shard; cross-shard joins and strong transactions are costlier than on one node.

## Security and trust
- Citus runs inside PostgreSQL with database credentials; restrict coordinator access and use least-privilege worker roles.
- Never interpolate untrusted values into SQL; build queries with bound parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Citus enterprise and managed service feature boundaries were not verified in this record.
