---
schema_version: 2.0.0
id: tech:sparkjava
record_revision: 3
kind: framework
name: Spark Java
aliases:
  - Spark Framework
  - SparkJava
summary: Lightweight Java web framework providing route definitions and an embedded server for small web applications and REST APIs with minimal code.
primary_category: application-engineering
subcategory: backend-frameworks
tags:
  - open-source
  - java
  - http-framework
  - routing
maintainer:
  name: Spark Java Contributors
  type: community
  url: https://sparkjava.com
external_ids:
  github_repo: perwendel/spark
links:
  official_site: https://sparkjava.com
  documentation: https://sparkjava.com/documentation
  repository: https://github.com/perwendel/spark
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
software_status:
  state: maintenance
  replaced_by: null
  note: 'Spark Java is in maintenance mode: expect fixes and compatibility care rather than new feature development.'
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 2.9.4
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You maintain or need a very small Java web application/API defined by simple route lambdas on an embedded server.
      evidence_ids:
        - ev-002
    - statement: You accept maintenance-mode status and will pin versions and monitor upstream before adopting for new services.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You are starting a long-lived new Java platform and need active feature development and a large ecosystem.
      evidence_ids:
        - ev-002
    - statement: You need Spring Boot starters, DI, data, and security integrations as first-class framework capabilities.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Spark's tiny API is fast to learn, traded against maintenance-mode status and limited framework surface.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:java
    relation: requires
    status: verified
    conditions: Spark Java applications are JVM applications using Spark dependencies.
    evidence_ids:
      - ev-002
  - target_id: tech:spring-boot
    relation: alternative_to
    status: conditional
    conditions: Spring Boot is an actively developed opinionated framework; Spark is a minimal route-based framework now in maintenance.
    evidence_ids:
      - ev-002
  - target_id: tech:micronaut
    relation: alternative_to
    status: conditional
    conditions: Micronaut provides compile-time DI and cloud-native features; Spark provides only route definitions and an embedded server.
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: Maven
  openssf_scorecard: null
  permissions_required:
    - network_socket
  trust_notes: Because Spark is in maintenance, pin versions, scan dependencies (including its embedded server), validate inputs, and plan migration paths.
evidence:
  - id: ev-001
    claim: Spark Java is distributed under the Apache-2.0 License in the perwendel/spark repository on GitHub.
    source_url: https://github.com/perwendel/spark
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Spark Java documentation covers route definitions, filters, an embedded server, and using Spark with Maven/Gradle.
    source_url: https://sparkjava.com/documentation
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: 'Latest stable version 2.9.4 confirmed via Maven Central metadata for com.sparkjava:spark-core: <release>2.9.4</release> (GitHub tags stop at 2.9.3). (accessed 2026-12-12).'
    source_url: https://central.sonatype.com/artifact/com.sparkjava/spark-core
    source_tier: tier2_registry_advisory
    version_scope: 2.9.4
    observed_at: '2026-12-12'
unknowns:
  - Exact latest stable Spark Java version and maintenance release cadence were not verified in this revision; check the official Spark releases.
  - Exact embedded-server (Jetty) version for the adopted Spark release was not pinned in this revision.
spec:
  domain: http_api_small_web_apps
  primary_languages:
    - Java
    - Kotlin
  rendering_or_execution_model: Embedded HTTP server (Jetty) with route-definition lambdas for requests and responses
  install_command: Add the com.sparkjava:spark-core dependency via Maven or Gradle (see body)
  routing_model: route_definitions_with_filters
  deployment_targets:
    - jvm
    - embedded_jetty
    - containers
    - cloud
  built_in_capabilities:
    - routing
    - filters
    - embedded_server
    - static_files
  starter_cli: null
---

# Spark Java
## Overview
Spark Java is a lightweight Java web framework based on route definitions.
Applications declare routes and filters in code and run on an embedded server, keeping the API surface very small.
The project is in maintenance mode, so new adoption should weigh longevity honestly.
## When to use
- Small Java web apps or APIs expressed as simple route definitions.
- Existing Spark services being maintained with pinned, scanned dependencies.
## When to avoid
- New long-lived platforms needing active feature development or a broad ecosystem.
- Apps requiring DI, data access, and security starters as framework features.
## Installation and setup
Add Spark to your Maven `pom.xml` (or Gradle equivalent):

```xml
<dependency>
  <groupId>com.sparkjava</groupId>
  <artifactId>spark-core</artifactId>
  <version>[pin a Spark version]</version>
</dependency>
```
## Configuration and usage
A minimal Spark route application:

```java
import static spark.Spark.*;

get("/health", (request, response) -> {
    response.type("application/json");
    return "{\"ok\":true}";
});
```
## Limitations and trade-offs
- Maintenance-mode status limits expected feature work and ecosystem growth.
- Only routing and an embedded server are provided; everything else is assembled.
- Embedded server upgrades are tied to Spark releases, so scan and plan carefully.
## Security and trust
- Pin versions, scan all transitive dependencies, and validate every input.
- Keep the embedded server patched via Spark releases or plan a migration.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Spark is in maintenance; check official releases for fixes rather than new features.
- Exact latest-stable versions are in Unknowns; pin Spark, Jetty, and JDK together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Spark Java is distributed under the Apache-2.0 License in the perwendel/spark repository on GitHub. | https://github.com/perwendel/spark | 2026-12-11 |
| `ev-002` | Official Spark Java documentation covers route definitions, filters, an embedded server, and using Spark with Maven/Gradle. | https://sparkjava.com/documentation | 2026-12-11 |

**Unknowns:** Exact latest stable Spark Java version and maintenance release cadence were not verified in this revision; check the official Spark releases. Exact embedded-server (Jetty) version for the adopted Spark release was not pinned in this revision.
