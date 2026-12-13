---
schema_version: "2.0.0"
id: "tech:play-framework"
record_revision: 1
kind: "framework"
name: "Play Framework"
aliases: ["Play"]
summary: "High-productivity Java and Scala web framework based on a lightweight, stateless, reactive architecture built on Pekko."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "java", "fullstack", "http-framework", "ssr"]
maintainer: {name: "Play Framework contributors", type: "community", url: "https://www.playframework.com"}
external_ids: {github_repo: "playframework/playframework"}
links: {official_site: "https://www.playframework.com", documentation: "https://www.playframework.com/documentation", repository: "https://github.com/playframework/playframework", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Scala"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.12"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2017-07-17"
    - major: '3'
      status: current
      released_at: "2023-11-06"
fit:
  use_when:
    - {statement: "You build stateless JVM web apps or APIs in Java/Scala and want predictable, minimal resource consumption and reactive streaming.", evidence_ids: ["ev-002"]}
    - {statement: "You need Play's routes file, templates, JSON/WebSocket support, and hot-reload development loop.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is centered on Spring Boot conventions and enterprise Spring integrations rather than Play's model.", evidence_ids: ["ev-002"]}
    - {statement: "You need a batteries-included admin/back-office stack rather than a lean web framework.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Play scales predictably with a stateless reactive model, but teams must learn its routes/templates/DI conventions and Pekko streaming.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "works_with", status: "verified", conditions: "Play applications are written in Java or Scala on the JVM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:scala", relation: "works_with", status: "verified", conditions: "Play is a Java and Scala framework with first-class Scala APIs and templates.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "alternative_to", status: "conditional", conditions: "Spring Boot favours Spring configuration conventions; Play favours stateless routes, templates, and reactive streaming.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Play apps are JVM network services; configure secrets per environment, validate Play form/JSON parsers, and patch Play/Pekko dependencies."
evidence:
  - {id: "ev-001", claim: "Play Framework is distributed under the Apache License 2.0 in the playframework/playframework repository on GitHub.", source_url: "https://github.com/playframework/playframework/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Play documentation describes Play as a high-productivity Java and Scala framework with a lightweight, stateless, reactive architecture based on Pekko.", source_url: "https://www.playframework.com/documentation", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms playframework/playframework latest stable version 3.0.12 (accessed 2026-12-12).","source_url":"https://github.com/playframework/playframework/releases/tag/3.0.12","source_tier":"tier2_registry_advisory","version_scope":"3.0.12","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:play-framework: versions.tracked_majors (source: https://github.com/playframework/playframework/releases).'
    source_url: https://github.com/playframework/playframework/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Play releases."
  - "Play 2.9 versus 3.0 (Akka to Pekko) migration specifics per app were not pinned in this revision."
spec:
  domain: "fullstack_web"
  primary_languages: ["Java", "Scala"]
  rendering_or_execution_model: "JVM reactive HTTP server (Netty) with templates and streaming"
  install_command: "sbt new playframework/play-java-starter"
  routing_model: "routes_file"
  deployment_targets: ["jvm", "docker", "cloud"]
  built_in_capabilities: ["routing", "templates", "json", "websockets", "streaming"]
  starter_cli: "sbt new playframework/play-java-starter"
---

# Play Framework

## Overview
Play Framework is a high-productivity Java and Scala web application framework. It is based on a lightweight, stateless, web-friendly architecture with predictable resource consumption thanks to its reactive model on Pekko Streams, plus a routes file, templates, JSON, and WebSocket support.

## When to use
- Stateless JVM web apps/APIs needing reactive streaming and minimal thread overhead.
- Java/Scala teams wanting Play routes/templates and a fast development loop.

## When to avoid
- Spring-centric enterprises standardised on Spring Boot starters and configuration.
- Non-JVM stacks where introducing Java/Scala adds a separate runtime.

## Installation and setup
Scaffold a Play Java application with sbt:
```bash
sbt new playframework/play-java-starter my-app
cd my-app
sbt run
```

## Configuration and usage
Declare a route in conf/routes and implement it in a controller:
```java
// conf/routes
GET  /health  controllers.HealthController.index()

// app/controllers/HealthController.java
package controllers;
import play.mvc.*;
public class HealthController extends Controller {
  public Result index() { return ok("{\"ok\":true}").as("application/json"); }
}
```

## Limitations and trade-offs
- Play conventions (routes compile, templates, Guice/Akka plumbing) are a distinct learning curve from Spring.
- Reactive streaming demands non-blocking discipline throughout the stack.
- Play 3 moved from Akka to Pekko; upgrade guides must be followed.

## Security and trust
- Play apps are JVM network services; configure secrets per environment, validate Play form/JSON parsers, and patch Play/Pekko dependencies.
- Set per-environment secrets with Play config, enable HTTPS/CSRF filters, and patch Play/Pekko.
- License claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Play versions semantically; 3.x is the Pekko line and 2.9 the Akka-licensed transition line, so pin your major deliberately.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Play Framework is distributed under the Apache License 2.0 in the playframework/playframework repository on GitHub. | https://github.com/playframework/playframework/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Play documentation describes Play as a high-productivity Java and Scala framework with a lightweight, stateless, reactive architecture based on Pekko. | https://www.playframework.com/documentation | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Play releases. Play 2.9 versus 3.0 (Akka to Pekko) migration specifics per app were not pinned in this revision.
