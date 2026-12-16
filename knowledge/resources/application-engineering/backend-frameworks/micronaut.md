---
schema_version: 2.0.0
id: tech:micronaut
record_revision: 3
kind: framework
name: Micronaut
aliases:
  - Micronaut Framework
summary: JVM framework for microservices and serverless functions using compile-time dependency injection and AOT-friendly processing for fast, low-memory apps.
primary_category: application-engineering
subcategory: backend-frameworks
tags:
  - open-source
  - java
  - http-framework
  - api-first
  - serverless
  - performance
maintainer:
  name: Micronaut Foundation
  type: foundation
  url: https://micronaut.io
external_ids:
  github_repo: micronaut-projects/micronaut-core
links:
  official_site: https://micronaut.io
  documentation: https://docs.micronaut.io/latest/guide/
  repository: https://github.com/micronaut-projects/micronaut-core
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 licensed open-source project.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Java
  - Kotlin
  - Groovy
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
  latest_stable: 5.3.1
  lts: null
  tracked_majors:
    - major: '5'
      status: current
      released_at: '2026-12-11'
fit:
  use_when:
    - statement: You build JVM microservices/functions and want compile-time DI with fast startup and low memory.
      evidence_ids:
        - ev-002
    - statement: You deploy to serverless or containers where reflection-free AOT processing helps.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You prefer runtime-proxy frameworks such as Spring and dislike compile-time processing constraints.
      evidence_ids:
        - ev-002
    - statement: Your app is a large monolith where Micronaut microservice ergonomics add little.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Micronaut compile-time DI cuts startup/memory, but annotation processing shapes how code must be written.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:spring-boot
    relation: alternative_to
    status: conditional
    conditions: Spring Boot uses runtime DI/proxies; Micronaut uses compile-time DI optimized for cloud/serverless.
    evidence_ids:
      - ev-002
  - target_id: tech:java
    relation: works_with
    status: verified
    conditions: Micronaut applications run on the JVM in Java, Kotlin, or Groovy.
    evidence_ids:
      - ev-002
  - target_id: tech:kotlin
    relation: works_with
    status: verified
    conditions: Micronaut supports Kotlin applications with compile-time processing.
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: Maven
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Validate controllers with Micronaut validation, protect sensitive endpoints, and keep platform dependencies patched.
evidence:
  - id: ev-001
    claim: Micronaut is distributed under the Apache-2.0 License in the micronaut-projects/micronaut-core repository on GitHub.
    source_url: https://github.com/micronaut-projects/micronaut-core/blob/HEAD/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Micronaut documentation covers the guide, HTTP server, DI, and configuration.
    source_url: https://docs.micronaut.io/latest/guide/
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: 'Latest stable version 5.3.1 confirmed via Maven Central io.micronaut:micronaut-core-bom page: artifact version 5.3.1, POM sets micronaut.core.version 5.3.1. (accessed 2026-12-12).'
    source_url: https://central.sonatype.com/artifact/io.micronaut/micronaut-core-bom
    source_tier: tier2_registry_advisory
    version_scope: 5.3.1
    observed_at: '2026-12-12'
unknowns:
  - Exact latest stable patch version was not verified in this revision; check the official Micronaut releases.
spec:
  domain: http_api_cloud_native
  primary_languages:
    - Java
    - Kotlin
    - Groovy
  rendering_or_execution_model: JVM HTTP server (Netty) with compile-time DI and AOT optimization
  install_command: mn create-app com.example:app --build=gradle
  routing_model: annotation_controller_routing
  deployment_targets:
    - jvm
    - serverless
    - containers
    - cloud
  built_in_capabilities:
    - compile_time_di
    - http_server
    - configuration
    - serverless_support
  starter_cli: mn create-app
---

# Micronaut

## Overview
Micronaut is a modern, JVM-based framework for building microservices and serverless applications. It performs dependency injection and configuration at compile time instead of with runtime reflection, enabling fast startup and low memory use.

## When to use
- JVM microservices and functions needing fast startup and small footprints.
- Serverless deployments where compile-time processing pays off.

## When to avoid
- Spring-standardized codebases that rely on runtime proxies/reflection.
- Large monoliths with no cloud-native constraint.

## Installation and setup
Install Micronaut Launch/CLI, then scaffold:

```bash
mn create-app com.example:app --build=gradle
```

## Configuration and usage
A Micronaut controller:

```java
import io.micronaut.http.annotation.Controller;
import io.micronaut.http.annotation.Get;

@Controller("/hello")
public class HelloController {
    @Get
    String hello() {
        return "Hello from Micronaut";
    }
}
```

## Limitations and trade-offs
- Micronaut compile-time DI cuts startup/memory, but annotation processing shapes how code must be written.
- Compile-time processing imposes constraints versus runtime DI frameworks.
- Ecosystem and examples are smaller than Spring.

## Security and trust
- Validate controllers with Micronaut validation, protect sensitive endpoints, and keep platform dependencies patched.
- Use Micronaut Security/validation for inputs and keep dependencies patched.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Micronaut versions semantically; check migration guides on majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Micronaut is distributed under the Apache-2.0 License in the micronaut-projects/micronaut-core repository on GitHub. | https://github.com/micronaut-projects/micronaut-core/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Micronaut documentation covers the guide, HTTP server, DI, and configuration. | https://docs.micronaut.io/latest/guide/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Micronaut releases.
