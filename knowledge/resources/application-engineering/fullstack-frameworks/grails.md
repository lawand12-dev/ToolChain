---
schema_version: "2.0.0"
id: "tech:grails"
record_revision: 1
kind: "framework"
name: "Grails"
aliases: ["Apache Grails"]
summary: "Groovy-based JVM web application framework built on Spring Boot providing convention-over-configuration full-stack and REST development."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "java", "fullstack", "http-framework", "orm", "ssr"]
maintainer: {name: "Apache Grails project", type: "foundation", url: "https://grails.apache.org"}
external_ids: {github_repo: "apache/grails-core"}
links: {official_site: "https://grails.apache.org", documentation: "https://grails.apache.org/documentation.html", repository: "https://github.com/apache/grails-core", changelog: null, pricing: null, security_advisories: null}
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
languages: ["Groovy", "Java"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Grails is treated honestly in this record as a maintenance-stage framework: existing Grails apps remain supportable, but new JVM projects should compare Spring Boot or Play first."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-07-02'
    - major: '1'
      status: eol
      released_at: '2015-01-16'
      snapshot_path: "knowledge/versions/tech-grails/1.md"
      migration_url: "https://endoflife.date/api/v1/products/grails/releases/1"
      eol_at: '2012-05-01'
    - major: '2'
      status: eol
      released_at: '2015-01-16'
      snapshot_path: "knowledge/versions/tech-grails/2.md"
      migration_url: "https://endoflife.date/api/v1/products/grails/releases/1"
      eol_at: '2021-06-30'
    - major: '3'
      status: eol
      released_at: '2015-03-31'
      snapshot_path: "knowledge/versions/tech-grails/3.md"
      migration_url: "https://endoflife.date/api/v1/products/grails/releases/1"
      eol_at: '2021-09-30'
    - major: '4'
      status: eol
      released_at: '2019-07-11'
      snapshot_path: "knowledge/versions/tech-grails/4.md"
      migration_url: "https://endoflife.date/api/v1/products/grails/releases/1"
      eol_at: '2023-03-31'
    - major: '5'
      status: eol
      released_at: '2021-10-12'
      snapshot_path: "knowledge/versions/tech-grails/5.md"
      migration_url: "https://endoflife.date/api/v1/products/grails/releases/1"
      eol_at: '2025-01-09'
    - major: '6'
      status: eol
      released_at: '2023-07-24'
      snapshot_path: "knowledge/versions/tech-grails/6.md"
      migration_url: "https://endoflife.date/api/v1/products/grails/releases/1"
      eol_at: '2025-10-19'
    - major: '7'
      status: supported
      released_at: '2025-10-15'
    - major: '8'
      status: current
      released_at: '2026-10-04'
fit:
  use_when:
    - {statement: "You maintain an existing Grails application built on GORM conventions, controllers, and views.", evidence_ids: ["ev-002"]}
    - {statement: "You build JVM web apps in Groovy and want Spring Boot underneath with convention-over-configuration scaffolding.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new JVM service; Grails is in maintenance stage here, so evaluate Spring Boot or Play Framework first.", evidence_ids: ["ev-002"]}
    - {statement: "Your team does not write Groovy or want Spring Boot's explicit configuration model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Grails accelerates Groovy/JVM scaffolding on Spring Boot, but maintenance-stage status and Groovy-specific conventions raise long-term staffing risk.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:spring-boot", relation: "requires", status: "verified", conditions: "Grails is built on top of Spring Boot and leverages its dependency injection and runtime features.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:groovy", relation: "requires", status: "verified", conditions: "Grails applications are written primarily in Apache Groovy running on the JVM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:java", relation: "works_with", status: "verified", conditions: "Grails runs on the JVM and interoperates with Java libraries and Spring ecosystem code.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Grails apps run as JVM web services; apply Spring Security/auth where needed, validate params with constraints, and patch Spring Boot/GORM dependencies."
evidence:
  - {id: "ev-001", claim: "Apache Grails is distributed under the Apache License 2.0 in the apache/grails-core repository on GitHub.", source_url: "https://github.com/apache/grails-core/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Apache Grails site and documentation describe Grails as a Groovy-based JVM web framework built on Spring Boot with REST and full-stack profiles.", source_url: "https://grails.apache.org/documentation.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms apache/grails-core latest stable version 8.0.0 (accessed 2026-12-12).","source_url":"https://github.com/apache/grails-core/releases/tag/v8.0.0","source_tier":"tier2_registry_advisory","version_scope":"8.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:grails: versions.tracked_majors (source: https://github.com/apache/grails-core/releases).'
    source_url: https://github.com/apache/grails-core/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/grails/releases/1). endoflife.date product ''grails'' (https://endoflife.date/api/v1/products/grails), latest cycle ''8.0'', observed 202…'
    source_url: https://endoflife.date/api/v1/products/grails/releases/1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/apache/grails-core/releases?per_page=100&page=1). github releases apache/grails-core: major 0 last tag v0.6 published 2018-07-02; major 4 first…'
    source_url: https://api.github.com/repos/apache/grails-core/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Grails releases."
  - "The support horizon for current Grails majors under Apache governance was not pinned in this revision."
spec:
  domain: "fullstack_web"
  primary_languages: ["Groovy", "Java"]
  rendering_or_execution_model: "Spring Boot JVM server with GORM domain model and Grails views/REST"
  install_command: "grails create-app my-app"
  routing_model: "url_mappings"
  deployment_targets: ["jvm", "servlet_container", "docker"]
  built_in_capabilities: ["gorm_orm", "controllers", "url_mappings", "views", "spring_boot_runtime"]
  starter_cli: "grails create-app"
---

# Grails

## Overview
Apache Grails is a Groovy-based web application framework for the JVM built on top of Spring Boot. It provides convention-over-configuration controllers, URL mappings, GORM domain modelling, views, and REST profiles with Spring-powered dependency injection.

## When to use
- Existing Grails applications on GORM/Spring Boot that need continued maintenance.
- JVM teams writing Groovy who want rapid full-stack or REST scaffolding.

## When to avoid
- New JVM projects where maintenance-stage status makes Spring Boot/Play the safer default.
- Stacks without Groovy/JVM runtime appetite.

## Installation and setup
Create a Grails application with the Grails CLI (installed via SDKMAN or your Grails distribution):
```bash
grails create-app my-app
cd my-app
grails run-app
```

## Configuration and usage
A Grails controller action returning JSON:
```groovy
package example

class HealthController {
  def index() {
    render contentType: "application/json", text: [ok: true]
  }
}
```

## Limitations and trade-offs
- Maintenance-stage honesty: existing apps are fine, but new adoption carries framework-longevity risk.
- Groovy/GORM magic conventions can obscure data-access behaviour for new maintainers.
- Major upgrades move with Spring Boot generations and need staging tests.

## Security and trust
- Grails apps run as JVM web services; apply Spring Security/auth where needed, validate params with constraints, and patch Spring Boot/GORM dependencies.
- Use constraints/validation on domain params, secure endpoints, and keep Spring Boot dependencies patched.
- License claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Grails majors track Spring Boot generations; check the official support schedule before adopting a major.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache Grails is distributed under the Apache License 2.0 in the apache/grails-core repository on GitHub. | https://github.com/apache/grails-core/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Apache Grails site and documentation describe Grails as a Groovy-based JVM web framework built on Spring Boot with REST and full-stack profiles. | https://grails.apache.org/documentation.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Grails releases. The support horizon for current Grails majors under Apache governance was not pinned in this revision.
