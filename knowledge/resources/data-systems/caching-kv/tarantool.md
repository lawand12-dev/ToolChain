---
schema_version: "2.0.0"
id: tech:tarantool
record_revision: 1
kind: database_engine
name: "Tarantool"
aliases: []
summary: "In-memory database and application server combining Lua data access, SQL tables, indexes, and persistent snapshots."
primary_category: data-systems
subcategory: caching-kv
tags: ["nosql", "caching", "acid", "open-source", "self-hosted"]
maintainer:
  name: "Tarantool"
  type: company
  url: "https://www.tarantool.io"
external_ids:
  github_repo: tarantool/tarantool
links:
  official_site: "https://www.tarantool.io/"
  documentation: "https://www.tarantool.io/docs/latest/"
  repository: "https://github.com/tarantool/tarantool"
license:
  spdx: "BSD-2-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Tarantool is BSD-2-Clause open source; enterprise features and support are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["C", "Lua", "SQL"]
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
  latest_stable: "3.9.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: '2015-04-26'
    - major: '2'
      status: current
      released_at: '2018-02-15'
    - major: '3'
      status: current
      released_at: '2023-12-26'
fit:
  use_when:
    - {statement: "Applications need in-memory key-value and document access with Lua stored procedures and transactional updates.", evidence_ids: ["ev-002"]}
    - {statement: "Services want a database plus application server tuned for low-latency in-memory workloads with persistence.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is a conventional relational schema needing mature joins and reporting, or a pure Redis-compatible cache.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "In-memory speed with Lua logic fits session and queue data, but the ecosystem is narrower than Redis or PostgreSQL.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both serve in-memory data access; Tarantool adds Lua application logic and SQL tables while Redis centers on data structures and modules.", evidence_ids: ["ev-002"]}
  - {target_id: tech:memcached, relation: alternative_to, status: conditional, conditions: "Both cache data in memory; Tarantool persists structured spaces with transactions while Memcached is a transient cache.", evidence_ids: ["ev-002"]}
  - {target_id: tech:foundationdb, relation: alternative_to, status: conditional, conditions: "Both provide transactional key-value foundations; Tarantool embeds Lua application servers while FoundationDB is a distributed ordered store.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable guest restrictions and user authentication on iproto, scope Lua code deployment, and back up snapshots off-host."
lock_in:
  level: medium
  notes: "BSD-2-Clause engine, but Lua application code, spaces, and indexes shape the surrounding service architecture."
evidence:
  - {id: ev-001, claim: "Tarantool GitHub repository publishes Tarantool under the BSD 2-Clause license.", source_url: "https://github.com/tarantool/tarantool", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Tarantool documentation covers spaces, indexes, Lua APIs, SQL, replication, and clustering.", source_url: "https://www.tarantool.io/docs/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms tarantool/tarantool latest stable version 3.9.0 (accessed 2026-12-12).","source_url":"https://github.com/tarantool/tarantool/releases/tag/3.9.0","source_tier":"tier2_registry_advisory","version_scope":"3.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tarantool: versions.tracked_majors (source: https://github.com/tarantool/tarantool/releases).'
    source_url: https://github.com/tarantool/tarantool/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/tarantool/releases/3.9). endoflife.date product ''tarantool'' (https://endoflife.date/api/v1/products/tarantool), latest cycle ''3.9'', o…'
    source_url: https://endoflife.date/api/v1/products/tarantool/releases/3.9
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Tarantool enterprise edition feature boundaries were not verified in this record."
spec:
  data_model: "in_memory_key_value_document"
  query_languages: ["Lua API", "SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# Tarantool

## Overview
Tarantool is an in-memory database written in C with an embedded Lua application server. Data lives in typed spaces with primary and secondary indexes, persists through write-ahead logs and snapshots, and is accessed from Lua procedures or SQL.

## When to use
- Applications need in-memory key-value and document access with Lua stored procedures and transactional updates.
- Services want a database plus application server tuned for low-latency in-memory workloads with persistence.

## When to avoid
- Your workload is a conventional relational schema needing mature joins and reporting, or a pure Redis-compatible cache.

## Installation and setup
```bash
docker run -d --name tarantool -p 3301:3301 tarantool/tarantool:latest tarantool -e "box.cfg{listen='3301'}"
```

## Configuration and usage
```lua
box.cfg{listen = '3301'}
local s = box.schema.space.create('users', {format = {{'id', 'unsigned'}, {'name', 'string'}}})
s:create_index('primary', {type = 'tree', parts = {'id'}})
s:insert{1, 'Ada'}
print(s:select{1}[1].name)
```

## Limitations and trade-offs
- In-memory speed with Lua logic fits session and queue data, but the ecosystem is narrower than Redis or PostgreSQL.
- In-memory-first design means RAM sizing drives capacity; Lua-centric development differs from mainstream ORM stacks.

## Security and trust
- Enable guest restrictions and user authentication on iproto, scope Lua code deployment, and back up snapshots off-host.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Tarantool enterprise edition feature boundaries were not verified in this record.
