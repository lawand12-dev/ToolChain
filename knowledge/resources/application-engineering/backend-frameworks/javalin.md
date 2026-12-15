---
schema_version: "2.0.0"
id: "tech:javalin"
record_revision: 2
kind: "framework"
name: "Javalin"
aliases: ["Javalin Framework"]
summary: "Lightweight Java and Kotlin web framework providing a simple HTTP API with routing, handlers, and Jetty-based server runtime for small services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "routing", "api-first"]
maintainer: {name: "Javalin Contributors", type: "community", url: "https://javalin.io"}
external_ids: {github_repo: "javalin/javalin"}
links: {official_site: "https://javalin.io", documentation: "https://javalin.io/documentation", repository: "https://github.com/javalin/javalin", changelog: null, pricing: null, security_advisories: null}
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
languages: ["Java", "Kotlin"]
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
  latest_stable: 7.3.0
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: "2026-11-23"
fit:
  use_when:
    - {statement: "You need a small Java/Kotlin HTTP service or API with a simple routing/handler API and minimal boilerplate.", evidence_ids: ["ev-002"]}
    - {statement: "You want an embeddable Jetty-based server you configure in code without a full Spring-style application framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Spring Boot starters, DI conventions, data access, and a large integration ecosystem out of the box.", evidence_ids: ["ev-002"]}
    - {statement: "Your service is a large multi-module platform where framework conventions and tooling matter more than minimal API surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Javalin keeps small JVM services concise, but persistence, DI, and structure are assembled by the application team.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Javalin applications are JVM applications (Java or Kotlin) using Javalin dependencies.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "alternative_to", status: "conditional", conditions: "Spring Boot is an opinionated full framework; Javalin is a minimal embeddable web framework for small services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:micronaut", relation: "alternative_to", status: "conditional", conditions: "Micronaut is a compile-time DI/cloud-native framework; Javalin favours a simple code-first HTTP API.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Keep Javalin and Jetty dependencies patched, validate all inputs in handlers, set secure headers/cookies, and scan dependencies."
evidence:
  - {id: "ev-001", claim: "Javalin is distributed under the Apache-2.0 License in the javalin/javalin repository on GitHub.", source_url: "https://github.com/javalin/javalin", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Javalin documentation covers getting started, routing, handlers, context objects, configuration, and deployment.", source_url: "https://javalin.io/documentation", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official javalin/javalin GitHub release javalin-parent-7.3.0 confirms latest stable version 7.3.0 published 2026-11-23 (accessed 2026-12-15)."
    source_url: "https://github.com/javalin/javalin/releases/tag/javalin-parent-7.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "7.3.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Javalin version was not verified in this revision; check the official Javalin releases."
  - "Exact Jetty version bundled by the adopted Javalin release was not pinned in this revision."
spec:
  domain: "http_api_small_services"
  primary_languages: ["Java", "Kotlin"]
  rendering_or_execution_model: "Embedded Jetty HTTP server with code-first routing and handler functions (JSON/templates as configured)"
  install_command: "Add the io.javalin:javalin dependency via Maven or Gradle (see body)"
  routing_model: "code_first_path_handlers"
  deployment_targets: ["jvm", "jetty_embedded", "containers", "cloud"]
  built_in_capabilities: ["routing", "handlers", "json_support", "websocket_support", "static_files"]
  starter_cli: null
---

# Javalin
## Overview
Javalin is a lightweight web framework for Java and Kotlin.
It starts an embedded Jetty server and exposes a small code-first API for routes and handlers, with JSON support and configuration in code.
It targets small services and APIs rather than full application platforms.
## When to use
- Small Java/Kotlin HTTP services or APIs with minimal boilerplate.
- Embedded web servers configured entirely in code without a large framework.
## When to avoid
- Products needing Spring Boot starters, DI, data, and ecosystem integrations by default.
- Large platforms where framework conventions and tooling outweigh a minimal surface.
## Installation and setup
Add Javalin to your Maven `pom.xml` (or Gradle equivalent):

```xml
<dependency>
  <groupId>io.javalin</groupId>
  <artifactId>javalin</artifactId>
  <version>[pin a current Javalin version]</version>
</dependency>
```
## Configuration and usage
A minimal Javalin application:

```java
import io.javalin.Javalin;
import java.util.Map;

var app = Javalin.create()
    .get("/health", ctx -> ctx.json(Map.of("ok", true)));
app.start(7070);
```
## Limitations and trade-offs
- Persistence, dependency injection, and project structure are application choices.
- Jetty embedding means server tuning and upgrades are your responsibility.
- Minimal API surface means less framework guidance for large codebases.
## Security and trust
- Patch Javalin/Jetty dependencies, validate inputs in handlers, and set secure headers.
- Do not expose unnecessary endpoints; terminate production traffic over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Javalin major releases track Jetty/Java upgrades; check release notes before adopting.
- Exact latest-stable versions are in Unknowns; pin Javalin and its server deps together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Javalin is distributed under the Apache-2.0 License in the javalin/javalin repository on GitHub. | https://github.com/javalin/javalin | 2026-12-11 |
| `ev-002` | Official Javalin documentation covers getting started, routing, handlers, context objects, configuration, and deployment. | https://javalin.io/documentation | 2026-12-11 |

**Unknowns:** Exact latest stable Javalin version was not verified in this revision; check the official Javalin releases. Exact Jetty version bundled by the adopted Javalin release was not pinned in this revision.
