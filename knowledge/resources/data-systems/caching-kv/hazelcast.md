---
schema_version: "2.0.0"
id: tech:hazelcast
record_revision: 1
kind: database_engine
name: "Hazelcast"
summary: "Distributed in-memory data platform providing clustered maps, queues, and streaming computations with SQL and persistence options."
primary_category: data-systems
subcategory: caching-kv
tags: ["distributed-systems", "caching", "open-source", "self-hosted", "sql"]
maintainer:
  name: "Hazelcast"
  type: company
  url: "https://www.hazelcast.com"
external_ids:
  github_repo: hazelcast/hazelcast
links:
  official_site: "https://www.hazelcast.com"
  documentation: "https://docs.hazelcast.com/"
  repository: "https://github.com/hazelcast/hazelcast"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Hazelcast core is Apache-2.0 open source; enterprise features require a commercial license (exact boundaries unverified)."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "5.7.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2021-12-01"
    - major: '2'
      status: unknown
      released_at: "2021-12-01"
    - major: '3'
      status: unknown
      released_at: "2018-07-27"
    - major: '4'
      status: unknown
      released_at: "2020-02-05"
    - major: '5'
      status: current
      released_at: "2021-09-22"
fit:
  use_when:
    - {statement: "JVM services need clustered in-memory maps shared across members without an external cache tier.", evidence_ids: ["ev-002"]}
    - {statement: "Data pipelines need distributed collections, queues, and SQL in one clustered platform.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "A single-node cache suffices, or your team cannot operate cluster membership and partitioning.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "In-memory cluster sizing, partition balance, and backup choice drive latency; undersized members cause GC and eviction churn.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both cache data in memory; Hazelcast provides a clustered JVM data platform with maps, queues, and SQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:memcached, relation: alternative_to, status: conditional, conditions: "Both are in-memory stores; Hazelcast adds distributed data structures, SQL, and persistence beyond a simple cache.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Cluster members trust each other by default in a discovery domain; enable authentication and TLS and restrict joins to authorized members."
lock_in:
  level: medium
  notes: "Data-structure APIs and partitioning are Hazelcast-specific; SQL and map abstractions ease partial migration."
evidence:
  - {id: ev-001, claim: "Hazelcast GitHub repository publishes the Hazelcast core platform under the Apache License 2.0.", source_url: "https://github.com/hazelcast/hazelcast", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Hazelcast documentation covers clustered maps, SQL, persistence, CP subsystem, and members.", source_url: "https://docs.hazelcast.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms hazelcast/hazelcast latest stable version 5.7.0 (accessed 2026-12-12).","source_url":"https://github.com/hazelcast/hazelcast/releases/tag/v5.7.0","source_tier":"tier2_registry_advisory","version_scope":"5.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hazelcast: versions.tracked_majors (source: https://github.com/hazelcast/hazelcast/releases).'
    source_url: https://github.com/hazelcast/hazelcast/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Hazelcast enterprise feature boundaries and pricing were not verified in this record."
spec:
  data_model: "in_memory_distributed_data"
  query_languages: ["Java API", "SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Hazelcast

## Overview
Hazelcast is a distributed in-memory computing platform that clusters JVM members into shared maps, queues, topics, and streams. Data is partitioned across members with optional persistence, SQL querying, and a CP subsystem for strong consistency.

## When to use
- JVM services need clustered in-memory maps shared across members without an external cache tier.
- Data pipelines need distributed collections, queues, and SQL in one clustered platform.

## When to avoid
- A single-node cache suffices, or your team cannot operate cluster membership and partitioning.

## Installation and setup
```bash
docker run -d --name hazelcast -p 5701:5701 hazelcast/hazelcast:latest
```

## Configuration and usage
```java
import com.hazelcast.core.Hazelcast;

var map = Hazelcast.newHazelcastInstance().getMap("notes");
map.put("1", "hello");
```

## Limitations and trade-offs
- In-memory cluster sizing, partition balance, and backup choice drive latency; undersized members cause GC and eviction churn.
- Near-cache and client topologies change consistency behavior; document backup versus persistence choices per map.

## Security and trust
- Cluster members trust each other by default in a discovery domain; enable authentication and TLS and restrict joins to authorized members.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Hazelcast enterprise feature boundaries and pricing were not verified in this record.
