---
schema_version: 2.0.0
id: tech:memcached
record_revision: 1
kind: database_engine
name: Memcached
aliases:
- memcached-server
summary: Mature BSD-licensed distributed memory object cache with a simple key-value protocol, slab allocation, and sub-millisecond reads for ephemeral hot data.
primary_category: data-systems
subcategory: caching-kv
tags:
- open-source
- caching
- self-hosted
- embedded
maintainer:
  name: Memcached Contributors
  type: community
  url: https://memcached.org
external_ids:
  github_repo: memcached/memcached
  purl: pkg:github/memcached/memcached@1.6.46
links:
  official_site: https://memcached.org
  documentation: https://github.com/memcached/memcached/wiki/Protocol
  repository: https://github.com/memcached/memcached
  changelog: https://github.com/memcached/memcached/tags
  security_advisories: https://github.com/memcached/memcached/security/advisories
license:
  spdx: BSD-3-Clause
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: BSD-3-Clause open-source cache server.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
languages:
- C
software_status:
  state: active
  replaced_by: null
  note: Tag 1.6.46 verified via GitHub tags (memcached publishes tags, not GitHub Releases) on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.6.46
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need the simplest possible sub-millisecond cache for sessions, rendered fragments, or query results with no persistence or data-structure requirements.
    evidence_ids:
    - ev-002
  - statement: You operate large fleets where Memcached's slab allocator, multi-threaded reads, and tiny operational surface are proven at very large scale.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need persistence, TTL-rich structures (lists, sets, sorted sets), pub/sub, or replication semantics; Redis/Valkey/Dragonfly cover those.
    evidence_ids:
    - ev-002
  - statement: You cannot recompute data on eviction (cache-aside misses are expensive or incorrect); use a persistent store instead.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: The leanest cache protocol and memory behavior at the cost of zero persistence, no data structures, and no built-in replication or auth.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:redis
  relation: alternative_to
  source_version_range: '>=1.6'
  target_version_range: null
  conditions: Redis adds persistence, rich data structures, replication, and pub/sub; Memcached stays a single-purpose, protocol-simple cache.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:valkey
  relation: alternative_to
  source_version_range: '>=1.6'
  target_version_range: null
  conditions: Valkey is the forked-and-governed Redis successor; Memcached remains the simpler cache-only option.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=1.6'
  target_version_range: null
  conditions: The official memcached image is the standard way to run Memcached in container deployments.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - network_listen_11211
  trust_notes: 'Memcached has no authentication or TLS by itself: bind to private interfaces only, never expose UDP/TCP 11211 publicly (cache-poisoning and amplification abuse), and put it behind your network policy.'
evidence:
- id: ev-001
  claim: Memcached 1.6.46 is the latest tag on GitHub (memcached/memcached) under BSD-3-Clause; the project publishes tags rather than GitHub Releases.
  source_url: https://github.com/memcached/memcached/tags
  source_tier: tier1_official_primary
  version_scope: 1.6.46
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Memcached site describes it as a high-performance distributed memory object caching system started by Brad Fitzpatrick.
  source_url: https://memcached.org/
  source_tier: tier1_official_primary
  version_scope: 1.6.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Memcached protocol wiki documents the text and binary protocols, slab classes, and commands.
  source_url: https://github.com/memcached/memcached/wiki/Protocol
  source_tier: tier1_official_primary
  version_scope: 1.6.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Memcached wiki documents running memcached with memory limits (-m), slab automation, and listen addresses.
  source_url: https://github.com/memcached/memcached/wiki/
  source_tier: tier1_official_primary
  version_scope: 1.6.x
  observed_at: '2026-12-11'
unknowns:
- Cloud-managed Memcached offerings (ElastiCache/ Memorystore) version-pin their own builds; the exact upstream patch in a managed tier should be checked with the provider.
spec:
  data_model: in_memory_key_value_cache
  query_languages:
  - Memcached text protocol
  - Memcached binary protocol
  acid_support: false
  deployment_modes:
  - self_hosted
  - managed
  indexing_engines:
  - hash_table_with_slab_allocation
  replication_modes:
  - client_side_sharding
  - consistent_hashing_ring
  wire_protocol: memcache_ascii_binary_tcp_11211
  extension_ecosystem: MetaGet/REST extensions and SASL builds
  backup_pitr: false
---

# Memcached

## Overview
Memcached is the original distributed memory cache: a multithreaded C daemon storing opaque key-value items in RAM under slab classes, addressed by consistent hashing in client libraries over a dead-simple text/binary protocol. There is no persistence, replication, or query language — eviction is normal, misses are expected, and the application recomputes. That narrow contract is exactly why it remains in production everywhere from legacy PHP stacks to modern polyglot services as the cheapest hot-data layer.

## When to use
- You need the simplest possible sub-millisecond cache for sessions, rendered fragments, or query results with no persistence or data-structure requirements.
- You operate large fleets where Memcached's slab allocator, multi-threaded reads, and tiny operational surface are proven at very large scale.
- Cold data can be recomputed on miss; eviction under memory pressure is acceptable and even desired.

## When to avoid
- You need persistence, TTL-rich structures (lists, sets, sorted sets), pub/sub, or replication semantics; Redis/Valkey/Dragonfly cover those.
- You cannot recompute data on eviction (cache-aside misses are expensive or incorrect); use a persistent store instead.

## Installation and setup
Run the pinned official image (tags track upstream releases):

```bash
docker run -d --name memcached -p 127.0.0.1:11211:11211 memcached:1.6.46-alpine memcached -m 1024 -I 10m
```

## Configuration and usage
Set, get, and inspect with any client; the text protocol is enough for smoke tests:

```bash
printf 'set greeting 0 60 5\r\nhello\r\n' | nc 127.0.0.1 11211
printf 'get greeting\r\n' | nc 127.0.0.1 11211
printf 'stats slabs\r\nquit\r\n' | nc 127.0.0.1 11211 | head -n 20
```

## Limitations and trade-offs
- No persistence, replication, or failover: a restart or eviction is a cold cache, so warm-up and stampede protection are on you.
- Single data type (bytes) and no server-side complex operations; richer patterns need client-side composition or Redis.
- No native auth/TLS in the default build: network isolation is the security boundary.

## Security and trust
- Bind Memcached to loopback or a private network only; public UDP 11211 has a long abuse history (reflection/amplification) and unauthenticated cache poisoning.
- Treat cached values as untrusted on read (they may be attacker-influenced in multi-tenant caches) and namespace keys per tenant.

## Version notes
`1.6.46` is the latest upstream tag verified on 2026-12-11; Memcached publishes source tags instead of GitHub Releases.
Pin the Docker image minor/patch and size slabs (`-m`, `-I`) for your item size distribution; slab class imbalance is the classic Memcached tuning failure.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Memcached 1.6.46 is the latest tag on GitHub (memcached/memcached) under BSD-3-Clause; the project publishes tags rather than GitHub Releases. | github.com | 2026-12-11 |
| `ev-002` | Official Memcached site describes it as a high-performance distributed memory object caching system started by Brad Fitzpatrick. | memcached.org | 2026-12-11 |
| `ev-003` | Official Memcached protocol wiki documents the text and binary protocols, slab classes, and commands. | github.com | 2026-12-11 |
| `ev-004` | Official Memcached wiki documents running memcached with memory limits (-m), slab automation, and listen addresses. | github.com | 2026-12-11 |

**Unknowns:** Cloud-managed Memcached offerings (ElastiCache/ Memorystore) version-pin their own builds; the exact upstream patch in a managed tier should be checked with the provider.
