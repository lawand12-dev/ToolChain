---
schema_version: "2.0.0"
id: "tech:openj9"
record_revision: 2
kind: "runtime_toolchain"
name: "Eclipse OpenJ9"
aliases: []
summary: "High-performance Eclipse JVM optimised for cloud and container deployments with fast startup and reduced memory footprint."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "java", "performance", "open-source", "cross-platform"]
maintainer: {name: "Eclipse Foundation", type: "foundation", url: "https://openj9.org/"}
links:
  official_site: "https://openj9.org/"
  documentation: "https://eclipse.dev/openj9/docs/"
  repository: "https://github.com/eclipse-openj9/openj9"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "EPL-2.0 OR Apache-2.0 OR GPL-2.0-only WITH Classpath-exception-2.0 OR GPL-2.0-only WITH OpenJDK-assembly-exception-1.0", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Open-source JVM distributed under dual Eclipse and Apache terms; no single SPDX identifier was recorded.", status: "unknown", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Eclipse OpenJ9 is an alternative JVM implementation optimised for containerised Java workloads."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.63.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You run Java services in containers and want a JVM tuned for fast startup and small memory footprint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need stock HotSpot behaviour or GraalVM native-image compilation; Temurin or GraalVM fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Container-oriented startup and memory savings versus divergence from the default HotSpot JVM."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:jvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenJ9 is a JVM implementation that executes Java bytecode on the Java platform.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:graalvm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GraalVM is another alternative JDK/JVM distribution targeting different performance goals.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenJ9 is a Java SE JVM implementation that executes Java bytecode.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Use only official Eclipse OpenJ9 builds and verify checksums; JVM updates carry security fixes for the runtime itself."}
evidence:
  - {"id": "ev-001", "claim": "OpenJ9 documentation is published by the Eclipse OpenJ9 project under its project licensing terms.", "source_url": "https://openj9.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Eclipse OpenJ9 documentation describes OpenJ9 as a high-performance JVM for cloud and container deployments.", "source_url": "https://eclipse.dev/openj9/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.63.0 confirmed via Official Eclipse OpenJ9 docs release-notes navigation lists 'Version 0.63.0' first (newest), above 0.62.0/0.61.0. (accessed 2026-12-12).", "source_url": "https://eclipse.dev/openj9/docs/", "source_tier": "tier1_official_primary", "version_scope": "0.63.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Eclipse OpenJ9 LICENSE file states the dual EPL-2.0 or Apache-2.0 terms and secondary GPL terms for OpenJ9."
    source_url: "https://raw.githubusercontent.com/eclipse-openj9/openj9/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded: the exact dual-licence expression for this OpenJ9 build was not verified here."
  - "The exact latest OpenJ9 release paired with your Java version was not recorded; check eclipse.dev/openj9 before pinning."
spec:
  role: "runtime"
  target_languages: ["Java"]
  install_methods: ["system_package_manager", "tarball_installer", "container_image"]
  supported_specs: ["Java SE", "OpenJ9 JVM"]
  native_targets: ["linux-x64", "linux-aarch64", "darwin-arm64", "windows-x64"]
---

# Eclipse OpenJ9

## Overview
Eclipse OpenJ9 is an open-source JVM implementation from the Eclipse Foundation, optimised for cloud and container deployments. It focuses on fast JVM startup, small memory footprint, and efficient tuning for short-lived or densely packed Java services, while implementing the standard Java SE platform. OpenJ9 ships as JDK builds and container images alternative to HotSpot-based distributions.

## When to use
- You run Java services in containers and want a JVM tuned for fast startup and small memory footprint.

## When to avoid
- You need stock HotSpot behaviour or GraalVM native-image compilation; Temurin or GraalVM fit better there.

## Installation and setup
Install an Eclipse OpenJ9 JDK build from openj9.org or your container registry, then verify java:
```bash
docker run --rm eclipse-temurin:21-jre java -version
# replace with an official OpenJ9 image for your Java version
java -version
```

## Configuration and usage
Compile and run a minimal Java program on OpenJ9:
```java
public class Hello {
  public static void main(String[] args) {
    System.out.println("Hello from OpenJ9");
  }
}
```

## Limitations and trade-offs
- OpenJ9 behaviour and tuning differ from HotSpot, so benchmarks and GC settings do not transfer directly.
- Licensing is dual-terms at project level, so no single SPDX identifier was recorded for this record.
- Container-oriented startup and memory savings versus divergence from the default HotSpot JVM.

## Security and trust
- Use only official Eclipse OpenJ9 builds and verify checksums; JVM updates carry security fixes for the runtime itself.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- OpenJ9 releases track Java versions with their own minor releases; exact latest pairing was not recorded.
- Benchmark OpenJ9 against your current JVM before migrating production workloads.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenJ9 documentation is published by the Eclipse OpenJ9 project under its project licensing terms. | openj9.org | 2026-12-11 |
| `ev-002` | Eclipse OpenJ9 documentation describes OpenJ9 as a high-performance JVM for cloud and container deployments. | eclipse.dev/openj9/docs | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: the exact dual-licence expression for this OpenJ9 build was not verified here. The exact latest OpenJ9 release paired with your Java version was not recorded; check eclipse.dev/openj9 before pinning.
