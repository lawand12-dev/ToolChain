---
schema_version: "2.0.0"
id: "tech:quarkus"
record_revision: 2
kind: "framework"
name: "Quarkus"
aliases: ["Quarkus.io"]
summary: "Cloud-native Java framework optimized for Kubernetes and serverless using build-time processing and GraalVM native images for fast startup and low memory."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "api-first", "serverless", "performance", "kubernetes"]
maintainer: {name: "Quarkus community", type: "community", url: "https://quarkus.io"}
external_ids: {context7_id: "/quarkusio/quarkus", github_repo: "quarkusio/quarkus"}
links: {official_site: "https://quarkus.io", documentation: "https://quarkus.io/guides/getting-started-tooling", repository: "https://github.com/quarkusio/quarkus", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.0.2"
  lts: null
  tracked_majors:
    - major: '3'
      status: supported
      released_at: '2023-08-23'
    - major: '4'
      status: current
      released_at: '2026-11-25'
fit:
  use_when:
    - {statement: "You build Java microservices for Kubernetes/serverless and need fast startup and small memory footprints.", evidence_ids: ["ev-002"]}
    - {statement: "You want CDI/DI, REST, and observability extensions with optional GraalVM native images.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You run small long-lived JVM services where Spring Boot simplicity matters more than startup time.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot operate native-image builds or extension-based programming models.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Quarkus trades build/native complexity for startup and footprint; classic JVM Quarkus avoids native cost.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:spring-boot", relation: "alternative_to", status: "conditional", conditions: "Spring Boot optimizes developer simplicity on the JVM; Quarkus optimizes cloud-native startup/footprint.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Quarkus applications are Java (JVM) applications using Quarkus extensions.", evidence_ids: ["ev-002"]}
  - target_id: "tech:graalvm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Quarkus native executables are produced with GraalVM native-image tooling."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Keep Quarkus platform/extensions patched, expose management endpoints only to trusted networks, and audit with dependency scanning."
evidence:
  - {id: "ev-001", claim: "Quarkus is distributed under the Apache-2.0 License in the quarkusio/quarkus repository on GitHub.", source_url: "https://github.com/quarkusio/quarkus/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Quarkus getting-started/tooling guides cover creating apps, extensions, dev mode, and native builds.", source_url: "https://quarkus.io/guides/getting-started-tooling", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official quarkusio/quarkus release 4.0.2 confirms latest stable version 4.0.2.", source_url: "https://github.com/quarkusio/quarkus/releases/tag/4.0.2", source_tier: "tier1_official_primary", version_scope: "4.0.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official quarkusio/quarkus releases page publishes the Quarkus release history used for tracked majors."
    source_url: "https://github.com/quarkusio/quarkus/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official quarkusio/quarkus releases page lists versioned Quarkus releases."
    source_url: "https://github.com/quarkusio/quarkus/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Quarkus guide describes producing native executables with GraalVM."
    source_url: "https://quarkus.io/guides/building-native-image"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable platform version was not verified in this revision; check the official Quarkus releases."
  - "Exact LTS/support policy for the adopted platform release was not pinned in this revision."
spec:
  domain: "http_api_cloud_native"
  primary_languages: ["Java"]
  rendering_or_execution_model: "JVM or GraalVM native HTTP server with CDI extensions and build-time augmentation"
  install_command: "quarkus create app org.example:my-app"
  routing_model: "jax_rs_annotation_routing"
  deployment_targets: ["jvm", "graalvm_native", "kubernetes", "containers"]
  built_in_capabilities: ["rest", "cdi_di", "dev_mode_live_reload", "observability_extensions", "native_image"]
  starter_cli: "quarkus create app"
---

# Quarkus

## Overview
Quarkus is a Kubernetes-native Java framework that shifts work to build time. Extensions wire CDI, REST, messaging, and observability, and applications can run on the JVM or compile to GraalVM native images for fast startup and low memory.

## When to use
- Java microservices on Kubernetes or serverless where startup/footprint matter.
- Teams wanting extension-based integrations with dev-mode live reload.

## When to avoid
- Simple long-lived JVM services where lighter frameworks suffice.
- Teams unwilling to operate native-image builds.

## Installation and setup
Install the Quarkus CLI (e.g. via SDKMAN or Homebrew), then scaffold:

```bash
quarkus create app org.example:my-app
```

## Configuration and usage
A Quarkus REST resource:

```java
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;

@Path("/hello")
public class HelloResource {
    @GET
    public String hello() {
        return "Hello from Quarkus";
    }
}
```

## Limitations and trade-offs
- Quarkus trades build/native complexity for startup and footprint; classic JVM Quarkus avoids native cost.
- Native-image builds add toolchain and reflection-configuration complexity.
- Extension model and platform upgrades require deliberate testing.

## Security and trust
- Keep Quarkus platform/extensions patched, expose management endpoints only to trusted networks, and audit with dependency scanning.
- Do not expose /q/management endpoints publicly; keep platform artifacts patched.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Quarkus releases frequently on a platform version train; check the platform release notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Quarkus is distributed under the Apache-2.0 License in the quarkusio/quarkus repository on GitHub. | https://github.com/quarkusio/quarkus/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Quarkus getting-started/tooling guides cover creating apps, extensions, dev mode, and native builds. | https://quarkus.io/guides/getting-started-tooling | 2026-12-11 |

**Unknowns:** Exact latest stable platform version was not verified in this revision; check the official Quarkus releases. Exact LTS/support policy for the adopted platform release was not pinned in this revision.
