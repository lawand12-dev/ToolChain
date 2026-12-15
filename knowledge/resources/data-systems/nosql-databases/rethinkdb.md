---
schema_version: "2.0.0"
id: tech:rethinkdb
record_revision: 2
kind: database_engine
name: "RethinkDB"
aliases: []
summary: "Distributed document database storing JSON with ReQL queries and changefeeds for realtime applications; upstream maintenance is currently uneven."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "distributed-systems", "self-hosted", "jsonb"]
maintainer:
  name: "RethinkDB community"
  type: community
  url: "https://rethinkdb.com"
external_ids:
  github_repo: rethinkdb/rethinkdb
links:
  official_site: "https://rethinkdb.com/"
  documentation: "https://rethinkdb.com/docs/"
  repository: "https://github.com/rethinkdb/rethinkdb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "RethinkDB licence and commercial terms were not verified in this record; upstream maintenance status is uneven."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["ReQL", "JavaScript"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Upstream maintenance is uneven; verify current release activity before committing new workloads."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.4.4"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2013-07-02"
    - major: '2'
      status: current
      released_at: "2015-04-14"
fit:
  use_when:
    - {statement: "Realtime applications needing JSON documents, secondary indexes, and changefeed push updates to subscribed clients.", evidence_ids: ["ev-002"]}
    - {statement: "Existing RethinkDB estates whose ReQL queries and changefeeds already drive live dashboards or collaborative features.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a long-lived system that needs a large vendor ecosystem, frequent releases, or guaranteed upstream maintenance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Changefeeds and ReQL integrated joins fit realtime apps, at the cost of a small ecosystem and uncertain maintenance cadence.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both store JSON documents across clusters; RethinkDB centers on ReQL and changefeeds while MongoDB has broader tooling and hosting.", evidence_ids: ["ev-002"]}
  - {target_id: tech:couchdb, relation: alternative_to, status: conditional, conditions: "Both are JSON document databases; RethinkDB uses ReQL and changefeeds while CouchDB centers on HTTP replication and viewpoints.", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RethinkDB can be run in Docker containers for local or clustered deployment."
    status: "conditional"
    evidence_ids: ["ev-007"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "RethinkDB administration interfaces must not be exposed unauthenticated; enable authentication, TLS proxies, and least-privilege users."
lock_in:
  level: medium
  notes: "ReQL queries and changefeed logic require rewrites to exit, even though documents export as JSON."
evidence:
  - {id: ev-001, claim: "RethinkDB official site describes RethinkDB as a realtime database for building scalable realtime applications.", source_url: https://rethinkdb.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official RethinkDB documentation covers ReQL, sharding, replication, secondary indexes, and changefeeds.", source_url: https://rethinkdb.com/docs/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official rethinkdb/rethinkdb release v2.4.4 confirms version 2.4.4 in this record.", source_url: "https://github.com/rethinkdb/rethinkdb/releases/tag/v2.4.4", source_tier: "tier1_official_primary", version_scope: "2.4.4", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official RethinkDB COPYRIGHT file in the rethinkdb/rethinkdb repository states the software is released under Apache License version 2.0 terms.", source_url: "https://raw.githubusercontent.com/rethinkdb/rethinkdb/HEAD/COPYRIGHT", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Licensing section: RethinkDB is licensed under the open-source Apache 2.0 license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/rethinkdb/rethinkdb", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official rethinkdb/rethinkdb releases page publishes the RethinkDB release history used for tracked majors."
    source_url: "https://github.com/rethinkdb/rethinkdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Docker site presents Docker as a container platform for building and running applications."
    source_url: "https://www.docker.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Upstream maintenance has been uneven, with community maintenance arrangements discussed in 2025; release cadence and licence terms were not verified in this record."
spec:
  data_model: "document"
  query_languages: ["ReQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed"]
---

# RethinkDB

## Overview
RethinkDB is a distributed JSON document database queried with ReQL, a composable query language that also powers changefeeds pushing row changes to applications. Sharding and replication scale clusters, but adoption must weigh the smaller, unevenly maintained upstream project honestly.

## When to use
- Realtime applications needing JSON documents, secondary indexes, and changefeed push updates to subscribed clients.
- Existing RethinkDB estates whose ReQL queries and changefeeds already drive live dashboards or collaborative features.

## When to avoid
- You are starting a long-lived system that needs a large vendor ecosystem, frequent releases, or guaranteed upstream maintenance.

## Installation and setup
```bash
docker run -d --name rethinkdb -p 8080:8080 -p 28015:28015 rethinkdb:latest
```

## Configuration and usage
```javascript
const r = require('rethinkdb');
const result = await r.db('app').table('orders').filter({status: 'open'}).run(conn);
```

## Limitations and trade-offs
- Changefeeds and ReQL integrated joins fit realtime apps, at the cost of a small ecosystem and uncertain maintenance cadence.
- Changefeed subscriptions create long-lived connections that must handle reconnects; driver and release activity should be checked before new adoption.

## Security and trust
- RethinkDB administration interfaces must not be exposed unauthenticated; enable authentication, TLS proxies, and least-privilege users.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Software state is recorded as maintenance in this record; verify upstream release activity before new adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Upstream maintenance has been uneven, with community maintenance arrangements discussed in 2025; release cadence and licence terms were not verified in this record.
