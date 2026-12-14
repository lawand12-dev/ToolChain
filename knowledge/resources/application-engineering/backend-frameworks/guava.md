---
schema_version: "2.0.0"
id: "tech:guava"
record_revision: 1
kind: "library"
name: "Guava (Google Core Libraries for Java)"
aliases: ["guava", "Google Guava"]
summary: "Google core libraries for Java providing collections, caching, primitives utilities, concurrency helpers, strings, I/O, and functional-style utilities beyond the JDK."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "cross-platform", "embedded"]
maintainer: {name: "Google (Guava project)", type: "company", url: "https://github.com/google/guava"}
external_ids: {context7_id: "/google/guava", github_repo: "google/guava", purl: "pkg:maven/com.google.guava/guava"}
links: {official_site: null, documentation: null, repository: "https://github.com/google/guava", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "33.8.0"
  lts: null
  tracked_majors:
    - major: '10'
      status: eol
      released_at: '2011-09-28'
    - major: '11'
      status: eol
      released_at: '2011-12-18'
      snapshot_path: "knowledge/versions/tech-guava/11.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '12'
      status: eol
      released_at: '2012-04-30'
      snapshot_path: "knowledge/versions/tech-guava/12.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '13'
      status: eol
      released_at: '2012-08-02'
      snapshot_path: "knowledge/versions/tech-guava/13.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '14'
      status: eol
      released_at: '2013-02-25'
      snapshot_path: "knowledge/versions/tech-guava/14.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '15'
      status: eol
      released_at: '2013-09-06'
      snapshot_path: "knowledge/versions/tech-guava/15.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '16'
      status: eol
      released_at: '2014-01-17'
      snapshot_path: "knowledge/versions/tech-guava/16.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '17'
      status: eol
      released_at: '2014-04-22'
      snapshot_path: "knowledge/versions/tech-guava/17.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '18'
      status: eol
      released_at: '2014-08-25'
      snapshot_path: "knowledge/versions/tech-guava/18.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '19'
      status: eol
      released_at: '2015-12-09'
      snapshot_path: "knowledge/versions/tech-guava/19.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '20'
      status: eol
      released_at: '2016-10-28'
      snapshot_path: "knowledge/versions/tech-guava/20.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '21'
      status: eol
      released_at: '2017-01-12'
      snapshot_path: "knowledge/versions/tech-guava/21.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '22'
      status: eol
      released_at: '2017-05-22'
      snapshot_path: "knowledge/versions/tech-guava/22.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json"
    - major: '23'
      status: current
      released_at: '2017-08-04'
fit:
  use_when:
    - {statement: "You need battle-tested Java collections (immutable, multimap, ranges), caching, or concurrency utilities beyond the JDK.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain JVM code already built on Guava types and want cache, graph, or hash utilities with consistent semantics.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Modern JDK collections, records, and sealed types already cover your needs and Guava would only add a dependency.", evidence_ids: ["ev-002"]}
    - {statement: "Your framework platform (for example Spring) already provides the caching, retry, or collection utilities you need.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Guava is broad, mature, and ubiquitous in JVM code, traded against overlap with the modern JDK and a large API surface.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Guava is a Java library consumed as a Maven Central dependency in JVM applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:maven", relation: "works_with", status: "conditional", conditions: "Guava is added to Maven (or Gradle) builds as the com.google.guava:guava dependency from Maven Central.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Guava runs in-process; pin versions, scan transitive dependencies, avoid caches keyed by sensitive data without eviction or expiry, and do not expose immutable collections as mutable views."
evidence:
  - {id: "ev-001", claim: "Guava is distributed under the Apache License 2.0 in the google/guava repository LICENSE file on GitHub.", source_url: "https://github.com/google/guava/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official google/guava README describes Guava as Google core libraries for Java covering collections, caching, primitives, concurrency, strings, I/O, and graphs.", source_url: "https://github.com/google/guava#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms google/guava latest stable version 33.8.0 (accessed 2026-12-12).","source_url":"https://github.com/google/guava/releases/tag/v33.8.0","source_tier":"tier2_registry_advisory","version_scope":"33.8.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:guava: versions.tracked_majors (source: https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json).'
    source_url: https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json). maven versions: major 10 last published 2011-10-10; major 14 first p…'
    source_url: https://search.maven.org/solrsearch/select?q=g:com.google.guava+AND+a:guava&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Guava releases on Maven Central."
  - "Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels."
spec:
  package_ecosystem: "Maven Central"
  package_name: "com.google.guava:guava"
  install_command: "Add the com.google.guava:guava dependency via Maven or Gradle from Maven Central (see body)"
  module_formats: ["jar"]
---

# Guava (Google Core Libraries for Java)

## Overview
Guava is Google's set of core libraries for Java. It extends the JDK with immutable and multimap collections, range types, caching, hash functions, primitive utilities, concurrency helpers (including ListenableFuture), string processing, I/O utilities, and graph types, and it underpins a large share of production JVM code.

## When to use
- Java services needing immutable collections, multimaps, ranges, caching, or concurrency utilities.
- JVM codebases already built on Guava types and semantics.

## When to avoid
- Greenfield code where modern JDK collections, records, and `Map.of` already suffice.
- Apps whose framework already bundles equivalent caching or collection utilities.

## Installation and setup
Add the dependency via Maven `pom.xml` (or the Gradle equivalent) from Maven Central:

```xml
<dependency>
  <groupId>com.google.guava</groupId>
  <artifactId>guava</artifactId>
  <version>[pin a current 3x version]</version>
</dependency>
```
(Gradle equivalent: `implementation("com.google.guava:guava:[pin a current 3x version]")`.)
## Configuration and usage
```java
import com.google.common.collect.ImmutableMap;
import com.google.common.cache.Cache;
import com.google.common.cache.CacheBuilder;
import java.util.concurrent.TimeUnit;

public class Example {
    public static void main(String[] args) throws Exception {
        ImmutableMap<String, Integer> counts = ImmutableMap.of("ada", 1, "ben", 2);
        Cache<String, String> cache = CacheBuilder.newBuilder()
            .maximumSize(1_000).expireAfterWrite(10, TimeUnit.MINUTES).build();
        System.out.println(counts.getOrDefault("ada", 0) + " " + cache.get("k", () -> "v"));
    }
}
```

## Limitations and trade-offs
- Guava is broad and mature, traded against overlap with the modern JDK and a large API surface.

## Security and trust
- Guava runs in-process; pin versions from Maven Central and scan transitive dependencies.
- Avoid caches keyed by sensitive data without eviction or expiry, and do not log cached values blindly.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Guava 3x is the current major line; check release notes for JDK floor and API removals.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Guava is distributed under the Apache License 2.0 in the google/guava repository LICENSE file on GitHub. | https://github.com/google/guava/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official google/guava README describes Guava as Google core libraries for Java covering collections, caching, primitives, concurrency, strings, I/O, and graphs. | https://github.com/google/guava#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Guava releases on Maven Central. Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels.
