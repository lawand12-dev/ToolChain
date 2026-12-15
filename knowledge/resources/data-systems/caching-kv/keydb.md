---
schema_version: "2.0.0"
id: tech:keydb
record_revision: 2
kind: database_engine
name: "KeyDB"
summary: "Multithreaded Redis-compatible in-memory database using active-active replication and flash tiers for high-throughput key-value workloads."
primary_category: data-systems
subcategory: caching-kv
tags: ["caching", "distributed-systems", "self-hosted", "nosql"]
maintainer:
  name: "KeyDB"
  type: company
  url: "https://www.keydb.dev"
external_ids:
  github_repo: Snapchat/KeyDB
links:
  official_site: "https://www.keydb.dev"
  documentation: "https://docs.keydb.dev/"
  repository: "https://github.com/Snapchat/KeyDB"
license:
  spdx: "BSD-3-Clause"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "KeyDB is distributed as open source with a separate enterprise offering; exact license terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["C++", "RESP"]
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
  latest_stable: "6.3.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-03-11"
    - major: '5'
      status: unknown
      released_at: "2019-07-25"
    - major: '6'
      status: current
      released_at: "2020-07-13"
fit:
  use_when:
    - {statement: "A Redis workload is CPU-bound by single-threaded execution and needs multithreaded scale-up.", evidence_ids: ["ev-002"]}
    - {statement: "A multi-region cache needs active-active replication between sites.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your clients depend on Redis modules or behaviors that KeyDB does not reproduce exactly.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Active-active replication changes consistency semantics; conflict resolution and expiry behavior differ from single-primary Redis.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both speak RESP for caching; KeyDB adds multithreading and active-active replication modes.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dragonfly, relation: alternative_to, status: conditional, conditions: "Both are multithreaded Redis-compatible stores; compare replication, persistence, and licensing before choosing.", evidence_ids: ["ev-002"]}
  - target_id: "tech:valkey"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "KeyDB and Valkey are both open-source Redis-compatible key/value data stores used for caching; KeyDB emphasises multithreading and active-active replication."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "KeyDB instances are trusted Redis-compatible servers; enable AUTH and ACLs and TLS and never expose unauthenticated instances publicly."
lock_in:
  level: low
  notes: "RESP compatibility eases migration, but flash tiers and active-active modes are KeyDB-specific features."
evidence:
  - {id: ev-001, claim: "KeyDB GitHub repository is a primary source for the multithreaded Redis-compatible database.", source_url: "https://github.com/Snapchat/KeyDB", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official KeyDB documentation describes multithreading, active-active replication, flash storage, and RESP compatibility.", source_url: "https://docs.keydb.dev/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Snapchat/KeyDB release v6.3.4 confirms latest stable version 6.3.4.", source_url: "https://github.com/Snapchat/KeyDB/releases/tag/v6.3.4", source_tier: "tier1_official_primary", version_scope: "6.3.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Snapchat/KeyDB releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/Snapchat/KeyDB/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Valkey site describes Valkey as an open source high-performance key/value datastore supporting caching workloads."
    source_url: "https://valkey.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact KeyDB license terms for community and enterprise editions were not verified in this record."
spec:
  data_model: "key_value_resp_cache"
  query_languages: ["RESP"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed"]
---

# KeyDB

## Overview
KeyDB is a multithreaded, Redis-compatible in-memory database that scales command execution across cores. It adds active-active replication across regions and can tier cold data onto flash storage behind a memory cache.

## When to use
- A Redis workload is CPU-bound by single-threaded execution and needs multithreaded scale-up.
- A multi-region cache needs active-active replication between sites.

## When to avoid
- Your clients depend on Redis modules or behaviors that KeyDB does not reproduce exactly.

## Installation and setup
```bash
docker run -d --name keydb -p 6379:6379 eqalpha/keydb:latest --server-threads 4
```

## Configuration and usage
```bash
redis-cli SET session:1 '{"user":"ada"}' EX 60
redis-cli GET session:1
```

## Limitations and trade-offs
- Active-active replication changes consistency semantics; conflict resolution and expiry behavior differ from single-primary Redis.
- Flash-backed tiers trade RAM cost for device latency; size hot data in memory and cold data on flash deliberately.

## Security and trust
- KeyDB instances are trusted Redis-compatible servers; enable AUTH and ACLs and TLS and never expose unauthenticated instances publicly.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact KeyDB license terms for community and enterprise editions were not verified in this record.
