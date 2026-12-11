---
schema_version: 2.0.0
id: tech:spring-boot
record_revision: 1
kind: framework
name: Spring Boot
aliases:
- springboot
- spring-boot-starter
summary: Production-ready Java framework on Spring with auto-configuration, embedded servers, starters, metrics, and health checks for JVM services.
primary_category: application-engineering
subcategory: backend-frameworks
tags:
- open-source
- java
- http-framework
- api-first
maintainer:
  name: Spring Projects (Broadcom)
  type: company
  url: https://spring.io/projects/spring-boot
external_ids:
  purl: pkg:maven/org.springframework.boot/spring-boot-starter-parent
  github_repo: spring-projects/spring-boot
  context7_id: /spring-projects/spring-boot
links:
  official_site: https://spring.io/projects/spring-boot
  documentation: https://spring.io/guides/gs/spring-boot/
  repository: https://github.com/spring-projects/spring-boot
  changelog: https://github.com/spring-projects/spring-boot/releases
  security_advisories: https://github.com/spring-projects/spring-boot/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source framework; commercial support is optional and separate.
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
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by Spring Projects; v4.2.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 4.2.0
  lts: null
  tracked_majors:
  - major: '4'
    status: current
    released_at: '2026-11-19'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: 'You build a JVM HTTP service and want opinionated production defaults: embedded server, config binding, health, and metrics.'
    evidence_ids:
    - ev-002
  - statement: Your organization already standardizes on Spring/Java and needs deep integration with enterprise infrastructure.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want a tiny Go or edge-native service where JVM startup and memory footprint are unacceptable.
    evidence_ids:
    - ev-002
  - statement: You are building a pure frontend or non-JVM stack; Spring Boot adds a runtime you will not use.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Fastest path to a production JVM service, at the cost of framework magic, slower cold starts, and a large dependency surface to audit.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:postgresql
  relation: works_with
  source_version_range: '>=4.2'
  target_version_range: null
  conditions: Spring Boot services commonly use PostgreSQL through Spring Data JPA/JDBC starters.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:opentelemetry
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Spring Boot applications are commonly instrumented with OpenTelemetry through Micrometer/runtime instrumentation.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:fastapi
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: FastAPI is the Python alternative when a lighter async API runtime fits better than a JVM service.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: Maven
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: Spring Boot loads configuration from environment and files; keep secrets out of application.yml repositories, use environment variables, and review starter dependencies for transitive CVEs.
evidence:
- id: ev-001
  claim: Spring Boot v4.2.0 is published by Spring Projects on GitHub under the Apache-2.0 License.
  source_url: https://github.com/spring-projects/spring-boot/releases/tag/v4.2.0
  source_tier: tier1_official_primary
  version_scope: 4.2.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Spring Boot provides production-ready defaults, embedded servers, and auto-configuration for building Spring applications.
  source_url: https://spring.io/projects/spring-boot
  source_tier: tier1_official_primary
  version_scope: 4.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The official Spring Boot getting-started guide shows a parent POM, a @SpringBootApplication class, and running the embedded server.
  source_url: https://spring.io/guides/gs/spring-boot/
  source_tier: tier1_official_primary
  version_scope: 4.x
  observed_at: '2026-12-11'
unknowns:
- The Java baseline required by Spring Boot 4.2.0 should be confirmed in the release notes before selecting a JDK for CI and containers.
spec:
  domain: jvm_http_backend
  primary_languages:
  - Java
  - Kotlin
  rendering_or_execution_model: Spring MVC/WebFlux on an embedded servlet or reactive server with starter-based auto-configuration
  install_command: mvn install (declare parent org.springframework.boot:spring-boot-starter-parent:4.2.0)
  routing_model: annotation_controller_routing
  deployment_targets:
  - linux
  - macos
  - windows
  - containers
  - cloud
  built_in_capabilities:
  - auto_configuration
  - embedded_server
  - actuator_health_metrics
  - dependency_injection
  - configuration_binding
  - starter_dependencies
  starter_cli: Spring Initializr (start.spring.io)
---


# Spring Boot

## Overview
Spring Boot is the Apache-2.0 production framework built on Spring for the JVM. Starter dependencies, auto-configuration, and an embedded web server turn a plain main class into a deployable HTTP service with actuator endpoints for health and metrics, externalized configuration, and dependency injection throughout.

## When to use
- Java/Kotlin REST or RPC services that need production defaults (health, metrics, config) without assembling the stack by hand.
- Enterprise backends integrating with existing Spring ecosystem investments and JVM hiring pools.
- Containerized services where a single fat-jar or layered image simplifies deployment.

## When to avoid
- Serverless/edge or tiny Go services where JVM cold start and memory use dominate the budget.
- Teams unwilling to debug auto-configuration conditions when behavior is implicit.

## Installation and setup
Declare the pinned Spring Boot parent in Maven (or the equivalent Gradle BOM), add web and actuator starters, then run:

```bash
# pom.xml: <parent> org.springframework.boot:spring-boot-starter-parent 4.2.0 </parent>
mvn spring-boot:run
```

## Configuration and usage
A minimal REST service needs only a main class and a controller:

```java
package com.example.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
public class ApiApplication {
  public static void main(String[] args) { SpringApplication.run(ApiApplication.class, args); }

  @RestController
  static class HealthController {
    @GetMapping("/health")
    String health() { return "ok"; }
  }
}
```
Environment-driven configuration (`application.yml`); keep secrets in environment variables, not the repo:
```yaml
server:
  port: ${PORT:8080}
spring:
  datasource:
    url: jdbc:postgresql://${DB_HOST:localhost}:5432/app
management:
  endpoints:
    web:
      exposure:
        include: health,metrics
```

## Limitations and trade-offs
- Auto-configuration is powerful until it is surprising: use condition-evaluation debug output when a bean is missing or doubled.
- Fat dependencies increase image size and startup time versus Go/Rust services.
- Actuator endpoints expose operational data; expose only the endpoints you need and protect them at the network layer.

## Security and trust
- Never commit production secrets to `application.yml`; bind them from the environment or a secret manager.
- Pin the parent POM version and run dependency vulnerability scans; Spring starters pull a large transitive graph.

## Version notes
- `v4.2.0` is the latest verified stable release as of 2026-12-11 (published 2026-11-19).
- Upgrade through the Spring Boot major line deliberately: configuration property and starter changes accumulate between majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Spring Boot v4.2.0 is published by Spring Projects on GitHub under the Apache-2.0 License. | https://github.com/spring-projects/spring-boot/releases/tag/v4.2.0 | 2026-12-11 |
| `ev-002` | Spring Boot provides production-ready defaults, embedded servers, and auto-configuration for building Spring applications. | https://spring.io/projects/spring-boot | 2026-12-11 |
| `ev-003` | The official Spring Boot getting-started guide shows a parent POM, a @SpringBootApplication class, and running the embedded server. | https://spring.io/guides/gs/spring-boot/ | 2026-12-11 |

**Unknowns:** The Java baseline required by Spring Boot 4.2.0 should be confirmed in the release notes before selecting a JDK for CI and containers.
