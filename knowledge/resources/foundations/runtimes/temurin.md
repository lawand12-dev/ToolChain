---
schema_version: "2.0.0"
id: "tech:temurin"
record_revision: 2
kind: "runtime_toolchain"
name: "Eclipse Temurin"
aliases: []
summary: "Open JDK distribution from Eclipse Adoptium providing free Java runtimes and JDKs for cloud and enterprise deployment."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "java", "open-source", "cross-platform"]
maintainer: {name: "Eclipse Adoptium", type: "foundation", url: "https://adoptium.net/"}
links:
  official_site: "https://adoptium.net/"
  documentation: "https://adoptium.net/supported-platforms/"
  repository: "https://github.com/adoptium/temurin-build"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-2.0-only WITH Classpath-exception-2.0", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "free", summary: "Temurin binaries are provided at no cost under GPLv2 with Classpath Exception.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Eclipse Temurin is the Adoptium-supported OpenJDK distribution tracked by Java LTS releases."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "25.0.5.1+2", lts: null, tracked_majors: [{"major": "25", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You deploy Java applications and need a free, certified OpenJDK build from a vendor-neutral foundation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a JVM optimised for containers or a polyglot runtime rather than a stock OpenJDK build; OpenJ9 or GraalVM fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Certified stock OpenJDK compatibility versus no JVM-level container or polyglot optimisations."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Temurin packages and certifies OpenJDK builds implementing the Java SE specification.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:graalvm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GraalVM is an alternative JDK distribution adding native-image and polyglot capabilities.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:kotlin"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kotlin/JVM applications run on Eclipse Temurin JDK builds like other JVM languages."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Download Temurin only from Adoptium or a trusted package manager and verify checksums before installing system-wide."}
evidence:
  - {"id": "ev-001", "claim": "Adoptium FAQ states Eclipse Temurin binaries are provided at no cost under GPLv2 with Classpath Exception with mixed component licences.", "source_url": "https://adoptium.net/docs/faq/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Adoptium supported-platforms documentation lists Temurin JDK builds across operating systems and architectures.", "source_url": "https://adoptium.net/supported-platforms/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 25.0.5.1+2 confirmed via Official Eclipse Temurin 25 binaries GitHub release jdk-25.0.5.1+2 (release_type ga, 2026-11-18), the newest GA asset for the JDK 25 LTS line per the Adoptium API (most_recent_lts 25; adoptium.net homepage…", "source_url": "https://github.com/adoptium/temurin25-binaries/releases/tag/jdk-25.0.5.1%2B2", "source_tier": "tier1_official_primary", "version_scope": "25.0.5.1+2", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Adoptium FAQ states Eclipse Temurin binaries are provided at no cost under GPLv2 with Classpath Exception."
    source_url: "https://adoptium.net/docs/faq/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded: Temurin mixes OpenJDK GPLv2-with-Classpath-Exception code with Apache-2.0 build infrastructure."
  - "The exact latest Temurin LTS Java version and minor were not recorded; check adoptium.net before pinning."
spec:
  role: "runtime"
  target_languages: ["Java"]
  install_methods: ["system_package_manager", "tarball_installer", "container_image"]
  supported_specs: ["Java SE", "OpenJDK"]
  native_targets: ["linux-x64", "linux-aarch64", "darwin-arm64", "windows-x64"]
---

# Eclipse Temurin

## Overview
Eclipse Temurin is the Eclipse Adoptium distribution of OpenJDK: certified Java SE runtimes and JDKs built and tested from OpenJDK sources. It is the vendor-neutral, no-cost option most Java deployments standardise on, available as installers, tarballs, container images, and through common Java installation managers. Temurin tracks Java LTS releases with regular security updates.

## When to use
- You deploy Java applications and need a free, certified OpenJDK build from a vendor-neutral foundation.

## When to avoid
- You need a JVM optimised for containers or a polyglot runtime rather than a stock OpenJDK build; OpenJ9 or GraalVM fit better.

## Installation and setup
Install Eclipse Temurin from Adoptium or your package manager, then verify java:
```bash
brew install --cask temurin
java -version
javac -version
```

## Configuration and usage
Compile and run a minimal Java program with the Temurin JDK:
```java
public class Hello {
  public static void main(String[] args) {
    System.out.println("Hello from Temurin");
  }
}
```

## Limitations and trade-offs
- Temurin is a stock OpenJDK build, so it lacks GraalVM native-image or OpenJ9 container tuning.
- Licensing spans multiple OpenJDK components, so a single SPDX identifier does not describe a Temurin download.
- Certified stock OpenJDK compatibility versus no JVM-level container or polyglot optimisations.

## Security and trust
- Download Temurin only from Adoptium or a trusted package manager and verify checksums before installing system-wide.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Temurin versions follow Java release trains (for example LTS lines); exact latest LTS minor was not recorded.
- Pin the exact Temurin build and Java version in containers for reproducible deployments.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Adoptium FAQ states Eclipse Temurin binaries are provided at no cost under GPLv2 with Classpath Exception with mixed component licences. | adoptium.net/docs/faq | 2026-12-11 |
| `ev-002` | Adoptium supported-platforms documentation lists Temurin JDK builds across operating systems and architectures. | adoptium.net/supported-platforms | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Temurin mixes OpenJDK GPLv2-with-Classpath-Exception code with Apache-2.0 build infrastructure. The exact latest Temurin LTS Java version and minor were not recorded; check adoptium.net before pinning.
