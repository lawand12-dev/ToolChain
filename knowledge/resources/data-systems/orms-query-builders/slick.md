---
schema_version: "2.0.0"
id: tech:slick
record_revision: 2
kind: library
name: "Slick (Scala)"
aliases: []
summary: "Scala database access library providing type-safe queries and relational mapping over JDBC databases with for-comprehension query syntax."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["sql", "orm", "typed", "java"]
maintainer:
  name: "Slick contributors"
  type: community
  url: "https://scala-slick.org"
external_ids:
  github_repo: slick/slick
links:
  official_site: "https://scala-slick.org/"
  documentation: "https://scala-slick.org/doc/3.5.0/"
  repository: "https://github.com/slick/slick"
license:
  spdx: "BSD-2-Clause"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Slick licence terms were not verified in this record; secondary sources report conflicting terms, so do not assume a licence."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Scala"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.6.1"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2017-07-20"
fit:
  use_when:
    - {statement: "Scala services wanting type-safe, composable database queries checked against table definitions at compile time.", evidence_ids: ["ev-002"]}
    - {statement: "JVM applications that prefer functional query composition over annotation-driven ORM entity management.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Java-first ORM tooling, annotation entity models, or a licence position you cannot verify for your distribution.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Slick queries are type-safe Scala, at the cost of a smaller ecosystem and licence verification work before redistribution.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hibernate, relation: alternative_to, status: conditional, conditions: "Both target JVM database access; Slick is a Scala type-safe query library while Hibernate provides JPA object-relational mapping.", evidence_ids: ["ev-002"]}
  - {target_id: tech:jooq, relation: alternative_to, status: conditional, conditions: "Both offer type-safe SQL-centric JVM queries; Slick composes Scala for-comprehensions while jOOQ generates a Java DSL from schema.", evidence_ids: ["ev-002"]}
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Slick talks to PostgreSQL through tested JDBC drivers listed on the official site."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Slick runs in-process over JDBC; keep datasource credentials in environment configuration and use bound parameters in lifted queries."
lock_in:
  level: medium
  notes: "Scala query definitions and Slick profiles shape data code, even though generated SQL remains database-standard."
evidence:
  - {id: ev-001, claim: "Slick GitHub repository is the primary source for the Slick Scala database access library.", source_url: https://github.com/slick/slick, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Slick documentation covers table definitions, lifted embedding queries, profiles, and transactions.", source_url: https://scala-slick.org/doc/3.5.0/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official slick/slick release v3.6.1 confirms latest stable version 3.6.1 (accessed 2026-12-12).", source_url: "https://github.com/slick/slick/releases/tag/v3.6.1", source_tier: "tier1_official_primary", version_scope: "3.6.1", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states BSD-2-Clause license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/slick/slick", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official slick/slick releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/slick/slick/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Slick homepage lists PostgreSQL among databases with tested JDBC drivers and server versions."
    source_url: "https://scala-slick.org/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Slick licence was not verified in this record; secondary reports conflict, so licences.spdx is intentionally null."
spec:
  package_ecosystem: "Maven Central"
  package_name: "com.typesafe.slick:slick"
  install_command: "mvn dependency:get -Dartifact=com.typesafe.slick:slick"
  module_formats: ["jar"]
---

# Slick (Scala)

## Overview
Slick is a Scala library for database access that compiles queries into SQL using type-safe table and column definitions. Applications compose queries with Scala for-comprehensions and execute them through JDBC profiles, without an annotation-driven entity model.

## When to use
- Scala services wanting type-safe, composable database queries checked against table definitions at compile time.
- JVM applications that prefer functional query composition over annotation-driven ORM entity management.

## When to avoid
- You need Java-first ORM tooling, annotation entity models, or a licence position you cannot verify for your distribution.

## Installation and setup
```bash
mvn dependency:get -Dartifact=com.typesafe.slick:slick
```

## Configuration and usage
```scala
val orders = TableQuery[Orders]
val q = orders.filter(_.amount > 10).map(o => (o.id, o.amount))
db.run(q.result)
```

## Limitations and trade-offs
- Slick queries are type-safe Scala, at the cost of a smaller ecosystem and licence verification work before redistribution.
- Slick is a query library, not a full ORM: relationships, cycles, and eager loading are modelled explicitly in queries.

## Security and trust
- Slick runs in-process over JDBC; keep datasource credentials in environment configuration and use bound parameters in lifted queries.
- Run indexed content and local data files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Slick licence was not verified in this record; secondary reports conflict, so licences.spdx is intentionally null.
