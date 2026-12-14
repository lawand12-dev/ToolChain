---
schema_version: "2.0.0"
id: tech:caffeine
record_revision: 1
kind: library
name: "Caffeine (Java cache)"
aliases: []
summary: "High-performance Java in-memory caching library providing near-optimal eviction policies, loading caches, and async cache variants."
primary_category: data-systems
subcategory: caching-kv
tags: ["java", "caching", "performance", "open-source", "embedded"]
maintainer:
  name: "Ben Manes"
  type: individual
  url: "https://github.com/ben-manes"
external_ids:
  github_repo: ben-manes/caffeine
links:
  official_site: "https://ben-manes.github.io/caffeine/"
  documentation: "https://github.com/ben-manes/caffeine/wiki"
  repository: "https://github.com/ben-manes/caffeine"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Caffeine is Apache-2.0 open source; applications and hosts running it are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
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
  latest_stable: "3.3.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2015-03-24'
    - major: '2'
      status: unknown
      released_at: '2015-11-09'
    - major: '3'
      status: current
      released_at: '2021-02-21'
fit:
  use_when:
    - {statement: "JVM applications needing a fast in-process local cache with strong eviction and optional async loading.", evidence_ids: ["ev-002"]}
    - {statement: "Services layering a Caffeine local cache in front of databases or remote APIs to cut latency and load.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a distributed cache shared across nodes, persistence, or eviction guarantees beyond in-process memory bounds.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Caffeine eviction is near-optimal and fast, at the cost of per-process caches that do not share entries across a fleet.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hazelcast, relation: alternative_to, status: conditional, conditions: "Both cache Java data; Caffeine is an in-process local cache library while Hazelcast is a distributed in-memory grid.", evidence_ids: ["ev-002"]}
  - {target_id: tech:memcached, relation: alternative_to, status: conditional, conditions: "Both accelerate reads with caching; Caffeine lives inside the application process while Memcached is a shared network cache daemon.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Caffeine runs in-process; bound maximum size, avoid caching credentials beyond process lifetime, and treat loaders as trusted code."
lock_in:
  level: low
  notes: "Apache-2.0 library with a small API surface; cache builders are application code that ports cleanly."
evidence:
  - {id: ev-001, claim: "Caffeine GitHub repository publishes Caffeine under the Apache License 2.0.", source_url: https://github.com/ben-manes/caffeine, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Caffeine wiki documentation covers CacheBuilder options, loading caches, eviction, and statistics.", source_url: https://github.com/ben-manes/caffeine/wiki, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms ben-manes/caffeine latest stable version 3.3.1 (accessed 2026-12-12).","source_url":"https://github.com/ben-manes/caffeine/releases/tag/v3.3.1","source_tier":"tier2_registry_advisory","version_scope":"3.3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:caffeine: versions.tracked_majors (source: https://search.maven.org/solrsearch/select?q=g:com.github.ben-manes.caffeine+AND+a:caffeine&core=gav&rows=200&wt=json).'
    source_url: https://search.maven.org/solrsearch/select?q=g:com.github.ben-manes.caffeine+AND+a:caffeine&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://search.maven.org/solrsearch/select?q=g:com.github.ben-manes.caffeine+AND+a:caffeine&core=gav&rows=200&wt=json). maven versions: major 1 last published 2015-09-26; m…'
    source_url: https://search.maven.org/solrsearch/select?q=g:com.github.ben-manes.caffeine+AND+a:caffeine&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Caffeine release compatibility with JDK versions was not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "com.github.ben-manes.caffeine:caffeine"
  install_command: "mvn dependency:get -Dartifact=com.github.ben-manes.caffeine:caffeine"
  module_formats: ["jar"]
---

# Caffeine (Java cache)

## Overview
Caffeine is a Java in-memory caching library known for its W-TinyLFU eviction policy and high-throughput concurrent design. It provides synchronous and asynchronous caches, loading caches, and statistics for embedding directly in JVM applications.

## When to use
- JVM applications needing a fast in-process local cache with strong eviction and optional async loading.
- Services layering a Caffeine local cache in front of databases or remote APIs to cut latency and load.

## When to avoid
- You need a distributed cache shared across nodes, persistence, or eviction guarantees beyond in-process memory bounds.

## Installation and setup
```bash
mvn dependency:get -Dartifact=com.github.ben-manes.caffeine:caffeine
```

## Configuration and usage
```java
Cache<Long, String> cache = Caffeine.newBuilder()
    .maximumSize(10_000)
    .expireAfterWrite(Duration.ofMinutes(5))
    .build();
cache.put(1L, "value");
```

## Limitations and trade-offs
- Caffeine eviction is near-optimal and fast, at the cost of per-process caches that do not share entries across a fleet.
- Caffeine caches are process-local: fleets still need shared invalidation or a network cache when cross-node consistency matters.

## Security and trust
- Caffeine runs in-process; bound maximum size, avoid caching credentials beyond process lifetime, and treat loaders as trusted code.
- Keep cache sizes bounded and avoid treating cached values as a security boundary; clear sensitive entries on logout or rotation.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Caffeine release compatibility with JDK versions was not verified in this record.
