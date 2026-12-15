---
schema_version: "2.0.0"
id: "tech:undertow"
record_revision: 2
kind: "developer_tool"
name: "Undertow"
aliases: []
summary: "Apache-2.0 modular non-blocking HTTP server and servlet container for the JVM, composed from handler chains and best known as the web server inside WildFly."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "self-hosted", "runtime", "performance"]
maintainer: {name: "Undertow project contributors", type: "community", url: "https://undertow.io"}
external_ids: {github_repo: "undertow-io/undertow"}
links: {official_site: "https://undertow.io/", documentation: "https://undertow.io/documentation.html", repository: "https://github.com/undertow-io/undertow", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server free to run, embedded or standalone; hosting infrastructure and commercial support are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Undertow runs standalone/embedded and as WildFly's web subsystem; exact latest stable release is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.4.Final"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "A JVM service needs a minimal non-blocking handler chain or an embedded servlet container without a heavy standalone server.", evidence_ids: ["ev-002"]}
    - {statement: "You are deploying on WildFly and need to understand or tune the Undertow web subsystem that serves its web applications.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a batteries-included framework with routing, DI, and starters, or a standalone server product with its own admin distribution.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fine-grained, composable handlers and WildFly lineage, traded against programming the server model yourself outside WildFly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", conditions: "Undertow is a JVM HTTP server/servlet container; applications using it run on a supported JDK.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "works_with", conditions: "Spring Boot can embed Undertow as its web server instead of the default; standalone Undertow remains a handler-level server library.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:tomcat"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Undertow is a modular non-blocking server and servlet container, while Tomcat is a full Jakarta EE servlet container with its own threading model."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
security:
  execution_model: "network_service"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_service", "network_socket", "tls_private_key_access"]
  trust_notes: "Patch Undertow dependencies, treat handler/servlet code as production code on the request path, and restrict listeners and TLS keys to the app account."
evidence:
  - {id: "ev-001", claim: "The undertow-io/undertow repository LICENSE.txt is the Apache License, Version 2.0 text.", source_url: "https://github.com/undertow-io/undertow/blob/main/LICENSE.txt", source_tier: tier1_official_primary, version_scope: "main", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Undertow site describes a modular, composition-based architecture from a minimal non-blocking handler chain to a full Jakarta Servlet container.", source_url: "https://undertow.io/", source_tier: tier1_official_primary, version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official undertow-io/undertow release 2.4.4.Final confirms Undertow latest stable version 2.4.4.Final.", source_url: "https://github.com/undertow-io/undertow/releases/tag/2.4.4.Final", source_tier: "tier1_official_primary", version_scope: "2.4.4.Final", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Apache Tomcat site presents Tomcat as an open-source implementation of Jakarta EE web technologies.", source_url: "https://tomcat.apache.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable Undertow release and its servlet/JDK baseline are not pinned here; check the adopted line's official documentation."
  - "WildFly subsystem defaults, clustering, and servlet settings depend on the WildFly release paired with Undertow and were not pinned here."
spec:
  interface: "daemon"
  install_methods: ["Maven/Gradle embedded dependencies", "embedded via WildFly's web subsystem", "OS/container application images"]
  primary_workflows: ["compose non-blocking HTTP handler chains in code", "embed a servlet container in a JVM application", "serve as the web subsystem inside WildFly"]
  config_files: ["WildFly undertow subsystem configuration (when run in WildFly)", "programmatic server configuration (standalone/embedded)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Undertow

## Overview
Undertow is the Apache-2.0 modular, non-blocking HTTP server and servlet container for the JVM. Rather than a single fixed server product, it composes handlers (including a servlet stack) in code — which is also why it is the web server subsystem inside WildFly, giving WildFly deployments an Undertow lineage you tune through the WildFly configuration.

## When to use
- A JVM service needs a minimal non-blocking handler chain or an embedded servlet container without a heavy standalone server.
- You are deploying on WildFly and need to understand or tune the Undertow web subsystem that serves its web applications.

## When to avoid
- You want a batteries-included framework with routing, DI, and starters, or a standalone server product with its own admin distribution.

## Installation and setup
Add Undertow via Maven/Gradle for the adopted line, or consume it through WildFly:

```xml
<dependency>
  <groupId>io.undertow</groupId>
  <artifactId>undertow-core</artifactId>
  <version>[pin a current Undertow version]</version>
</dependency>
```

## Configuration and usage
Minimal standalone handler server (servlet deployments use the servlet extension instead):

```java
Undertow server = Undertow.builder()
    .addHttpListener(8080, "0.0.0.0")
    .setHandler(exchange -> exchange.getResponseHeaders()
        .put(Headers.CONTENT_TYPE, "application/json"))
    .build();
server.start();
```

## Limitations and trade-offs
- Standalone Undertow is a server toolkit: routing conventions, DI, and lifecycle packaging are yours to assemble.
- In WildFly, behaviour is governed by the server's subsystem model, so tuning means learning WildFly configuration, not standalone flags.

## Security and trust
- Patch Undertow and its dependencies, and treat handlers/filters as production code on the request path.
- Restrict listeners and TLS keys to the application account, validate untrusted input, and scope file/JDBC permissions narrowly.

## Version notes
- Exact latest stable Undertow release is not pinned (`versions.latest_stable: null`); pin Undertow to the servlet/JDK line — and, in WildFly, to that WildFly release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The undertow-io/undertow LICENSE.txt is the Apache License, Version 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Undertow describes a modular architecture from a minimal non-blocking handler chain to a full Jakarta Servlet container. | undertow.io | 2026-12-11 |

**Unknowns:** Exact latest stable Undertow release and its servlet/JDK baseline are not pinned here; check the adopted line's official documentation. WildFly subsystem defaults depend on the paired WildFly release and were not pinned here.
