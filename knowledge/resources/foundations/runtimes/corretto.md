---
schema_version: "2.0.0"
id: "tech:corretto"
record_revision: 1
kind: "runtime_toolchain"
name: "Amazon Corretto"
aliases: []
summary: "No-cost, multi-platform, production-ready distribution of OpenJDK maintained by Amazon for long-term Java deployments."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "java", "open-source", "cross-platform"]
maintainer: {name: "Amazon", type: "company", url: "https://aws.amazon.com/corretto/"}
links:
  official_site: "https://aws.amazon.com/corretto/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-2.0-only WITH Classpath-exception-2.0", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "free", summary: "Amazon Corretto is provided at no cost as a production-ready OpenJDK distribution.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Amazon Corretto follows OpenJDK LTS releases with long-term support from Amazon."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "25.0.5.1.2", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You run Java on AWS or elsewhere and want a no-cost, long-term-supported OpenJDK build from Amazon."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need GraalVM native-image or container-optimised JVM features; GraalVM or OpenJ9 target those needs."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Amazon-maintained LTS support at no cost versus a stock OpenJDK feature set."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Corretto builds OpenJDK sources implementing the Java SE specification for production deployment.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:graalvm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GraalVM offers an alternative JDK distribution with native-image compilation.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Install Corretto only from Amazon or trusted distribution packages and verify release checksums before deployment."}
evidence:
  - {"id": "ev-001", "claim": "Amazon Corretto pages describe Corretto as a no-cost, multi-platform, production-ready OpenJDK distribution.", "source_url": "https://aws.amazon.com/corretto/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The corretto/corretto-21 repository presents Amazon Corretto 21 build sources based on OpenJDK.", "source_url": "https://github.com/corretto/corretto-21", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 25.0.5.1.2 confirmed via Official corretto/corretto-25 GitHub latest release tag 25.0.5.1.2 — the newest JDK major line (the 21 LTS line is at 21.0.13.1.2 in corretto/corretto-21). (accessed 2026-12-12).", "source_url": "https://github.com/corretto/corretto-25/releases/tag/25.0.5.1.2", "source_tier": "tier1_official_primary", "version_scope": "25.0.5.1.2", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:corretto: license.spdx (source: https://aws.amazon.com/corretto/).'
    source_url: https://aws.amazon.com/corretto/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No single SPDX identifier was recorded: Corretto mixes OpenJDK GPLv2-with-Classpath-Exception code with its own build licences."
  - "The exact latest Corretto LTS Java version and minor were not recorded; check aws.amazon.com/corretto before pinning."
spec:
  role: "runtime"
  target_languages: ["Java"]
  install_methods: ["system_package_manager", "tarball_installer", "container_image"]
  supported_specs: ["Java SE", "OpenJDK"]
  native_targets: ["linux-x64", "linux-aarch64", "darwin-arm64", "windows-x64"]
---

# Amazon Corretto

## Overview
Amazon Corretto is Amazon's no-cost, multi-platform, production-ready distribution of OpenJDK. It builds the OpenJDK sources for LTS Java releases and is used widely on AWS and elsewhere for long-lived Java services. Corretto provides installers, tarballs, and container images, and Amazon publishes long-term support and security update policies for its LTS lines.

## When to use
- You run Java on AWS or elsewhere and want a no-cost, long-term-supported OpenJDK build from Amazon.

## When to avoid
- You need GraalVM native-image or container-optimised JVM features; GraalVM or OpenJ9 target those needs.

## Installation and setup
Install Amazon Corretto from Amazon or your package manager, then verify java:
```bash
sudo apt install -y corretto-21
java -version
javac -version
```

## Configuration and usage
Compile and run a minimal Java program with the Corretto JDK:
```java
public class Hello {
  public static void main(String[] args) {
    System.out.println("Hello from Corretto");
  }
}
```

## Limitations and trade-offs
- Corretto is a stock OpenJDK build without native-image or polyglot runtime features.
- Licensing follows the mixed OpenJDK component terms, so no single SPDX identifier was recorded.
- Amazon-maintained LTS support at no cost versus a stock OpenJDK feature set.

## Security and trust
- Install Corretto only from Amazon or trusted distribution packages and verify release checksums before deployment.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Corretto versions follow Java LTS release trains; exact latest LTS minor was not recorded.
- Pin the exact Corretto release in deployment images and upgrade on Amazon's LTS cadence.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Amazon Corretto pages describe Corretto as a no-cost, multi-platform, production-ready OpenJDK distribution. | aws.amazon.com/corretto | 2026-12-11 |
| `ev-002` | The corretto/corretto-21 repository presents Amazon Corretto 21 build sources based on OpenJDK. | github.com/corretto/corretto-21 | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Corretto mixes OpenJDK GPLv2-with-Classpath-Exception code with its own build licences. The exact latest Corretto LTS Java version and minor were not recorded; check aws.amazon.com/corretto before pinning.
