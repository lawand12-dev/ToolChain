---
schema_version: "2.0.0"
id: tech:mybatis
record_revision: 1
kind: library
name: "MyBatis"
aliases: []
summary: "SQL mapper framework for Java mapping statements to objects with XML or annotations while keeping SQL explicit in mapper files."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["java", "sql", "orm", "open-source"]
maintainer:
  name: "MyBatis community"
  type: community
  url: "https://www.mybatis.org"
external_ids:
  context7_id: "/mybatis/mybatis-3"
  github_repo: mybatis/mybatis-3
links:
  official_site: "https://www.mybatis.org/"
  documentation: "https://mybatis.org/mybatis-3/"
  repository: "https://github.com/mybatis/mybatis-3"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MyBatis is Apache-2.0 open source; databases and support services are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "XML", "SQL"]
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
  latest_stable: 3.5.19
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2010-07-27"
    - major: '3'
      status: current
      released_at: "2010-05-20"
fit:
  use_when:
    - {statement: "Java applications wanting explicit SQL with result mapping to objects instead of generated criteria or lazy entity graphs.", evidence_ids: ["ev-002"]}
    - {statement: "Legacy and enterprise Java estates where SQL tuning visibility matters more than ORM abstraction.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a full JPA entity model with automatic dirty checking, or compile-time generated query types without XML mappers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Explicit SQL mappers give control and transparency, at the cost of hand-maintained XML or annotation mappings.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hibernate, relation: alternative_to, status: conditional, conditions: "Both map Java objects to relational data; MyBatis keeps SQL explicit in mappers while Hibernate provides a JPA object-relational model.", evidence_ids: ["ev-002"]}
  - {target_id: tech:jooq, relation: alternative_to, status: conditional, conditions: "Both are SQL-centric Java data access tools; MyBatis maps external statements while jOOQ generates type-safe DSL queries from schema.", evidence_ids: ["ev-002"]}
  - {target_id: tech:jdbi, relation: alternative_to, status: conditional, conditions: "Both avoid full ORM models; MyBatis uses mapper statements while jDBI offers fluent Java SQL execution in code.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "MyBatis runs in-process with JDBC credentials; keep datasource passwords in environment configuration and bind parameters in every statement."
lock_in:
  level: low
  notes: "Apache-2.0 framework with explicit SQL; mapper XML and result maps are portable documentation of the data layer."
evidence:
  - {id: ev-001, claim: "MyBatis GitHub repository publishes MyBatis under the Apache License 2.0.", source_url: https://github.com/mybatis/mybatis-3, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official MyBatis documentation covers mapper XML, annotations, dynamic SQL, and result mapping.", source_url: https://mybatis.org/mybatis-3/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:mybatis: versions.tracked_majors, versions.latest_stable (source: https://search.maven.org/solrsearch/select?q=g:org.mybatis+AND+a:mybatis&core=gav&rows=200&wt=json).'
    source_url: https://search.maven.org/solrsearch/select?q=g:org.mybatis+AND+a:mybatis&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "MyBatis Spring integration and generator behaviour per major version were not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.mybatis:mybatis"
  install_command: "mvn dependency:get -Dartifact=org.mybatis:mybatis"
  module_formats: ["jar"]
---

# MyBatis

## Overview
MyBatis is a Java SQL mapping framework. Developers write SQL statements in XML mappers or annotations, bind parameters, and map result sets to plain objects or maps, keeping the SQL visible instead of generating it from an entity model.

## When to use
- Java applications wanting explicit SQL with result mapping to objects instead of generated criteria or lazy entity graphs.
- Legacy and enterprise Java estates where SQL tuning visibility matters more than ORM abstraction.

## When to avoid
- You prefer a full JPA entity model with automatic dirty checking, or compile-time generated query types without XML mappers.

## Installation and setup
```bash
mvn dependency:get -Dartifact=org.mybatis:mybatis
```

## Configuration and usage
```xml
<mapper namespace="UserMapper">
  <select id="findById" resultType="com.example.User">
    SELECT id, name FROM users WHERE id = #{id}
  </select>
</mapper>
```

## Limitations and trade-offs
- Explicit SQL mappers give control and transparency, at the cost of hand-maintained XML or annotation mappings.
- Dynamic SQL fragments and result maps are stringly typed; refactoring statements has no compile-time schema checking.

## Security and trust
- MyBatis runs in-process with JDBC credentials; keep datasource passwords in environment configuration and bind parameters in every statement.
- Never interpolate untrusted values into SQL; build queries with bound parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. MyBatis Spring integration and generator behaviour per major version were not verified in this record.
