---
schema_version: "2.0.0"
id: "tech:scala"
record_revision: 2
kind: "language"
name: "Scala"
aliases: []
summary: "JVM language blending object-oriented and functional programming with static typing, used at scale for data pipelines and backend services."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "java", "cross-platform", "compiler"]
maintainer: {"name": "Scala Center (EPFL)", "type": "foundation", "url": "https://scala-lang.org"}
external_ids:
  github_repo: "scala/scala"
links:
  official_site: "https://www.scala-lang.org"
  documentation: "https://docs.scala-lang.org"
  repository: "https://github.com/scala/scala"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source compiler and library.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Scala", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Scala 3 is the current major line; targets include JVM, Scala.js, and Scala Native."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "3.10.1", "lts": null, "tracked_majors": [{major: "2", status: "current", released_at: "2014-04-17"}]}
fit:
  use_when:
    - statement: "You run JVM backend or Spark data pipelines and want static typing with functional abstractions over the Java ecosystem."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need the smallest possible language surface or a team already standardized on Kotlin/Java without Scala expertise."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Expressive type system and JVM reach come with notoriously complex error messages and a steeper learning curve."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Scala compiles to JVM bytecode and interoperates with the Java ecosystem, including Spark and Akka/Pekko.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spark ships a Scala API, so Scala programs can drive Spark jobs directly."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:gradle"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Gradle's Scala plugin adds Scala compilation support to Gradle builds of Scala projects such as Spark applications."
    status: "conditional"
    evidence_ids: ["ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The scala/scala repository LICENSE states Scala is distributed under the Apache License 2.0.", "source_url": "https://github.com/scala/scala/blob/2.13.x/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Scala documentation describes Scala as a statically typed language combining object-oriented and functional programming on the JVM.", "source_url": "https://docs.scala-lang.org", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.10.1 confirmed via Official Scala download page: Scala Next currently 3.10.1, default for most users; Current 3.10.x release 3.10.1 (2026-11-11). LTS lines noted there are 3.9.0/3.3.9. (accessed 2026-12-12).", "source_url": "https://www.scala-lang.org/download/", "source_tier": "tier1_official_primary", "version_scope": "3.10.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official scala/scala releases page publishes Scala release history used for tracked majors."
    source_url: "https://github.com/scala/scala/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache Spark Scala API documentation publishes ScalaDoc for the Spark Scala API."
    source_url: "https://spark.apache.org/docs/latest/api/scala/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Gradle documentation describes the Scala plugin for Scala projects."
    source_url: "https://docs.gradle.org/current/userguide/scala_plugin.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Scala 3 minor release was not recorded; check scala-lang.org download page before pinning."
spec:
  paradigms: ["object-oriented", "functional", "imperative"]
  typing_discipline: "static, strong, type-inferred"
  memory_model: "JVM garbage collection (native/JS targets have own runtimes)"
  execution_modes: ["jvm_bytecode", "ahead_of_time_native", "javascript"]
  standard_body: "Scala Center / EPFL"
  package_ecosystems: ["Maven Central"]
  interop_targets: ["Java", "Scala.js (JavaScript)", "Scala Native"]
  edition_or_spec: "Scala 3 language reference"
---

# Scala

## Overview
Scala is a statically typed language for the JVM that unifies object-oriented and functional styles: everything is an expression, collections are immutable by default, and advanced type inference keeps code concise. It compiles to JVM bytecode (also Scala.js and Scala Native) and anchors ecosystems such as Apache Spark and Pekko actors.

## When to use
- You run JVM backend or Spark data pipelines and want static typing with functional abstractions over the Java ecosystem.
- Spark data engineering, type-heavy JVM services, and domain modeling with algebraic data types.

## When to avoid
- You need the smallest possible language surface or a team already standardized on Kotlin/Java without Scala expertise.
- Android apps (Kotlin is the platform-preferred choice) or teams without appetite for advanced type-level learning.

## Installation and setup
Install Scala via Homebrew on macOS (the official coursier/SDKMAN routes provide the same `scala` command):
```bash
brew install scala
scala -version
```

## Configuration and usage
A minimal Scala 3 program:
```scala
@main def hello(): Unit =
  println("Hello from Scala")
```

## Limitations and trade-offs
- Compiler error messages on advanced types can be hard to act on, slowing onboarding.
- Scala 2 to 3 migration is a multi-year tail in large corpora; check your libraries' target major.
- Expressive type system and JVM reach come with notoriously complex error messages and a steeper learning curve.

## Security and trust
- JVM-hosted Scala inherits JVM trust boundaries; treat serialization and reflection surfaces as attack-prone.
- Pin compiler and library versions and scan dependencies (OSV/Maven advisories) in CI.

## Version notes
- Scala 3 is the current major line with its own release train; exact latest stable minor was not recorded (see unknowns).
- Confirm library artifacts are published for Scala 3 (suffix `_3`) before upgrading the compiler major.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The scala/scala repository LICENSE states Scala is distributed under the Apache License 2.0. | github.com/scala/scala/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Scala documentation describes Scala as a statically typed language combining object-oriented and functional programming on the JVM. | docs.scala-lang.org | 2026-12-11 |

**Unknowns:** The exact latest stable Scala 3 minor release was not recorded; check scala-lang.org download page before pinning.
