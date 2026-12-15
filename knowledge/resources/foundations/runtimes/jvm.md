---
schema_version: "2.0.0"
id: "tech:jvm"
record_revision: 2
kind: "runtime_toolchain"
name: "JVM (HotSpot)"
aliases: []
summary: "HotSpot virtual machine for Java bytecode, providing JIT compilation, garbage collection, and the runtime for Java and other JVM languages."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "java", "performance", "cross-platform", "gpl"]
maintainer: {"name": "OpenJDK Community", "type": "community", "url": "https://openjdk.org"}
links:
  official_site: "https://openjdk.org"
  documentation: "https://docs.oracle.com/en/java/javase/21/vm/index.html"
  repository: "https://github.com/openjdk/jdk"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only WITH Classpath-exception-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "OpenJDK/HotSpot is GPLv2 with the Classpath exception; vendor LTS support is separate.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java", "Kotlin", "Scala", "Clojure"]
software_status:
  state: "active"
  replaced_by: null
  note: "HotSpot is developed in the OpenJDK JDK repository (openjdk/jdk), the canonical repository also linked from tech:java."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "27", "lts": null, "tracked_majors": [{"major": "27", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You run Java/Kotlin/Scala/Clojure bytecode and need portable JIT performance, mature GCs, and the Java ecosystem."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need near-instant startup or bare-metal footprint; a native binary, GraalVM native image, or Go/Rust fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Portable bytecode, adaptive JIT, and huge ecosystem versus warmup time, memory footprint, and GC tuning complexity."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Java compiles to bytecode executed by the JVM; HotSpot is the reference OpenJDK VM implementation for Java SE.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:kotlin", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Kotlin compiles to JVM bytecode and runs on HotSpot with full Java interop.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:graalvm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GraalVM is an alternative JDK/VM distribution adding ahead-of-time native-image compilation to the same bytecode ecosystem.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "Maven", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Pin JDK vendor/version, verify checksums, and track OpenJDK security advisories; services load jars as in-process code."}
evidence:
  - {"id": "ev-001", "claim": "The OpenJDK JDK LICENSE is GPLv2 with the Classpath exception governing the HotSpot/OpenJDK source distribution.", "source_url": "https://raw.githubusercontent.com/openjdk/jdk/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Oracle's Java VM guide describes the Java Virtual Machine technology including the HotSpot VM's execution and compilation model.", "source_url": "https://docs.oracle.com/en/java/javase/21/vm/index.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official OpenJDK site states Oracle's free GPL-licensed production-ready OpenJDK JDK 27 binaries are available for Linux, macOS, and Windows."
    source_url: "https://openjdk.org"
    source_tier: "tier1_official_primary"
    version_scope: "27"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable JDK/HotSpot feature release was not recorded here; check openjdk.org before pinning a production JDK."
spec:
  role: "runtime"
  target_languages: ["Java", "Kotlin", "Scala", "Clojure", "Groovy"]
  install_methods: ["system_package_manager", "tarball_download", "sdkman"]
  supported_specs: ["Java SE bytecode", "JVMTI/JVMTI agents", "JNI"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# JVM (HotSpot)

## Overview
The JVM (HotSpot) is the virtual machine executing Java bytecode: a class loader, interpreter, and adaptive JIT compilers (C1/C2) optimize hot code at runtime, backed by generational garbage collectors (Serial, Parallel, G1, ZGC, Shenandoah). OpenJDK's HotSpot is the reference implementation, distributed under GPLv2 with the Classpath exception. Any language compiling to bytecode (Java, Kotlin, Scala, Clojure, Groovy) shares this runtime and its library ecosystem.

## When to use
- You run Java/Kotlin/Scala/Clojure bytecode and need portable JIT performance, mature GCs, and the Java ecosystem.
- Long-running JVM services, Android-adjacent backends, and polyglot JVM stacks needing mature GC/JIT performance.

## When to avoid
- You need near-instant startup or bare-metal footprint; a native binary, GraalVM native image, or Go/Rust fits better.
- Serverless cold-start-critical functions or constrained devices where native binaries (GraalVM native image, Go) start faster.

## Installation and setup
Install a JDK with HotSpot (Temurin/Oracle/system packages), then verify the VM:
```bash
java -version
javap -version
```

## Configuration and usage
A minimal Java program compiled to bytecode and run on HotSpot:
```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello from the JVM");
    }
}
```

## Limitations and trade-offs
- JIT warmup means peak throughput arrives after steady traffic; short-lived CLIs pay startup and class-loading costs.
- GC and JIT flags interact subtly; production tuning needs measurement (JFR/async-profiler), not folklore.
- Portable bytecode, adaptive JIT, and huge ecosystem versus warmup time, memory footprint, and GC tuning complexity.

## Security and trust
- The JVM runs loaded jars in-process; keep the JDK patched via vendor security releases and scan dependencies for CVEs.
- Restrict agents (-javaagent) and JMX exposure; both are powerful in-process trust boundaries.

## Version notes
- JDK feature releases arrive on a six-month train with LTS lines every two years; exact latest feature was not recorded (see unknowns).
- Match language level, vendor support terms, and GC choice when upgrading LTS lines; test peak performance, not just startup.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The OpenJDK JDK LICENSE is GPLv2 with the Classpath exception governing the HotSpot/OpenJDK source distribution. | OpenJDK GPLv2 with Classpath exception | 2026-12-11 |
| `ev-002` | Oracle's Java VM guide describes the Java Virtual Machine technology including the HotSpot VM's execution and compilation model. | Oracle Java VM guide (HotSpot) | 2026-12-11 |

**Unknowns:** The exact latest stable JDK/HotSpot feature release was not recorded here; check openjdk.org before pinning a production JDK.
