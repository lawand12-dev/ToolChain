---
schema_version: "2.0.0"
id: "tech:helidon"
record_revision: 1
kind: "framework"
name: "Helidon"
aliases: ["Oracle Helidon", "Helidon MP", "Helidon SE"]
summary: "Java microservice framework from Oracle providing a lightweight SE web server and a MicroProfile-based MP runtime for cloud-native services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "api-first", "performance"]
maintainer: {name: "Oracle", type: "company", url: "https://helidon.io"}
external_ids: {github_repo: "oracle/helidon"}
links: {official_site: "https://helidon.io", documentation: "https://helidon.io/docs/", repository: "https://github.com/oracle/helidon", changelog: null, pricing: null, security_advisories: null}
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
  note: "Helidon offers SE (lightweight) and MP (MicroProfile) flavours; choose the runtime model deliberately."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "27.0.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-09-15'
    - major: '1'
      status: eol
      released_at: '2019-02-14'
      snapshot_path: "knowledge/versions/tech-helidon/1.md"
      migration_url: "https://api.github.com/repos/oracle/helidon/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2020-06-25'
    - major: '3'
      status: unknown
      released_at: '2022-07-26'
    - major: '4'
      status: unknown
      released_at: '2023-10-24'
    - major: '27'
      status: current
      released_at: '2026-09-22'
fit:
  use_when:
    - {statement: "You build Java microservices and want Oracle's lightweight Helidon SE web server or the MicroProfile MP runtime.", evidence_ids: ["ev-002"]}
    - {statement: "You need a small-footprint JVM service with observability and cloud-native deployment options.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team standardises on Spring Boot conventions and does not want a second Java framework model to support.", evidence_ids: ["ev-002"]}
    - {statement: "You need GraalVM native-image-first development as the primary axis; evaluate that requirement explicitly first.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Helidon optimises footprint and standards-based Java services, traded against a smaller ecosystem than Spring.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Helidon applications are Java (JVM) applications built with Maven.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:quarkus", relation: "alternative_to", status: "conditional", conditions: "Quarkus optimises build-time processing and native images; Helidon provides SE/MP runtimes with a small footprint.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "alternative_to", status: "conditional", conditions: "Spring Boot is the dominant opinionated JVM framework; Helidon is the standards/small-footprint alternative.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Keep Helidon dependencies patched, expose management/observability endpoints only to trusted networks, and audit with dependency scanning."
evidence:
  - {id: "ev-001", claim: "Helidon is distributed under the Apache-2.0 License in the oracle/helidon repository on GitHub.", source_url: "https://github.com/oracle/helidon", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Helidon documentation covers Helidon SE and MP, web server routing, configuration, observability, and deployment.", source_url: "https://helidon.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms oracle/helidon latest stable version 27.0.2 (accessed 2026-12-12).","source_url":"https://github.com/oracle/helidon/releases/tag/27.0.2","source_tier":"tier2_registry_advisory","version_scope":"27.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:helidon: versions.tracked_majors (source: https://github.com/oracle/helidon/releases).'
    source_url: https://github.com/oracle/helidon/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/oracle/helidon/releases?per_page=100&page=1). github releases oracle/helidon: major 0 last tag 0.11.1 published 2019-02-08; major 2 first tag 2…'
    source_url: https://api.github.com/repos/oracle/helidon/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Helidon version was not verified in this revision; check the official Helidon releases."
  - "Exact current Helidon SE versus MP guidance for new projects was not pinned in this revision."
spec:
  domain: "microservice_http_api"
  primary_languages: ["Java"]
  rendering_or_execution_model: "Helidon SE lightweight non-blocking web server, or MP (MicroProfile/Jakarta EE) runtime on the JVM"
  install_command: "Add Helidon dependencies via Maven (or use the Helidon CLI to scaffold; see body)"
  routing_model: "programmatic_routing_or_jax_rs"
  deployment_targets: ["jvm", "containers", "kubernetes", "cloud"]
  built_in_capabilities: ["web_server", "routing", "microprofile_option", "observability", "configuration"]
  starter_cli: "helidon init"
---

# Helidon

## Overview
Helidon is Oracle's Java framework for microservices and HTTP APIs.
Helidon SE provides a lightweight, fast web server with programmatic routing, while Helidon MP builds on Jakarta EE and MicroProfile specifications.
Both target small-footprint, cloud-native JVM services.

## When to use
- Java microservices wanting a lightweight SE server or a MicroProfile runtime.
- Services needing small footprint with observability and container deployment.

## When to avoid
- Teams standardised on Spring Boot that do not want a second framework model.
- Projects whose native-image requirements dominate; verify support before committing.

## Installation and setup
Scaffold with the Helidon CLI, or add Helidon dependencies in Maven:

```bash
helidon init
```

## Configuration and usage
A minimal Helidon SE web server route:

```java
import io.helidon.webserver.WebServer;

WebServer server = WebServer.builder()
    .port(8080)
    .routing(r -> r.get("/health", (req, res) -> res.send("{\"ok\":true}")))
    .build()
    .start();
```

## Limitations and trade-offs
- SE and MP are different programming models; mixing them in one service confuses structure.
- Ecosystem and hiring pool are smaller than Spring Boot's.
- Native-image and extension coverage must be verified for your exact dependencies.

## Security and trust
- Keep Helidon and JDK patched, restrict management endpoints, and scan dependencies.
- Validate all inputs and terminate production traffic over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- SE and MP release on related but distinct lines; pin the runtime flavour you adopt.
- Exact latest-stable versions are in Unknowns; check official releases before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Helidon is distributed under the Apache-2.0 License in the oracle/helidon repository on GitHub. | https://github.com/oracle/helidon | 2026-12-11 |
| `ev-002` | Official Helidon documentation covers Helidon SE and MP, web server routing, configuration, observability, and deployment. | https://helidon.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable Helidon version was not verified in this revision; check the official Helidon releases. Exact current Helidon SE versus MP guidance for new projects was not pinned in this revision.
