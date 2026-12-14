---
schema_version: "2.0.0"
id: tech:hibernate
record_revision: 1
kind: library
name: "Hibernate ORM"
aliases: ["Hibernate"]
summary: "JPA implementation and object-relational mapper for Java providing entity mappings, HQL and criteria queries, caching, and transactions."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "java", "sql", "open-source", "acid"]
maintainer:
  name: "Hibernate project"
  type: community
  url: "https://hibernate.org"
external_ids:
  context7_id: "/hibernate/hibernate-orm"
  github_repo: hibernate/hibernate-orm
links:
  official_site: "https://hibernate.org/"
  documentation: "https://hibernate.org/orm/documentation/"
  repository: "https://github.com/hibernate/hibernate-orm"
license:
  spdx: "LGPL-2.1-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Hibernate ORM is LGPL-2.1 open source; database servers and drivers are separate."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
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
  latest_stable: "8.0.0.CR3"
  lts: null
  tracked_majors:
    - major: '5'
      status: eol
      released_at: '2015-10-28'
      eol_at: '2023-02-06'
    - major: '6'
      status: eol
      released_at: '2023-10-05'
      snapshot_path: "knowledge/versions/tech-hibernate/6.md"
      migration_url: "https://endoflife.date/api/v1/products/hibernate-orm/releases/5.6"
      eol_at: '2026-06-09'
    - major: '7'
      status: current
      released_at: '2025-05-19'
fit:
  use_when:
    - {statement: "Java applications need a mature JPA provider with annotations or XML mappings for relational persistence.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want HQL, criteria queries, second-level caching, and schema migration tooling in one ORM.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your Java stack forbids LGPL components, or you prefer explicit SQL with a thin JDBC layer.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hibernate's depth covers most relational mapping cases, at the cost of session, fetching, and flush semantics worth learning carefully.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:spring-boot, relation: works_with, status: conditional, conditions: "Spring Boot applications commonly use Hibernate as the JPA provider behind Spring Data repositories.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Hibernate persists Java entities to PostgreSQL through its PostgreSQL dialect and JDBC driver.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Hibernate runs in-process with database credentials; always use bound parameters and keep JDBC URLs in environment variables."
lock_in:
  level: medium
  notes: "LGPL library, but entity mappings, lazy-loading patterns, and HQL idioms shape the codebase around Hibernate."
evidence:
  - {id: ev-001, claim: "Hibernate ORM GitHub repository publishes Hibernate under the GNU Lesser General Public License 2.1.", source_url: "https://github.com/hibernate/hibernate-orm", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Hibernate documentation covers mappings, sessions, HQL queries, caching, and transactions.", source_url: "https://hibernate.org/orm/documentation/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms hibernate/hibernate-orm latest stable version 8.0.0.CR3 (accessed 2026-12-12).","source_url":"https://github.com/hibernate/hibernate-orm/releases/tag/8.0.0.CR3","source_tier":"tier2_registry_advisory","version_scope":"8.0.0.CR3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hibernate: versions.tracked_majors (source: https://github.com/hibernate/hibernate-orm/releases).'
    source_url: https://github.com/hibernate/hibernate-orm/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/hibernate-orm/releases/5.6). endoflife.date product ''hibernate-orm'' (https://endoflife.date/api/v1/products/hibernate-orm), latest cy…'
    source_url: https://endoflife.date/api/v1/products/hibernate-orm/releases/5.6
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Hibernate version support windows for specific Jakarta Persistence releases were not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.hibernate.orm:hibernate-core"
  install_command: "mvn dependency:get -Dartifact=org.hibernate.orm:hibernate-core"
  module_formats: ["jar"]
---

# Hibernate ORM

## Overview
Hibernate ORM is the reference-grade JPA provider for Java. Entities map to relational tables with annotations, a Session provides unit-of-work and first-level caching, and queries can be written in HQL, criteria, or native SQL with dialect handling per database.

## When to use
- Java applications need a mature JPA provider with annotations or XML mappings for relational persistence.
- Teams want HQL, criteria queries, second-level caching, and schema migration tooling in one ORM.

## When to avoid
- Your Java stack forbids LGPL components, or you prefer explicit SQL with a thin JDBC layer.

## Installation and setup
```bash
mvn dependency:get -Dartifact=org.hibernate.orm:hibernate-core
```

## Configuration and usage
```java
import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Order {
    @Id public Long id;
    public Long customerId;
    public java.math.BigDecimal amount;
}
```

## Limitations and trade-offs
- Hibernate's depth covers most relational mapping cases, at the cost of session, fetching, and flush semantics worth learning carefully.
- Lazy loading outside a session and N+1 fetch patterns are the classic Hibernate pitfalls; fetch plans deserve explicit review.

## Security and trust
- Hibernate runs in-process with database credentials; always use bound parameters and keep JDBC URLs in environment variables.
- Never interpolate untrusted values into SQL; build queries with bound parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Hibernate version support windows for specific Jakarta Persistence releases were not verified in this record.
