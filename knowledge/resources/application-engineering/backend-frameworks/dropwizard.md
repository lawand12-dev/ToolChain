---
schema_version: "2.0.0"
id: "tech:dropwizard"
record_revision: 1
kind: "framework"
name: "Dropwizard"
aliases: ["Dropwizard Java", "Dropwizard Framework"]
summary: "Java framework for ops-friendly, high-performance RESTful web services, bundling Jetty, Jersey, Jackson, configuration, metrics, and health checks."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "api-first", "performance", "self-hosted"]
maintainer: {name: "Dropwizard Team", type: "community", url: "https://www.dropwizard.io"}
external_ids: {github_repo: "dropwizard/dropwizard"}
links: {official_site: "https://www.dropwizard.io", documentation: "https://www.dropwizard.io/en/latest/", repository: "https://github.com/dropwizard/dropwizard", changelog: null, pricing: null, security_advisories: null}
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
  note: "Dropwizard is a Java application framework you build and run as a service on a JDK you operate; it bundles an embedded Jetty server."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-03-06'
    - major: '1'
      status: eol
      released_at: '2016-07-27'
      snapshot_path: knowledge/versions/tech-dropwizard/1.md
      migration_url: https://endoflife.date/api/v1/products/dropwizard/releases/1.3
      eol_at: '2020-12-31'
    - major: '2'
      status: eol
      released_at: '2019-12-10'
      snapshot_path: knowledge/versions/tech-dropwizard/2.md
      migration_url: https://endoflife.date/api/v1/products/dropwizard/releases/1.3
      eol_at: '2024-01-31'
    - major: '3'
      status: eol
      released_at: '2023-03-30'
      snapshot_path: knowledge/versions/tech-dropwizard/3.md
      migration_url: https://endoflife.date/api/v1/products/dropwizard/releases/1.3
      eol_at: '2026-01-31'
    - major: '4'
      status: eol
      released_at: '2023-03-30'
      snapshot_path: knowledge/versions/tech-dropwizard/4.md
      migration_url: https://endoflife.date/api/v1/products/dropwizard/releases/1.3
      eol_at: '2026-01-31'
    - major: '5'
      status: current
      released_at: '2025-09-16'
fit:
  use_when:
    - {statement: "You build a Java REST/HTTP service and want configuration, logging, metrics, health checks, and an embedded server assembled for you.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer explicit Jersey resources and a YAML-driven application over annotation-heavy starter frameworks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full enterprise platform with DI container, transactions, and starters in Spring Boot style rather than a slim assembled stack.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Java/JVM and a Java service would be an extra runtime to operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dropwizard reduces assembly work for Java HTTP services, traded against a narrower ecosystem and conventions than larger JVM frameworks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Dropwizard applications are Java/JVM applications built with Maven or Gradle.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "alternative_to", status: "conditional", conditions: "Spring Boot is the broader JVM application framework; Dropwizard is a slimmer assembled HTTP service stack.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vertx", relation: "alternative_to", status: "conditional", conditions: "Vert.x is a reactive JVM toolkit; Dropwizard uses a conventional servlet/Jersey model.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Keep Dropwizard and transitive dependencies patched, validate configuration and request inputs, expose admin endpoints deliberately, and scan dependencies."
evidence:
  - {id: "ev-001", claim: "Dropwizard is distributed under the Apache License 2.0 in the dropwizard/dropwizard repository LICENSE file.", source_url: "https://github.com/dropwizard/dropwizard/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Dropwizard site presents Dropwizard as a Java framework for developing ops-friendly, high-performance, RESTful web services.", source_url: "https://www.dropwizard.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms dropwizard/dropwizard latest stable version 5.0.2 (accessed 2026-12-12).","source_url":"https://github.com/dropwizard/dropwizard/releases/tag/v5.0.2","source_tier":"tier2_registry_advisory","version_scope":"5.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dropwizard: versions.tracked_majors (source: https://github.com/dropwizard/dropwizard/releases).'
    source_url: https://github.com/dropwizard/dropwizard/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/dropwizard/releases/1.3). endoflife.date product ''dropwizard'' (https://endoflife.date/api/v1/products/dropwizard), latest cycle ''5.0''…'
    source_url: https://endoflife.date/api/v1/products/dropwizard/releases/1.3
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/dropwizard/dropwizard/releases?per_page=100&page=1). github releases dropwizard/dropwizard: major 0 last tag v0.9.3 published 2016-06-22; major…'
    source_url: https://api.github.com/repos/dropwizard/dropwizard/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Dropwizard version was not verified in this revision; check the official Dropwizard releases."
  - "Exact JDK version floor and Jetty pairing for the adopted Dropwizard line were not pinned in this revision."
spec:
  domain: "http_api_rest_services"
  primary_languages: ["Java"]
  rendering_or_execution_model: "Jersey REST resources on embedded Jetty with YAML configuration, metrics, and health checks"
  install_command: "Add io.dropwizard:dropwizard-core via Maven or Gradle (see body)"
  routing_model: "annotation_resource_routing"
  deployment_targets: ["jvm", "docker", "cloud", "kubernetes"]
  built_in_capabilities: ["embedded_jetty", "jersey_rest", "configuration", "metrics", "health_checks", "logging"]
  starter_cli: null
---

# Dropwizard
## Overview
Dropwizard is a Java framework for building RESTful web services.
It assembles mature libraries — embedded Jetty, Jersey, Jackson, configuration handling, logging, metrics, and health checks — into a conventional application you run and operate yourself.
## When to use
- Java HTTP services needing an embedded server, configuration, metrics, and health endpoints out of the box.
- Teams wanting explicit Jersey resources and YAML configuration over a large starter ecosystem.
## When to avoid
- Products needing Spring-style DI, transactions, data starters, and a broad plugin ecosystem by default.
- Non-Java stacks where adding a JVM service is extra operational surface.
## Installation and setup
Add Dropwizard and run your application class with a configuration file:

```bash
# Maven (pom.xml): io.dropwizard:dropwizard-core [pin a current version]
java -jar my-app.jar server config.yml
```
## Configuration and usage
A minimal Jersey resource; wire it in your `Application.run` method:

```java
@Path("/health")
@Produces(MediaType.APPLICATION_JSON)
public class HealthResource {
    @GET
    public Map<String, Boolean> health() {
        return Map.of("ok", true);
    }
}
```
Register the resource and configuration in the application before starting the server.
## Limitations and trade-offs
- Ecosystem, integrations, and conventions are narrower than Spring Boot.
- Thread-per-request servlet handling differs from reactive/non-blocking stacks.
- Bundled library upgrades arrive as Dropwizard releases; pin and test the whole stack together.
## Security and trust
- Patch Dropwizard and transitive dependencies, validate inputs, and restrict admin/metrics endpoints.
- Keep configuration secrets out of committed YAML; supply them via the environment.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Pin dropwizard-core and its bundled Jetty/Jersey/Jackson versions together via the Dropwizard bill of materials/releases.
- Exact latest-stable versions are in Unknowns; check official releases and the JDK floor before adopting a line.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Dropwizard is distributed under the Apache License 2.0 in the dropwizard/dropwizard repository LICENSE file. | https://github.com/dropwizard/dropwizard/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Dropwizard site presents Dropwizard as a Java framework for developing ops-friendly, high-performance, RESTful web services. | https://www.dropwizard.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable Dropwizard version was not verified in this revision; check the official Dropwizard releases. Exact JDK version floor and Jetty pairing for the adopted Dropwizard line were not pinned in this revision.
