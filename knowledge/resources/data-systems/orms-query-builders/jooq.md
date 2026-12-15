---
schema_version: "2.0.0"
id: tech:jooq
record_revision: 2
kind: library
name: "jOOQ"
aliases: []
summary: "Java and Kotlin SQL builder generating type-safe query classes from database schemas for fluent, dialect-aware SQL construction."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "java", "sql", "postgresql", "mysql", "open-source", "typed"]
maintainer:
  name: "jOOQ"
  type: company
  url: "https://www.jooq.org"
external_ids:
  context7_id: "/jOOQ/jOOQ"
  github_repo: jOOQ/jOOQ
links:
  official_site: "https://www.jooq.org/"
  documentation: "https://www.jooq.org/doc/latest/"
  repository: "https://github.com/jOOQ/jOOQ"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "jOOQ open-source edition is Apache-2.0; professional editions with more dialects and features are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Kotlin", "SQL"]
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
  latest_stable: "3.21.10"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2016-03-01"
fit:
  use_when:
    - {statement: "Java or Kotlin applications need type-safe, fluent SQL generated from a live database schema.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want dialect-aware SQL rendering across PostgreSQL, MySQL, and other databases from one codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require full JPA entity mapping semantics instead of SQL-first access, or your stack is not JVM-based.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Generated classes give compile-time SQL safety, at the cost of a code-generation step and edition review for advanced features.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "jOOQ generates type-safe classes from PostgreSQL schemas and renders PostgreSQL dialect SQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:hibernate, relation: alternative_to, status: conditional, conditions: "Both persist Java data relationally; jOOQ is SQL-first and code-generated while Hibernate is a JPA entity ORM.", evidence_ids: ["ev-002"]}
  - target_id: "tech:kotlin"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "jOOQ README lists Kotlin support for building type-safe SQL in Kotlin applications."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "jOOQ runs in-process with database credentials; always use bind variables and keep JDBC credentials in environment variables."
lock_in:
  level: medium
  notes: "Apache-2.0 core with commercial editions; generated classes and dialect rendering shape the Java codebase."
evidence:
  - {id: ev-001, claim: "jOOQ GitHub repository publishes the jOOQ open-source edition under the Apache License 2.0.", source_url: "https://github.com/jOOQ/jOOQ", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official jOOQ documentation covers code generation, the DSL, dialects, and plain SQL interoperability.", source_url: "https://www.jooq.org/doc/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official jOOQ/jOOQ release version-3.21.10 confirms latest stable version 3.21.10.", source_url: "https://github.com/jOOQ/jOOQ/releases/tag/version-3.21.10", source_tier: "tier1_official_primary", version_scope: "3.21.10", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jOOQ/jOOQ releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/jOOQ/jOOQ/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jOOQ README lists Kotlin support for jOOQ."
    source_url: "https://github.com/jOOQ/jOOQ/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "jOOQ edition feature boundaries across dialects and code-generation options were not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.jooq:jooq"
  install_command: "mvn dependency:get -Dartifact=org.jooq:jooq"
  module_formats: ["jar"]
---

# jOOQ

## Overview
jOOQ is a SQL-first library for Java and Kotlin. A code generator introspects your schema and produces type-safe table and record classes, then a fluent DSL builds dialect-correct SQL that compiles against those classes.

## When to use
- Java or Kotlin applications need type-safe, fluent SQL generated from a live database schema.
- Teams want dialect-aware SQL rendering across PostgreSQL, MySQL, and other databases from one codebase.

## When to avoid
- You require full JPA entity mapping semantics instead of SQL-first access, or your stack is not JVM-based.

## Installation and setup
```bash
mvn dependency:get -Dartifact=org.jooq:jooq
```

## Configuration and usage
```java
import static org.jooq.impl.DSL.*;
Connection conn = dataSource.getConnection();
var result = using(conn).select(USER.USERNAME).from(USER).where(USER.ID.eq(1)).fetch();
System.out.println(result.getValues("username"));
```

## Limitations and trade-offs
- Generated classes give compile-time SQL safety, at the cost of a code-generation step and edition review for advanced features.
- Code must be regenerated on schema changes; advanced dialects and features may require a commercial jOOQ edition.

## Security and trust
- jOOQ runs in-process with database credentials; always use bind variables and keep JDBC credentials in environment variables.
- Never interpolate untrusted values into SQL; build queries with bound parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. jOOQ edition feature boundaries across dialects and code-generation options were not verified in this record.
