---
schema_version: "2.0.0"
id: "tech:jetty"
record_revision: 2
kind: "developer_tool"
name: "Eclipse Jetty"
aliases: ["Jetty"]
summary: "Dual-licensed Eclipse Jetty web server and servlet container daemon for embedding scalable HTTP, WebSocket, and servlet handling directly in JVM applications."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "self-hosted", "runtime", "performance"]
maintainer: {name: "Eclipse Foundation (Jetty project)", type: "foundation", url: "https://jetty.org"}
external_ids: {github_repo: "eclipse/jetty-project"}
links: {official_site: "https://jetty.org/", documentation: "https://jetty.org/docs/", repository: "https://github.com/eclipse/jetty-project", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0 OR EPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source Jetty under EPL-2.0 or Apache-2.0 at recipient choice; hosting infrastructure and commercial support are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Jetty is used both as a standalone server distribution and embedded in JVM applications; exact latest stable is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 12.1.16
  lts: null
  tracked_majors: [{"major": "12", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "A JVM application should embed a small, scalable HTTP/servlet/WebSocket server directly in-process instead of deploying a separate container.", evidence_ids: ["ev-002"]}
    - {statement: "You need a standalone servlet container daemon with Jetty's modular server/handlers and HTTP/2 or HTTP/3 support.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a full Jakarta EE application server platform, or a non-Java web stack with no servlet model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Embeddable, fine-grained server/handlers give control and low footprint, traded against assembling application services around Jetty yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", conditions: "Jetty is a JVM web server and servlet container; applications using it run on a supported JDK.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "works_with", conditions: "Spring Boot can embed Jetty instead of its default server; the same application-server choice also ships as a standalone Jetty distribution.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tomcat", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Jetty and Tomcat are both Java servlet containers used as embedded or standalone web servers.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_service", "network_socket", "tls_private_key_access"]
  trust_notes: "Patch Jetty modules aggressively, validate handlers and servlet filters as production code, and restrict listeners/TLS keys to the application account."
evidence:
  - {id: "ev-001", claim: "Jetty documentation states Jetty is freely available under either the Eclipse Public License v2 or the Apache License v2.", source_url: "https://jetty.org/docs/jetty/12/index.html", source_tier: tier1_official_primary, version_scope: "12", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Jetty project presents Jetty as a scalable, memory-efficient web server and servlet container supporting HTTP and WebSocket.", source_url: "https://jetty.org/", source_tier: tier1_official_primary, version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official jetty/jetty.project release jetty-12.1.16 publishes Jetty 12.1.16."
    source_url: "https://github.com/jetty/jetty.project/releases/tag/jetty-12.1.16"
    source_tier: "tier1_official_primary"
    version_scope: "12.1.16"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Jetty release and its servlet/JDK baseline are not pinned here; check the adopted Jetty line's official documentation."
  - "Which Jetty modules a given embedded or standalone deployment enables was not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["official Jetty Home distributions", "Maven/Gradle embedded dependencies", "Docker images", "OS packages"]
  primary_workflows: ["embed an HTTP/servlet server in a JVM application", "run the standalone Jetty server distribution as a daemon", "deploy servlet web applications and WebSocket endpoints"]
  config_files: ["etc/jetty.xml", "start.ini", "web.xml (web applications)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Eclipse Jetty

## Overview
Eclipse Jetty is a web server and servlet container for the JVM, offered dual-licensed under EPL-2.0 or Apache-2.0. It is built to be embedded: applications compose Jetty server, connectors, handlers, and servlet contexts in-process, while the same components also ship as a standalone Jetty Home server distribution.

## When to use
- A JVM application should embed a small, scalable HTTP/servlet/WebSocket server directly in-process instead of deploying a separate container.
- You need a standalone servlet container daemon with Jetty's modular server/handlers and HTTP/2 or HTTP/3 support.

## When to avoid
- You want a full Jakarta EE application server platform, or a non-Java web stack with no servlet model.

## Installation and setup
Embed Jetty via Maven/Gradle dependencies for the adopted line, or run a Jetty Home distribution:

```bash
# Standalone distribution example; pin the adopted Jetty line first
java -jar "$JETTY_HOME/start.jar" jetty.http.port=8080
curl -I http://127.0.0.1:8080/
```

## Configuration and usage
Minimal embedded servlet-server sketch (pin Jetty modules to the adopted line before use):

```java
Server server = new Server(8080);
ServletContextHandler context = new ServletContextHandler(ServletContextHandler.SESSIONS);
context.setContextPath("/");
context.addServlet(HelloServlet.class, "/*");
server.setHandler(context);
server.start();
```

## Limitations and trade-offs
- Jetty gives server and servlet primitives, not a full application platform; persistence, transactions, and framework conventions are assembled around it.
- Module and version lines move with servlet/JDK baselines, so embedded Jetty upgrades must be tested with the application.

## Security and trust
- Patch Jetty modules aggressively and scan transitive dependencies; treat handlers, filters, and servlet config as production code.
- Restrict listeners and TLS key access to the application account, validate untrusted input, and do not expose management endpoints publicly.

## Version notes
- Exact latest stable Jetty release is not pinned (`versions.latest_stable: null`); pin Jetty modules to the servlet/JDK line your application targets.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Jetty documentation states it is freely available under either Eclipse Public License v2 or Apache License v2. | jetty.org | 2026-12-11 |
| `ev-002` | Jetty presents itself as a scalable, memory-efficient web server and servlet container supporting HTTP and WebSocket. | jetty.org | 2026-12-11 |

**Unknowns:** Exact latest stable Jetty release and its servlet/JDK baseline are not pinned here; check the adopted Jetty line's official documentation. Which Jetty modules a given deployment enables was not verified.
