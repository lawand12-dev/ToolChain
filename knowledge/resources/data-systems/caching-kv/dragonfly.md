---
schema_version: "2.0.0"
id: "tech:dragonfly"
record_revision: 3
kind: "database_engine"
name: "Dragonfly"
aliases: ["DragonflyDB", "dragonflydb/dragonfly"]
summary: "Dragonfly is a high-performance in-memory key-value and document store compatible with Redis and Memcached wire protocols, built for multi-core throughput."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["source-available", "caching", "self-hosted"]
maintainer:
  name: "DragonflyDB Ltd."
  type: "company"
  url: "https://www.dragonflydb.io"
external_ids:
  github_repo: "dragonflydb/dragonfly"
  purl: "pkg:github/dragonflydb/dragonfly"
  context7_id: "/dragonflydb/dragonfly"
links:
  official_site: "https://www.dragonflydb.io"
  documentation: "https://www.dragonflydb.io/docs"
  repository: "https://github.com/dragonflydb/dragonfly"
  changelog: "https://github.com/dragonflydb/dragonfly/releases"
  security_advisories: "https://github.com/dragonflydb/dragonfly/security/advisories"
license:
  spdx: "LicenseRef-Dragonfly-Source-Available"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "freemium"
  summary: "Source-available under the custom Dragonfly Source-Available License (DSAL) with a 100 vCPU production usage limit; larger deployments require a commercial license. Dragonfly Cloud is separately priced."
  status: "verified"
  evidence_ids: ["ev-002", "ev-004"]
  tiers:
    - name: Dragonfly Cloud Flex
      price_usd_month: 36
      summary: Fully managed Dragonfly Cloud starting at $36/month on AWS, GCP or Azure.
    - name: Dragonfly Cloud Business
      price_usd_month: 2000
      summary: Fully managed Dragonfly Cloud starting at $2,000/month with SSO/MFA and custom SLA.
    - name: Dragonfly Enterprise
      price_usd_month: null
      summary: Self-managed on your infrastructure; free up to 100 vCPUs, custom pricing beyond.
platforms: ["linux", "cloud"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; v2.2.0 verified on 2026-12-11. GitHub license API reports NOASSERTION because DSAL is a custom license."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.2.0"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You run Redis-compatible caching or queues at high throughput and need multi-core utilization beyond a single-threaded server."
      evidence_ids: ["ev-003"]
    - statement: "You want Redis/Memcached protocol compatibility with modern storage types including JSON and search indexes in one engine."
      evidence_ids: ["ev-003"]
  avoid_when:
    - statement: "You require a permissive OSI open-source license for the database engine itself; Dragonfly is source-available under DSAL, not open source."
      evidence_ids: ["ev-002"]
    - statement: "Your production footprint exceeds the DSAL 100 vCPU limit and you cannot take a commercial license."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Multi-core DFABD architecture delivers higher throughput per instance than single-threaded Redis, at the cost of a custom source-available license and vendor-specific operational behavior."
      evidence_ids: ["ev-003"]
relationships:
  - target_id: "tech:redis"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Drop-in Redis protocol replacement for caching workloads; Redis 8 is AGPL-licensed while Dragonfly is DSAL source-available."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:valkey"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both target Redis-compatible in-memory workloads; Valkey is BSD-3-Clause open source, Dragonfly is DSAL source-available."
    status: "verified"
    evidence_ids: ["ev-002", "ev-003"]
  - target_id: "tech:memcached"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dragonfly is fully compatible with Redis and Memcached APIs."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: 5.3
  permissions_required: ["network_bind", "outbound_network", "persistent_storage"]
  trust_notes: "Set requirepass/TLS and network-gating before exposure; the DSAL production limit is aggregate vCPUs across instances, so count fleet usage for license compliance."
evidence:
  - id: "ev-001"
    claim: "Dragonfly v2.2.0 is published by DragonflyDB on GitHub (2026-12-09)."
    source_url: "https://github.com/dragonflydb/dragonfly/releases/tag/v2.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.2.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The repository LICENSE.md is the custom Dragonfly Source-Available License (DSAL): source-available with a 100 vCPU production usage limit, not an SPDX-listed open-source license (GitHub NOASSERTION)."
    source_url: "https://github.com/dragonflydb/dragonfly/blob/main/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: "main LICENSE.md"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Dragonfly documentation describes a modern Redis and Memcached replacement in-memory store with multi-core architecture and compatible data types."
    source_url: "https://www.dragonflydb.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Dragonfly pricing page lists Cloud Flex starting at $36/month, Cloud Business starting at $2,000/month, and self-managed Enterprise free up to 100 vCPUs with custom pricing beyond."
    source_url: https://www.dragonflydb.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: "ev-005"
    claim: "Official Dragonfly documentation states Dragonfly is a modern in-memory datastore fully compatible with Redis and Memcached APIs."
    source_url: "https://www.dragonflydb.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact commercial license pricing for deployments above the 100 vCPU DSAL limit is vendor-quoted, not published."
spec:
  data_model: "in-memory key-value with hashes, lists, sets, sorted sets, JSON documents, and search indexes"
  query_languages:
    - "RESP commands (Redis-compatible)"
    - "Memcached protocol"
    - "Lua scripting"
  acid_support: false
  deployment_modes:
    - "self_hosted"
    - "managed"
  indexing_engines:
    - "secondary indexes"
    - "full-text and vector search indexes"
  replication_modes:
    - "replication with controlled failover"
    - "multi-region replication (managed)"
  wire_protocol: "RESP / Memcached ASCII-binary"
  extension_ecosystem: "Redis and Memcached client libraries; Dragonfly Cloud managed offering"
  backup_pitr: true
---

# Dragonfly

## Overview
Dragonfly is DragonflyDB's in-memory data store positioned as a modern replacement for Redis and Memcached. It speaks the Redis (RESP) and Memcached protocols, supports the familiar strings, hashes, lists, sets, sorted sets, streams, JSON, and search types, and uses a multi-threaded architecture designed to saturate multi-core machines where single-threaded servers plateau. Note the licensing distinction: Dragonfly is source-available under its custom DSAL license, not OSI open source.

## When to use
- High-throughput Redis-compatible caching, session storage, rate limiting, or queues that have outgrown single-core limits.
- Consolidating cache plus JSON/search workloads onto one Redis-compatible engine.

## When to avoid
- Regulated environments requiring an OSI-approved license for the engine (prefer Valkey BSD-3-Clause or Redis AGPL terms you can accept).
- Production fleets above the DSAL 100 vCPU aggregate limit without a commercial license.

## Installation and setup
```bash
docker pull docker.dragonflydb.io/dragonflydb/dragonfly:v2.2.0
docker run -d --name dragonfly \
  -p 6379:6379 \
  docker.dragonflydb.io/dragonflydb/dragonfly:v2.2.0
```

## Configuration and usage
Run with persistence and authentication flags:

```bash
docker run -d --name dragonfly \
  -v dragonfly-data:/data \
  -p 6379:6379 \
  docker.dragonflydb.io/dragonflydb/dragonfly:v2.2.0 \
  --dir=/data \
  --dbfilename=dump.rdb \
  --requirepass="change-me-in-secret-manager" \
  --maxmemory=8gb
```

Existing Redis clients connect unchanged over RESP on port 6379.

## Limitations and trade-offs
- DSAL restricts production use above 100 aggregate vCPUs and redistribution as a standalone database product; read the license before embedding or reselling.
- Client/protocol edge cases differ subtly from Redis despite compatibility goals; run your Redis command test suite against Dragonfly before migrating.
- Managed features (multi-region replication, cloud control plane) require Dragonfly Cloud.

## Security and trust
- Always set `--requirepass` and/or TLS and bind Dragonfly to private networks only; a Redis-protocol port exposed publicly will be found and abused.
- Track aggregate vCPU usage across all production instances for DSAL compliance, and protect snapshots (`dump.rdb`) as they contain full dataset contents.

## Version notes
- `v2.2.0` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-09).
- GitHub's license API reports `NOASSERTION`/`Other` for this repository; the raw `LICENSE.md` is the custom DSAL text recorded as `LicenseRef-Dragonfly-Source-Available`, not an SPDX open-source license.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.2.0` | GitHub release | 2026-12-11 |
| `ev-002` | Custom DSAL source-available license, 100 vCPU limit | GitHub LICENSE.md | 2026-12-11 |
| `ev-003` | Redis/Memcached-compatible multi-core in-memory store | dragonflydb.io/docs | 2026-12-11 |
| `ev-004` | Dragonfly Cloud Flex, Business and Enterprise pricing | Dragonfly pricing | 2026-12-11 |

**Unknowns:** Commercial license pricing above the DSAL usage limit is vendor-quoted and not published.
