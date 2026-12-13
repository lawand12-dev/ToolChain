---
schema_version: "2.0.0"
id: tech:jdbi
record_revision: 1
kind: library
name: "jDBI"
aliases: []
summary: "Java SQL library providing fluent, type-safe JDBC access with handles, queries, and transaction APIs without an entity ORM model."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["java", "sql", "orm", "open-source", "typed"]
maintainer:
  name: "jDBI community"
  type: community
  url: "https://jdbi.org"
external_ids:
  github_repo: jdbi/jdbi
links:
  official_site: "https://jdbi.org/"
  documentation: null
  repository: "https://github.com/jdbi/jdbi"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "jDBI is Apache-2.0 open source; databases and drivers are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.55.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2017-11-23"
fit:
  use_when:
    - {statement: "Java services needing concise JDBC with fluent query APIs, argument binding, and row mappers without ORM entity lifecycle.", evidence_ids: ["ev-002"]}
    - {statement: "Teams migrating from raw JDBC who want streaming, transactions, and explicit SQL with less boilerplate.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need JPA entities, lazy associations, or generated query DSLs rather than handwritten SQL in Java code.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fluent explicit SQL reduces ORM magic, at the cost of hand-written mapping and query code for complex object graphs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mybatis, relation: alternative_to, status: conditional, conditions: "Both avoid full ORM models; jDBI offers fluent Java SQL execution in code while MyBatis uses external mapper statements.", evidence_ids: ["ev-002"]}
  - {target_id: tech:jooq, relation: alternative_to, status: conditional, conditions: "Both are SQL-centric Java tools; jDBI executes handwritten fluent SQL while jOOQ generates type-safe DSL queries from schema.", evidence_ids: ["ev-002"]}
  - {target_id: tech:hibernate, relation: alternative_to, status: conditional, conditions: "Both access relational data from Java; jDBI keeps SQL explicit with handles while Hibernate provides a JPA entity model.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "jDBI runs in-process over JDBC; supply credentials from environment configuration and always bind arguments instead of concatenating SQL."
lock_in:
  level: low
  notes: "Apache-2.0 Java library over standard JDBC and SQL; query code moves to other data-access libraries with moderate rewriting."
evidence:
  - {id: ev-001, claim: "jDBI GitHub repository publishes jDBI under the Apache License 2.0.", source_url: https://github.com/jdbi/jdbi, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official jDBI site documents the fluent API, handles, queries, row mappers, and transaction support.", source_url: https://jdbi.org/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms jdbi/jdbi latest stable version 3.55.0 (accessed 2026-12-12).","source_url":"https://github.com/jdbi/jdbi/releases/tag/v3.55.0","source_tier":"tier2_registry_advisory","version_scope":"3.55.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:jdbi: versions.tracked_majors (source: https://search.maven.org/solrsearch/select?q=g:org.jdbi+AND+a:jdbi3-core&core=gav&rows=200&wt=json).'
    source_url: https://search.maven.org/solrsearch/select?q=g:org.jdbi+AND+a:jdbi3-core&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "jDBI Kotlin and Spring integration module compatibility was not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.jdbi:jdbi3-core"
  install_command: "mvn dependency:get -Dartifact=org.jdbi:jdbi3-core"
  module_formats: ["jar"]
---

# jDBI

## Overview
jDBI is a Java SQL library built over JDBC. A Handle creates fluent queries with named arguments, row mappers convert results to types, and transactions compose explicitly without an ORM entity lifecycle.

## When to use
- Java services needing concise JDBC with fluent query APIs, argument binding, and row mappers without ORM entity lifecycle.
- Teams migrating from raw JDBC who want streaming, transactions, and explicit SQL with less boilerplate.

## When to avoid
- You need JPA entities, lazy associations, or generated query DSLs rather than handwritten SQL in Java code.

## Installation and setup
```bash
mvn dependency:get -Dartifact=org.jdbi:jdbi3-core
```

## Configuration and usage
```java
try (Handle h = jdbi.open()) {
  List<String> names = h.createQuery("select name from users where id = :id")
      .bind("id", 1).mapTo(String.class).list();
}
```

## Limitations and trade-offs
- Fluent explicit SQL reduces ORM magic, at the cost of hand-written mapping and query code for complex object graphs.
- Complex bidirectional object graphs remain manual; teams needing entity identity maps should evaluate JPA implementations such as Hibernate.

## Security and trust
- jDBI runs in-process over JDBC; supply credentials from environment configuration and always bind arguments instead of concatenating SQL.
- Never interpolate untrusted values into SQL; build queries with bound parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. jDBI Kotlin and Spring integration module compatibility was not verified in this record.
