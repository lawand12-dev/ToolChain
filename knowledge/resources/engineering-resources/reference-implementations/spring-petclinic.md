---
schema_version: "2.0.0"
id: "resource:spring-petclinic"
record_revision: 2
kind: "engineering_resource"
name: "Spring PetClinic"
aliases: ["spring petclinic", "petclinic"]
summary: "Classic Spring Boot reference application for a pet clinic, demonstrating Spring MVC, Spring Data JPA, and Thymeleaf in a small codebase."
primary_category: "engineering-resources"
subcategory: "reference-implementations"
tags: ["reference", "open-source", "java", "fullstack"]
maintainer:
  name: "Spring team and contributors"
  type: "community"
  url: "https://github.com/spring-projects"
external_ids:
  github_repo: "spring-projects/spring-petclinic"
links:
  official_site: null
  documentation: "https://github.com/spring-projects/spring-petclinic/blob/main/README.md"
  repository: "https://github.com/spring-projects/spring-petclinic"
  changelog: "https://github.com/spring-projects/spring-petclinic/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source sample application from the Spring projects organisation."
  status: "verified"
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java", "SQL", "HTML"]
software_status:
  state: "active"
  note: "Canonical Spring Boot sample (owners/pets/visits/vets) long used to demonstrate Spring MVC, Data JPA, and Security basics."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You learn Spring Boot structure (controllers, services, Spring Data JPA, templates) from a small complete CRUD app.", evidence_ids: ["ev-002"]}
    - {statement: "You need a stable teaching/sample codebase to compare Spring idioms against in tutorials and interviews.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need production concerns (real auth strategy, observability, deployment) pre-solved; PetClinic stays intentionally small.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is reactive/functional-first; the canonical sample is classic Spring MVC style.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Tiny, long-lived Spring Boot reference with decades of community familiarity, traded against deliberately limited scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:spring-boot", relation: "requires", conditions: "Spring PetClinic is a Spring Boot application demonstrating Boot starter and auto-configuration idioms.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:java", relation: "requires", conditions: "The reference application is written in Java and built with Maven/Gradle on the JVM.", status: "verified", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Sample app defaults to local databases and demo data; harden authentication, configuration, and error handling before exposing any fork."
evidence:
  - {id: "ev-001", claim: "The official spring-projects/spring-petclinic repository publishes the Spring PetClinic sample application under the Apache-2.0 licence.", source_url: "https://github.com/spring-projects/spring-petclinic", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Spring PetClinic README describes running the sample and the Spring technologies it demonstrates (Boot, MVC, Data JPA, Thymeleaf).", source_url: "https://github.com/spring-projects/spring-petclinic/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "The repository LICENSE.txt contains the Apache License, Version 2.0, January 2004 text.", source_url: "https://github.com/spring-projects/spring-petclinic/blob/main/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
  - {id: "ev-004", claim: "The build.gradle applies the java and org.springframework.boot plugins (Spring Boot plugin version 4.2.0) with a Java 17 toolchain.", source_url: "https://github.com/spring-projects/spring-petclinic/blob/main/build.gradle", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
unknowns:
  - "Exact Spring Boot version pinned by the main branch changes over time and was not pinned for this record on 2026-12-11; check the build file in the repository."
spec:
  resource_subtype: "reference_app"
  format: "Complete Spring Boot sample application (Spring MVC + Spring Data JPA + Thymeleaf) with README run instructions"
  intended_audience: "Java/Spring Boot developers, learners, instructors using sample applications"
  standard_body: "Spring team / spring-projects contributors"
---

# Spring PetClinic
## Overview
Spring PetClinic is the canonical small Spring Boot sample application: a pet clinic managing owners, pets, visits, and vets. In a deliberately compact codebase it demonstrates Spring MVC controllers, Spring Data JPA repositories, bean validation, Thymeleaf templates, and local database setup. Its longevity makes it a shared reference point across tutorials, courses, and Spring documentation examples.

## When to use
- You learn Spring Boot structure (controllers, services, Spring Data JPA, templates) from a small complete CRUD app.
- You need a stable teaching/sample codebase to compare Spring idioms against in tutorials and interviews.

## When to avoid
- You need production concerns (real auth strategy, observability, deployment) pre-solved; PetClinic stays intentionally small.
- Your stack is reactive/functional-first; the canonical sample is classic Spring MVC style.

## Installation and setup
Clone the repository and run it with the Maven wrapper per the README (Java required):

```bash
git clone https://github.com/spring-projects/spring-petclinic.git
cd spring-petclinic
./mvnw spring-boot:run
```

## Configuration and usage
The app starts on the default Spring Boot port with an embedded/local database profile; open the printed localhost URL and browse owners/pets/vets flows:

```bash
# default profile runs locally; see README for database profile options
curl -fsSL http://localhost:8080/ | head -n 20
```

Confirm exact port/profile flags in the README and `application.properties` for your pinned branch before scripting demos.

## Limitations and trade-offs
- Intentionally minimal domain: no payments, APIs-for-mobile, or enterprise integrations to copy.
- Classic MVC/Thymeleaf style may differ from your JSON-API-first architecture; port patterns, not structure blindly.
- Sample defaults (local DB, demo users where present) are not production hardening.

## Security and trust
- Review any fork before exposing it: set real secrets via environment/config management, never commit them.
- Keep dependency versions patched; sample projects inherit the same CVE surface as any Boot app.

## Version notes
- No numbered latest_stable release is recorded; pin the branch/commit and Spring Boot version from the build file.
- Sample application code is Apache-2.0 licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Spring PetClinic repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Spring PetClinic README | github.com | 2026-12-11 |

**Unknowns:** Exact Spring Boot version pinned by the main branch changes over time and was not pinned for this record on 2026-12-11; check the build file in the repository.
