---
schema_version: "2.0.0"
id: "tech:redis"
record_revision: 2
kind: "database_engine"
name: "Redis"
aliases:
  - "Redis Open Source"
  - "Redis 8"
summary: "In-memory data structure store for caching, rate limiting, pub/sub, streams, JSON, and vector sets; Redis 8+ is tri-licensed under AGPLv3, RSALv2, or SSPLv1."
primary_category: "data-systems"
subcategory: "caching-kv"
tags:
  - "open-source"
  - "self-hosted"
  - "caching"
  - "vector-search"
maintainer:
  name: "Redis Ltd."
  type: "company"
  url: "https://redis.io"
external_ids:
  github_repo: "redis/redis"
  wikidata_qid: "Q1061356"
links:
  official_site: "https://redis.io"
  documentation: "https://redis.io/docs/latest/"
  repository: "https://github.com/redis/redis"
  changelog: "https://github.com/redis/redis/releases"
  pricing: "https://redis.io/pricing/"
  security_advisories: "https://github.com/redis/redis/security/advisories"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "freemium"
  summary: "Redis 8+ is self-hostable under AGPLv3, RSALv2, or SSPLv1; Redis Cloud offers managed tiers."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-003"
    - "ev-005"
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "Redis Cloud Free shared deployment up to 30 MB single database."
    - name: "Essentials"
      price_usd_month: 5
      summary: "From $5 per month total for shared deployments 250 MB to 100 GB."
    - name: "Pro"
      price_usd_month: 200
      summary: "Minimum $200 per month for dedicated cloud deployments with unlimited RAM."
platforms:
  - "linux"
  - "macos"
  - "cloud"
languages:
  - "C"
software_status:
  state: "active"
  replaced_by: null
  note: "Redis 8 (May 2025+) added OSI-approved AGPLv3 alongside RSALv2 and SSPLv1; releases <=7.2 were BSD-3-Clause."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.8.1"
  recommended_version: "8.x (check AGPLv3 vs Valkey BSD-3-Clause)"
  minimum_supported: "7.2"
  lts: null
  tracked_majors:
    - major: "8"
      status: "current"
      released_at: "2025-05-01"
      eol_at: null
      docs_url: "https://redis.io/docs/latest/"
      snapshot_path: null
      migration_url: null
    - major: "7"
      status: "maintenance"
      released_at: "2022-04-27"
      eol_at: null
      docs_url: "https://redis.io/docs/latest/"
      snapshot_path: knowledge/versions/tech-redis/7.md
      migration_url: null
fit:
  use_when:
    - statement: "You need sub-millisecond caching, distributed rate limiting, queues, streams, or Redis 8 native data structures and your licensing policy permits AGPLv3."
      evidence_ids:
        - "ev-001"
        - "ev-002"
  avoid_when:
    - statement: "Your organization requires a permissive BSD-3-Clause license without copyleft or source-available terms (evaluate Valkey)."
      evidence_ids:
        - "ev-001"
    - statement: "You need an authoritative ACID relational database for complex joins and multi-table transactions (use PostgreSQL)."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Redis 8 restored an OSI-approved license option (AGPLv3) and integrated vector/JSON/time-series modules, while Valkey remains BSD-3-Clause under Linux Foundation governance."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:valkey"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Valkey is the Linux Foundation BSD-3-Clause wire-compatible fork of Redis 7.2."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Commonly paired as a hot read cache, session store, or rate limiter in front of PostgreSQL."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Redis publishes an official Docker image for local deployment of the server."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "network_port_6379"
    - "tls_and_acl_config"
  trust_notes: "Never expose Redis directly to the public internet without TLS, ACL users, and private network isolation."
evidence:
  - id: "ev-001"
    claim: "Official Redis licensing page confirms <=7.2 is BSD-3-Clause, 7.4 is RSALv2/SSPLv1, and 8.0+ is tri-licensed under RSALv2, SSPLv1, or OSI-approved AGPLv3."
    source_url: "https://redis.io/legal/licenses/"
    source_tier: "tier1_official_primary"
    version_scope: "7.2 / 7.4 / 8.x"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Redis release records confirm stable 8.8.1 release and in-memory data-structure store architecture."
    source_url: "https://github.com/redis/redis/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.8.1"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Redis pricing page documents self-managed options and Redis Cloud plans, tiers, and usage-based pricing."
    source_url: "https://redis.io/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Redis developer documentation covers data structures, commands, clients, and application development patterns."
    source_url: "https://redis.io/docs/latest/develop/"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Redis pricing page lists Cloud Free, Essentials from $5 per month total, and Pro at minimum $200 per month."
    source_url: "https://redis.io/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
unknowns:
  - "Enterprise Redis Cloud pricing tiers and regional SLA commitments were not individually audited in this revision."
spec:
  data_model: "in_memory_key_value_and_data_structures"
  query_languages:
    - "RESP"
    - "Redis Commands"
  acid_support: false
  deployment_modes:
    - "self_hosted"
    - "managed"
    - "distributed"
  indexing_engines:
    - "RediSearch"
    - "Vector Sets"
  replication_modes:
    - "primary_replica"
    - "sentinel"
    - "cluster"
  wire_protocol: "RESP3"
  extension_ecosystem: "Redis Modules"
  backup_pitr: false
---

# Redis

## Overview
Redis is an in-memory key-value and data-structure server widely used for caching, session storage, rate limiting, pub/sub messaging, and streams. Starting with Redis 8, Redis bundles JSON, search, time-series, and vector data types and offers an AGPLv3 license option alongside RSALv2 and SSPLv1.

## When to use
- Low-latency application caching, distributed locks, rate limiters, and ephemeral session stores.
- Teams whose legal compliance approves AGPLv3 (or commercial Redis Cloud) and who want integrated Redis 8 modules.

## When to avoid
- Organizations that strictly mandate permissive BSD/MIT/Apache licensing for infrastructure dependencies; use `tech:valkey` instead.
- Primary system-of-record transactional storage requiring relational integrity; use `tech:postgresql`.

## Installation and setup
```bash
docker run --rm -p 127.0.0.1:6379:6379 redis:8
```

## Configuration and usage
Bind to localhost or a private VPC interface, enable TLS, and configure named ACL users rather than relying on the default unauthenticated user.

## Limitations and trade-offs
- **License history:** Redis changed from BSD-3-Clause (<=7.2) to RSALv2/SSPLv1 (7.4) and added AGPLv3 in Redis 8.0+. Always document which license tier your team selects.
- **Memory-bound capacity:** Dataset size is constrained by RAM unless tiered storage is configured.

## Security and trust
- Never expose port 6379 on a public interface.
- Enable `requirepass` / ACL rules and disable dangerous administrative commands (`FLUSHALL`, `CONFIG`, `EVAL`) for untrusted application roles.

## Version notes
- Latest verified stable release is `8.8.1` (observed 2026-12-01).
- Redis 8.0+ is tri-licensed (`RSALv2`, `SSPLv1`, or `AGPLv3`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Version-by-version licensing (BSD-3 <=7.2, AGPLv3 in 8+) | redis.io/legal/licenses | 2026-12-01 |
| `ev-002` | Stable 8.8.1 release | redis/redis Releases | 2026-12-01 |
| `ev-003` | Cloud plans and pricing tiers | Redis pricing page | 2026-12-11 |
| `ev-004` | Developer docs for data structures | Redis developer docs | 2026-12-11 |

**Unknowns:** Enterprise Redis Cloud contract pricing and regional SLA details were not individually audited in this revision.
