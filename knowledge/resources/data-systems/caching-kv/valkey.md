---
schema_version: "2.0.0"
id: "tech:valkey"
record_revision: 1
kind: "database_engine"
name: "Valkey"
aliases:
  - "valkey-server"
  - "Valkey KV"
summary: "Linux Foundation BSD-3-Clause in-memory key-value data store forked from Redis 7.2.4, providing sub-millisecond caching, pub/sub, streams, and cluster sharding."
primary_category: "data-systems"
subcategory: "caching-kv"
tags:
  - "open-source"
  - "caching"
  - "self-hosted"
  - "extensible"
maintainer:
  name: "Linux Foundation (Valkey Technical Steering Committee)"
  type: "foundation"
  url: "https://valkey.io"
external_ids:
  github_repo: "valkey-io/valkey"
  context7_id: "/valkey-io/valkey"
links:
  official_site: "https://valkey.io"
  documentation: "https://valkey.io/documentation/"
  repository: "https://github.com/valkey-io/valkey"
  changelog: "https://github.com/valkey-io/valkey/releases"
  security_advisories: "https://github.com/valkey-io/valkey/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Permissive BSD-3-Clause license under Linux Foundation governance; free to self-host and widely available as managed cloud services."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "cloud"
languages:
  - "C"
  - "Lua"
software_status:
  state: "active"
  replaced_by: null
  note: "Maintains RESP2/RESP3 wire compatibility with Redis 7.2 clients while advancing multithreaded I/O, hash table efficiency, and clustering."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.2.0"
  lts: null
  tracked_majors:
    - major: "9"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need sub-millisecond in-memory caching, rate limiting, session storage, distributed locks, or pub/sub under a permissive OSI open-source license."
      evidence_ids:
        - "ev-001"
        - "ev-002"
    - statement: "You want drop-in RESP wire-protocol compatibility for existing Redis 7.x client libraries without source-available licensing restrictions."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need a durable relational primary database with multi-table joins, strict ACID guarantees, and disk-larger-than-RAM storage."
      evidence_ids:
        - "ev-002"
    - statement: "You depend on proprietary Redis Enterprise modules that have no open-source Valkey module equivalent."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Dataset size is fundamentally bounded by available RAM, and asynchronous replication can lose recent writes during ungraceful primary failover."
      evidence_ids:
        - "ev-002"
    - statement: "Enabling AOF fsync on every write improves durability at the cost of write latency compared to pure memory caching."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: ">=8.0"
    target_version_range: ">=13"
    conditions: "Commonly paired as a read-through cache, session store, and rate-limiter in front of PostgreSQL."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=8.0"
    target_version_range: null
    conditions: "Official valkey/valkey OCI images are published for local development and containerized deployments."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:redis"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Valkey is the Linux Foundation fork and drop-in alternative to Redis."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "network_socket"
    - "optional_persistent_storage"
  trust_notes: "Never expose port 6379 to the public internet; enable ACL users with strong passwords, TLS encryption, and protected-mode yes."
evidence:
  - id: "ev-001"
    claim: "Valkey is stewarded by the Linux Foundation under BSD-3-Clause with verified stable release 9.2.0."
    source_url: "https://github.com/valkey-io/valkey"
    source_tier: "tier1_official_primary"
    version_scope: "9.2.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Valkey documentation covers RESP2/RESP3 compatibility, data structures, persistence (RDB/AOF), Sentinel, and Cluster mode."
    source_url: "https://valkey.io/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Valkey lists versioned releases and changes."
    source_url: "https://github.com/valkey-io/valkey/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Valkey describes the product, its features, and intended use."
    source_url: "https://valkey.io"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
unknowns:
  - "Client-specific feature divergence for post-7.2 Redis commands vs Valkey 9.x enhancements (such as hash field expiration and cluster slot migration) should be verified per SDK."
spec:
  data_model: "in_memory_key_value_data_structures"
  query_languages:
    - "RESP2"
    - "RESP3"
    - "Lua"
    - "Valkey Functions"
  acid_support: false
  deployment_modes:
    - "self_hosted"
    - "managed"
    - "distributed"
  indexing_engines:
    - "Hash tables"
    - "Skip lists (Sorted Sets)"
    - "Radix trees (Streams)"
    - "Optional Valkey Search module"
  replication_modes:
    - "asynchronous_primary_replica"
    - "sentinel_failover"
    - "cluster_hash_slot_sharding"
  wire_protocol: "RESP2/RESP3"
  extension_ecosystem: "loadable C/Rust modules (Valkey JSON, Valkey Bloom, Valkey Search)"
  backup_pitr: false
---

# Valkey

## Overview
Valkey is a Linux Foundation open-source (BSD-3-Clause) in-memory key-value store forked from Redis 7.2.4 and maintained by a broad coalition of cloud and infrastructure contributors. It provides strings, hashes, lists, sets, sorted sets, streams, bitmaps, and pub/sub over the RESP2/RESP3 wire protocol, with optional RDB snapshots, Append-Only File (AOF) persistence, Sentinel HA, and horizontal Cluster sharding.

## When to use
- Application response caching, API rate limiting, ephemeral session tokens, leaderboards, and lightweight message streams in front of PostgreSQL.
- Organizations replacing Redis to keep a permissive OSI-approved BSD-3-Clause license across self-hosted and cloud deployments.
- Workloads benefiting from Valkey 8/9 memory reductions, improved hash table layout, and multi-threaded I/O scaling.

## When to avoid
- System-of-record relational data requiring durable multi-table transactions, complex SQL joins, or datasets much larger than memory.
- Strict zero-data-loss message brokering where durable consensus logs (Kafka, NATS JetStream, or PostgreSQL-backed queues) are required.

## Installation and setup
```bash
# Run Valkey 9 with persistence and ACL password via Docker
docker run -d --name valkey \
  -p 127.0.0.1:6379:6379 \
  valkey/valkey:9.2-alpine \
  valkey-server --appendonly yes --requirepass "change-me-strong"

# Verify connectivity using valkey-cli
docker exec -it valkey valkey-cli -a "change-me-strong" PING
```

## Configuration and usage
Production `valkey.conf` baseline for a bounded cache with memory eviction and ACLs:

```conf
bind 127.0.0.1 ::1
protected-mode yes
port 6379
maxmemory 2gb
maxmemory-policy allkeys-lru
io-threads 4
save 900 1
appendonly yes
appendfsync everysec
aclfile /etc/valkey/users.acl
```

Connect from Node.js/TypeScript using the official Valkey GLIDE client or RESP-compatible drivers:

```typescript
import { GlideClient } from "@valkey/valkey-glide";

const client = await GlideClient.createClient({
  addresses: [{ host: "127.0.0.1", port: 6379 }],
  credentials: { password: process.env.VALKEY_PASSWORD },
});

await client.set("rate:user:42", "1", { expiry: { type: "EX", count: 60 } });
const hits = await client.incr("rate:user:42");
await client.close();
```

## Limitations and trade-offs
- **Memory ceiling:** All live keys reside in RAM; forgetting `maxmemory` or TTLs can trigger OOM kills on the host.
- **Replication durability window:** Primary-replica replication is asynchronous by default, meaning acknowledged writes can be lost if a primary crashes before shipping bytes to replicas.
- **Single-threaded command execution core:** While network I/O is multithreaded, expensive `O(N)` commands (`KEYS *`, huge `SMEMBERS`, or long Lua scripts) still stall concurrent clients; use `SCAN` and keep commands bounded.

## Security and trust
- Bind to private interfaces or localhost only; Valkey is not designed for direct exposure on the public internet.
- Replace the default user with least-privilege ACL rules (`+@read +@write -@dangerous ~app:*`) and enable TLS (`tls-port`) for cluster and client links.
- Disable or rename dangerous administrative commands (`FLUSHALL`, `CONFIG`, `DEBUG`) for application accounts.
- Track advisories at `https://github.com/valkey-io/valkey/security/advisories`.

## Version notes
- **v9.2.0 (verified 2026-12-01):** Continues the Valkey 9.x series building on Valkey 8's multithreaded I/O and compact hash table optimizations while remaining wire-compatible with standard RESP2/RESP3 clients.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BSD-3-Clause license and `9.2.0` release | Valkey GitHub | 2026-12-01 |
| `ev-002` | RESP compatibility, persistence, Cluster/Sentinel docs | Valkey official docs | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact command parity for newer proprietary Redis 8+ features versus Valkey 9.x additions should be checked per client SDK before migration.
