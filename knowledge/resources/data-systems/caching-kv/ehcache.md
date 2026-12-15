---
schema_version: "2.0.0"
id: tech:ehcache
record_revision: 2
kind: library
name: "Ehcache"
aliases: []
summary: "Java in-process cache library providing heap and off-heap stores, clustering tiers, and JCache support for JVM applications."
primary_category: data-systems
subcategory: caching-kv
tags: ["java", "caching", "open-source", "embedded"]
maintainer:
  name: "Ehcache contributors"
  type: community
  url: "https://www.ehcache.org"
external_ids:
  github_repo: ehcache/ehcache
links:
  official_site: "https://www.ehcache.org/"
  documentation: "https://www.ehcache.org/documentation/"
  repository: "https://github.com/ehcache/ehcache"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Ehcache is Apache-2.0 open source; clustering and support offerings around it are billed separately."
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.10.8
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2016-04-15"
fit:
  use_when:
    - {statement: "JVM applications needing an in-process cache with tiered heap and off-heap storage and fine-grained eviction policies.", evidence_ids: ["ev-002"]}
    - {statement: "Applications using Jakarta Cache (JCache) APIs that want Ehcache as the provider under Spring or container caches.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a shared network cache across many application instances, or cache memory managed outside the JVM process.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ehcache tiers keep hot data in-process fast, at the cost of per-node duplication and JVM heap pressure management.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hazelcast, relation: alternative_to, status: conditional, conditions: "Both cache in JVM systems; Ehcache is primarily in-process with tiers while Hazelcast provides a distributed in-memory grid.", evidence_ids: ["ev-002"]}
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both serve cached data; Ehcache lives inside each JVM process while Redis is a shared networked cache server.", evidence_ids: ["ev-002"]}
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Ehcache runs on the JVM and the official homepage states a Java 8+ requirement for its current release line."
    status: "conditional"
    evidence_ids: ["ev-004"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Ehcache runs in-process; treat cache contents as application data, bound heap usage, and avoid caching secrets beyond process lifetime."
lock_in:
  level: low
  notes: "Apache-2.0 JCache-compatible library; cache configuration is application-local and portable in behaviour."
evidence:
  - {id: ev-001, claim: "Ehcache GitHub repository publishes Ehcache under the Apache License 2.0.", source_url: https://github.com/ehcache/ehcache, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Ehcache documentation covers configuration, tiers, eviction, clustering, and JCache integration.", source_url: https://www.ehcache.org/documentation/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Ehcache downloads page lists Ehcache 3.10 as a previous stable download."
    source_url: "https://www.ehcache.org/downloads/"
    source_tier: "tier1_official_primary"
    version_scope: "3.10"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Ehcache homepage states the current Ehcache release requires Java 8+."
    source_url: "https://www.ehcache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Ehcache clustering tier terms and version upgrade guidance were not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.ehcache:ehcache"
  install_command: "mvn dependency:get -Dartifact=org.ehcache:ehcache"
  module_formats: ["jar"]
---

# Ehcache

## Overview
Ehcache is a Java cache library for in-process use, offering heap and off-heap tiers, eviction policies, and support for the JCache API. It is widely embedded through Spring Cache and application-server cache managers.

## When to use
- JVM applications needing an in-process cache with tiered heap and off-heap storage and fine-grained eviction policies.
- Applications using Jakarta Cache (JCache) APIs that want Ehcache as the provider under Spring or container caches.

## When to avoid
- You need a shared network cache across many application instances, or cache memory managed outside the JVM process.

## Installation and setup
```bash
mvn dependency:get -Dartifact=org.ehcache:ehcache
```

## Configuration and usage
```java
CacheManager cm = CacheManagerBuilder.newCacheManagerBuilder()
    .withCache("orders", CacheConfigurationBuilder.newCacheConfigurationBuilder(
        Long.class, String.class, ResourcePoolsBuilder.heap(1000)))
    .build(true);
cm.getCache("orders", Long.class, String.class).put(1L, "value");
```

## Limitations and trade-offs
- Ehcache tiers keep hot data in-process fast, at the cost of per-node duplication and JVM heap pressure management.
- In-process caches duplicate data per application node; coherence across a fleet requires an external cache or messaging invalidation.

## Security and trust
- Ehcache runs in-process; treat cache contents as application data, bound heap usage, and avoid caching secrets beyond process lifetime.
- Keep cache sizes bounded and avoid treating cached values as a security boundary; clear sensitive entries on logout or rotation.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Ehcache clustering tier terms and version upgrade guidance were not verified in this record.
