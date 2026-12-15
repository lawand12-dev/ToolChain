---
schema_version: "2.0.0"
id: tech:garnet
record_revision: 2
kind: database_engine
name: "Garnet"
summary: "Microsoft open-source Redis-compatible cache and key-value store built on a cache-store model for low-latency workloads."
primary_category: data-systems
subcategory: caching-kv
tags: ["caching", "open-source", "self-hosted", "distributed-systems"]
maintainer:
  name: "Microsoft"
  type: company
  url: "https://www.microsoft.com"
external_ids:
  github_repo: microsoft/garnet
links:
  official_site: "https://microsoft.github.io/garnet/"
  documentation: "https://microsoft.github.io/garnet/docs"
  repository: "https://github.com/microsoft/garnet"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Garnet is MIT-licensed open source; managed Azure offerings are billed separately by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "windows", "cloud"]
languages: ["C#", "RESP"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.2.15"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2024-03-18"
    - major: '2'
      status: current
      released_at: "2026-07-24"
fit:
  use_when:
    - {statement: "Services need a Redis-compatible cluster with C# extension procedures.", evidence_ids: ["ev-002"]}
    - {statement: "High-throughput caching needs thread-per-core performance on Linux.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload requires the full Redis module ecosystem beyond RESP compatibility checked with your clients.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "RESP and API compatibility is broad but not identical to Redis or Valkey; validate commands, persistence, and clustering with your clients.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both speak RESP and cache key-value data; Garnet is Microsoft's .NET cache-store implementation.", evidence_ids: ["ev-002"]}
  - {target_id: tech:valkey, relation: alternative_to, status: conditional, conditions: "Both are Redis-compatible stores; Garnet uses a thread-per-core cache-store model rather than a Redis fork.", evidence_ids: ["ev-002"]}
  - target_id: "tech:dotnet-runtime"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Garnet site states the Garnet server is written in modern .NET C#."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Garnet follows Redis-style trust boundaries; require authentication, ACLs, and TLS before exposing ports beyond trusted networks."
lock_in:
  level: low
  notes: "RESP compatibility and open data files keep migration from Redis straightforward for common commands."
evidence:
  - {id: ev-001, claim: "Garnet GitHub repository publishes Microsoft's cache-store under the MIT License.", source_url: "https://github.com/microsoft/garnet", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Garnet documentation describes RESP compatibility, clustering, persistence, and C# procedures.", source_url: "https://microsoft.github.io/garnet/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official microsoft/garnet release v2.2.15 confirms version 2.2.15 exists as a published GitHub release.", source_url: "https://github.com/microsoft/garnet/releases/tag/v2.2.15", source_tier: "tier1_official_primary", version_scope: "2.2.15", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official microsoft/garnet releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/microsoft/garnet/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Garnet site states the Garnet server is written in modern .NET C# and runs on Windows and Linux."
    source_url: "https://microsoft.github.io/garnet/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Managed Garnet service offerings and pricing were not verified in this record."
spec:
  data_model: "key_value_resp_cache"
  query_languages: ["RESP"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed"]
---

# Garnet

## Overview
Garnet is Microsoft's open-source, Redis-compatible cache and key-value store built on its cache-store programming model. It uses a thread-per-core design, supports clustering and persistence, and lets developers add C# procedures that run near the data.

## When to use
- Services need a Redis-compatible cluster with C# extension procedures.
- High-throughput caching needs thread-per-core performance on Linux.

## When to avoid
- Your workload requires the full Redis module ecosystem beyond RESP compatibility checked with your clients.

## Installation and setup
```bash
docker run -d --name garnet -p 6379:6379 ghcr.io/microsoft/garnet:latest --port 6379
```

## Configuration and usage
```bash
redis-cli SET session:1 '{"user":"ada"}' EX 60
redis-cli GET session:1
```

## Limitations and trade-offs
- RESP and API compatibility is broad but not identical to Redis or Valkey; validate commands, persistence, and clustering with your clients.
- Custom procedures run in-process C#; review them like application code with data access.

## Security and trust
- Garnet follows Redis-style trust boundaries; require authentication, ACLs, and TLS before exposing ports beyond trusted networks.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Managed Garnet service offerings and pricing were not verified in this record.
