---
schema_version: "2.0.0"
id: "tech:java"
record_revision: 1
kind: "language"
name: "Java"
aliases:
  - "Java SE"
  - "OpenJDK"
summary: "Statically typed JVM language and platform with six-month feature releases (Java 27 GA Sep 2026, LTS every two years) and vast enterprise/Android reach."
primary_category: "foundations"
subcategory: "languages"
tags:
  - "open-source"
  - "java"
  - "typed"
  - "cross-platform"
  - "gpl"
maintainer:
  name: "Oracle and the OpenJDK Community"
  type: "community"
  url: "https://openjdk.org"
external_ids:
  github_repo: "openjdk/jdk"
  context7_id: "/openjdk/jdk"
links:
  official_site: "https://openjdk.org"
  documentation: "https://openjdk.org/projects/jdk/27/"
  repository: "https://github.com/openjdk/jdk"
  changelog: null
  security_advisories: "https://openjdk.org/groups/vulnerability/"
license:
  spdx: "GPL-2.0-only WITH Classpath-exception-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "OpenJDK is GPLv2 with the Classpath exception; paid Oracle JDK LTS support is a separate commercial offering from Oracle."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
  - "android"
languages:
  - "Java"
software_status:
  state: "active"
  replaced_by: null
  note: "Six-month cadence: Java 27 reached GA on 2026-09-15; JDK 28 is in early access. Java 25 is the current LTS line."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "27"
  lts: "25"
  tracked_majors:
    - major: "27"
      status: "current"
      released_at: "2026-09-15"
      eol_at: null
      snapshot_path: null
      migration_url: "https://openjdk.org/projects/jdk/27/"
    - major: "25"
      status: "supported"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are building enterprise JVM services, Android apps, or long-lived backends on the Spring Boot ecosystem."
      evidence_ids:
        - "ev-002"
    - statement: "You need a six-month release train with a guaranteed LTS every two years for predictable upgrades."
      evidence_ids:
        - "ev-003"
  avoid_when:
    - statement: "You need a tiny native binary or bare-metal control; prefer Rust, Go, or Zig."
      evidence_ids:
        - "ev-002"
    - statement: "Your workload is browser-first UI code where a JVM runtime adds nothing."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "The Classpath exception keeps GPLv2 OpenJDK usable in proprietary applications, unlike copyleft without it."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:spring-boot"
    relation: "works_with"
    source_version_range: ">=17"
    target_version_range: null
    conditions: "Spring Boot runs on Java SE; Java 27 is the current GA baseline for new projects."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:go"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Go is the alternative for fast-compiling statically deployed network services and CLIs."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=17"
    target_version_range: null
    conditions: "JVM services are routinely packaged as container images for cloud deployment."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required:
    - "jvm_runtime"
  trust_notes: "Pin JDK vendors and versions (Temurin/GraalVM/Oracle), verify Checksums, and track OpenJDK security advisories per release branch."
evidence:
  - id: "ev-001"
    claim: "OpenJDK repository LICENSE is the GNU General Public License version 2 text governing the JDK source."
    source_url: "https://raw.githubusercontent.com/openjdk/jdk/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "JDK 27 is the reference implementation of Java SE 27 (JSR 402) and reached GA on 15 September 2026."
    source_url: "https://openjdk.org/projects/jdk/27/"
    source_tier: "tier1_official_primary"
    version_scope: "27"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Oracle Java blog announces JDK 27 GA, nine JEPs, six-month cadence, and support until JDK 28 supersedes it."
    source_url: "https://blogs.oracle.com/java/the-arrival-of-java-27"
    source_tier: "tier1_official_primary"
    version_scope: "27"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Eclipse Adoptium API lists Java 27 in available releases and 25 as the most recent LTS version."
    source_url: "https://api.adoptium.net/v3/info/available_releases"
    source_tier: "tier1_official_primary"
    version_scope: "27"
    observed_at: "2026-12-11"
unknowns:
  - "Exact LTS support end dates vary by JDK vendor (Oracle, Temurin, GraalVM); check your vendor lifecycle page."
spec:
  paradigms:
    - "object-oriented"
    - "imperative"
    - "functional"
  typing_discipline: "static, strong, nominal with generics and type inference for locals"
  memory_model: "tracing garbage collection on the JVM with generational and low-pause collectors"
  execution_modes:
    - "jvm_interpreted_jit"
    - "ahead_of_time_native"
  standard_body: "Java Community Process (OpenJDK reference implementation)"
  package_ecosystems:
    - "Maven Central"
  interop_targets:
    - "JNI and Panama FFM APIs"
    - "GraalVM native image"
  edition_or_spec: "Java SE 27 (JSR 402)"
---

# Java

## Overview
Java is the statically typed, JVM-based language and platform behind enterprise backends, Android, and large distributed systems. OpenJDK releases a feature version every six months (Java 27 reached GA on 15 September 2026) with a long-term-support release every two years (currently Java 25). The platform pairs bytecode portability and JIT compilation with a huge standard library and the Maven Central ecosystem.

## When to use
- Enterprise JVM services on Spring Boot, Kafka pipelines, and Android applications.
- Long-lived codebases that can ride the predictable six-month train and LTS upgrades.

## When to avoid
- Tiny native binaries, kernels, or hard real-time loops where a JVM/GC runtime is the wrong tool.
- Browser-only frontends where TypeScript is the direct fit.

## Installation and setup
Install the pinned Java 27 (or the Java 25 LTS line) toolchain:

```bash
sdk install java 27-tem
java -version
```

Verify the feature version prints `27` before building.

## Configuration and usage
Records and pattern matching are the modern Java idiom:

```java
public record DeployTarget(String service, String region) {
    public String label() {
        return service + "@" + region;
    }
}

public class Main {
    public static void main(String[] args) {
        var target = new DeployTarget("api", "eu-west-1");
        System.out.println(target.label());
    }
}
```

## Limitations and trade-offs
- JVM warmup and memory footprint exceed native binaries; GraalVM native-image trades reflection limits for startup size.
- Verbose ceremony remains versus Kotlin/Scala, in exchange for maximum readability and hiring depth.
- LTS support terms differ per vendor even though the OpenJDK source is GPLv2 with Classpath exception.

## Security and trust
- Track OpenJDK security advisories for your release branch and pin vendor builds with checksums.
- Keep dependencies on Maven Central with version pinning and vulnerability scanning in CI.

## Version notes
- `27` is the latest verified stable feature release (GA 2026-09-15); `25` is the current LTS line (verified 2026-12-11).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GPLv2 license text | openjdk/jdk LICENSE | 2026-12-11 |
| `ev-002` | Java 27 GA, JSR 402 reference implementation | openjdk.org JDK 27 | 2026-12-11 |
| `ev-003` | Six-month cadence, JDK 28 EA | Oracle Java blog | 2026-12-11 |
| `ev-004` | 27 available, 25 most recent LTS | Adoptium API | 2026-12-11 |

**Unknowns:** Exact LTS support end dates vary by JDK vendor (Oracle, Temurin, GraalVM); check your vendor lifecycle page.
