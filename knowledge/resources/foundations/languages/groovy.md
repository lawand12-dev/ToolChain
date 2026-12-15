---
schema_version: "2.0.0"
id: "tech:groovy"
record_revision: 2
kind: "language"
name: Groovy
aliases: []
summary: Dynamic scripting language for the JVM with concise syntax for build scripts, DSLs, automation, and Java interoperability.
primary_category: "foundations"
subcategory: "languages"
tags: [open-source, java, cross-platform, cli-first, extensible, typed]
maintainer: {name: Apache Software Foundation, type: foundation, url: 'https://www.apache.org'}
external_ids: {github_repo: apache/groovy}
links:
  official_site: https://groovy-lang.org
  documentation: https://groovy-lang.org/documentation.html
  repository: https://github.com/apache/groovy
  changelog: https://groovy-lang.org/releases.html
  pricing: null
  security_advisories: null
license: {spdx: Apache-2.0, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: Apache-2.0 licensed open-source language., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [Groovy, Java]
software_status:
  state: "active"
  replaced_by: null
  note: Mature JVM language; widely embedded in Gradle, Jenkins, and Grails pipelines.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "5.1", lts: null, tracked_majors: [{major: "5", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: You write JVM build scripts, DSLs, or glue code and want concise dynamic scripting with direct Java interop.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need statically checked, large-scale application code where Kotlin/Java give stronger compile-time guarantees.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Concise metaprogramming and Java interop versus dynamic-typing pitfalls and script-classpath complexity.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:java', relation: works_with, source_version_range: null, target_version_range: null, conditions: Groovy compiles to JVM bytecode and interoperates directly with Java libraries., status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:kotlin', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'Both target the JVM with concise syntax; Groovy is dynamic/scripting-first, Kotlin statically typed.', status: verified, evidence_ids: [ev-002]}
  - {target_id: "tech:gradle", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Gradle build scripts are written in Groovy DSL and compile Groovy sources for the JVM.", status: "verified", evidence_ids: ["ev-002"]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Groovy scripts (Gradle/Jenkins) execute with build privileges; review build scripts before running them.}
evidence:
  - {id: ev-001, claim: The apache/groovy repository LICENSE states Apache Groovy is distributed under the Apache License 2.0., source_url: 'https://github.com/apache/groovy/blob/master/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Official Groovy documentation describes Groovy as an agile, dynamic language for the Java platform with concise syntax and easy Java integration.', source_url: 'https://groovy-lang.org/documentation.html', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - id: "ev-003"
    claim: "Official Apache Groovy download page lists the 5.1.4 distribution in the recorded 5.1 release line."
    source_url: "https://groovy.apache.org/download.html"
    source_tier: "tier1_official_primary"
    version_scope: "5.1"
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable Groovy release minor was not recorded; check groovy-lang.org/download before pinning.
spec:
  paradigms: [object-oriented, functional, scripting]
  typing_discipline: dynamic; optional static compilation
  memory_model: Garbage-collected JVM heap
  execution_modes: [jit_jvm]
  standard_body: Apache Groovy project
  package_ecosystems: [Maven Central]
  interop_targets: [Java, JVM libraries]
  edition_or_spec: Apache Groovy (current)
---

# Groovy

## Overview
Groovy is a dynamic, optionally statically compiled language for the JVM that adds closures, GDK collections, and metaprogramming on top of Java syntax. It is the scripting language inside countless Gradle builds, Jenkins pipelines, and DSLs. Code interleaves seamlessly with Java libraries at runtime.

## When to use
- You write JVM build scripts, DSLs, or glue code and want concise dynamic scripting with direct Java interop.
- Gradle build logic, Jenkins shared libraries, Grails services, test specifications (Spock), and data/text-processing scripts.

## When to avoid
- You need statically checked, large-scale application code where Kotlin/Java give stronger compile-time guarantees.
- Greenfield JVM applications where static typing (Kotlin/Java) catches errors earlier.

## Installation and setup
Install Groovy with SDKMAN! (the JVM SDK manager):
```bash
curl -s "https://get.sdkman.io" | bash
sdk install groovy
groovy --version
```

## Configuration and usage
A tiny Groovy script using closures and GDK collections:
```groovy
def squared = [1, 2, 3, 4, 5].collect { it * it }
println squared
```

## Limitations and trade-offs
- Dynamic dispatch defers many errors to runtime; large Groovy codebases need tests or `@CompileStatic`.
- Classpath/script boundaries in Gradle can make debugging build logic fiddly.
- Concise metaprogramming and Java interop versus dynamic-typing pitfalls and script-classpath complexity.

## Security and trust
- Treat Gradle/Jenkins Groovy as code: it runs with your credentials and can reach the network.
- Pin Groovy and plugin versions; audit plugins applied in build scripts.

## Version notes
- Groovy follows semantic versioning with periodic minors; exact latest minor was not recorded.
- Prefer the oldest Groovy your Gradle/JDK combination supports when pinning build toolchains.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/groovy repository LICENSE states Apache Groovy is distributed under the Apache License 2.0. | github.com/apache/groovy/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Groovy documentation describes Groovy as an agile, dynamic language for the Java platform with concise syntax and easy Java integration. | groovy-lang.org/documentation.html | 2026-12-11 |

**Unknowns:** The exact latest stable Groovy release minor was not recorded; check groovy-lang.org/download before pinning.
