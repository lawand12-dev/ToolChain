---
schema_version: "2.0.0"
id: "tech:vertx"
record_revision: 2
kind: "framework"
name: "Eclipse Vert.x"
aliases: ["Vert.x", "Vertx"]
summary: "Reactive JVM toolkit and HTTP server framework providing event-loop based networking, HTTP clients/servers, and clustered event-bus messaging."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "api-first", "performance", "runtime"]
maintainer: {name: "Eclipse Foundation (Vert.x project)", type: "foundation", url: "https://vertx.io"}
external_ids: {github_repo: "eclipse-vertx/vert.x"}
links: {official_site: "https://vertx.io", documentation: "https://vertx.io/docs/", repository: "https://github.com/eclipse-vertx/vert.x", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0 OR EPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Dual-licensed open-source project under Apache-2.0 OR EPL-2.0."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Vert.x is a toolkit/framework you embed in JVM applications; it is not a standalone application server distribution in recent lines."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 5.2.4
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: "2026-12-09"
fit:
  use_when:
    - {statement: "You build reactive JVM services needing a non-blocking HTTP server/client and event-bus messaging on the event loop.", evidence_ids: ["ev-002"]}
    - {statement: "You want a toolkit you embed via Maven/Gradle dependencies (such as vertx-core) rather than a full application-server platform.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want annotation-driven MVC, DI container, and starters with minimal event-loop programming (Spring Boot-style).", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot reason about non-blocking handlers, context rules, and reactive backpressure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vert.x gives fine-grained reactive control embedded in your JVM app, traded against framework conventions other Java stacks provide.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Vert.x applications are JVM applications using Vert.x libraries.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:quarkus", relation: "alternative_to", status: "conditional", conditions: "Quarkus is a framework built for cloud-native Java using Vert.x under the hood; Vert.x alone is the lower-level toolkit.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "alternative_to", status: "conditional", conditions: "Spring Boot provides an opinionated JVM application framework; Vert.x provides reactive building blocks to assemble.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Keep Vert.x dependencies patched, never block the event loop with slow work, validate untrusted input, and audit with dependency scanning."
evidence:
  - {id: "ev-001", claim: "The eclipse-vertx/vert.x LICENSE.md states the program is made available under the Eclipse Public License 2.0 or the Apache Software License 2.0.", source_url: "https://github.com/eclipse-vertx/vert.x/blob/master/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Vert.x site and docs present Vert.x as a toolkit for reactive applications on the JVM, covering HTTP servers/clients and verticles.", source_url: "https://vertx.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official eclipse-vertx/vert.x release 5.2.4 confirms latest stable version 5.2.4 published 2026-12-09."
    source_url: "https://github.com/eclipse-vertx/vert.x/releases/tag/5.2.4"
    source_tier: "tier1_official_primary"
    version_scope: "5.2.4"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Vert.x version was not verified in this revision; check the official Vert.x downloads and releases."
  - "Exact JDK version floor for the adopted Vert.x line was not pinned in this revision."
spec:
  domain: "reactive_http_and_messaging"
  primary_languages: ["Java"]
  rendering_or_execution_model: "Event-loop based non-blocking HTTP server/client with verticles and event bus on the JVM"
  install_command: "Add the io.vertx:vertx-core dependency via Maven or Gradle (see body)"
  routing_model: "handler_chains_and_web_routing"
  deployment_targets: ["jvm", "containers", "kubernetes", "cloud"]
  built_in_capabilities: ["reactive_http_server", "http_client", "event_bus", "verticles", "tcp_file_system"]
  starter_cli: null
---

# Eclipse Vert.x
## Overview
Eclipse Vert.x is a toolkit for building reactive applications on the JVM.
Its core provides a non-blocking event loop, HTTP server and client, TCP and file-system access, and an event bus, deployed as verticles inside your JVM application.
Recent lines embed Vert.x as libraries rather than shipping a standalone distribution.
## When to use
- Reactive JVM services needing non-blocking HTTP and event-driven handlers.
- Applications assembling networking and messaging from toolkit libraries via Maven/Gradle.
## When to avoid
- Apps wanting annotation MVC, DI, and starters rather than handler/event-loop programming.
- Teams unwilling to enforce non-blocking discipline on the event loop.
## Installation and setup
Add the core dependency to your Maven `pom.xml` (or Gradle equivalent):

```xml
<dependency>
  <groupId>io.vertx</groupId>
  <artifactId>vertx-core</artifactId>
  <version>[pin a current 4.x/5.x version]</version>
</dependency>
```
## Configuration and usage
A minimal Vert.x HTTP server verticle:

```java
import io.vertx.core.Future;
import io.vertx.core.VerticleBase;

public class Server extends VerticleBase {
    @Override
    public Future<?> start() {
        return vertx.createHttpServer()
            .requestHandler(req -> req.response()
                .putHeader("content-type", "application/json")
                .end("{\"ok\":true}"))
            .listen(8080);
    }
}
```
## Limitations and trade-offs
- Blocking calls on the event loop stall all handlers sharing that loop.
- Vert.x is a toolkit: routing, DI, and persistence conventions are yours to assemble.
- Reactive debugging and context propagation differ from thread-per-request stacks.
## Security and trust
- Keep Vert.x dependencies patched, validate untrusted input, and scan dependencies.
- Never block the event loop; offload slow or blocking work to worker threads.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Pin vertx-core (and any vertx-web or other modules) to tested versions together.
- Exact latest-stable versions are in Unknowns; check official downloads before adopting a line.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The eclipse-vertx/vert.x LICENSE.md states the program is made available under the Eclipse Public License 2.0 or the Apache Software License 2.0. | https://github.com/eclipse-vertx/vert.x/blob/master/LICENSE.md | 2026-12-11 |
| `ev-002` | Official Vert.x site and docs present Vert.x as a toolkit for reactive applications on the JVM, covering HTTP servers/clients and verticles. | https://vertx.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable Vert.x version was not verified in this revision; check the official Vert.x downloads and releases. Exact JDK version floor for the adopted Vert.x line was not pinned in this revision.
