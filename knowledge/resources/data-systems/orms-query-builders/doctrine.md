---
schema_version: "2.0.0"
id: tech:doctrine
record_revision: 2
kind: library
name: "Doctrine ORM"
aliases: ["Doctrine"]
summary: "PHP data-mapping library implementing the Data Mapper pattern with entities, a UnitOfWork, DQL queries, and lifecycle events."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "sql", "open-source", "acid"]
maintainer:
  name: "Doctrine project"
  type: community
  url: "https://www.doctrine-project.org"
external_ids:
  github_repo: doctrine/orm
links:
  official_site: "https://www.doctrine-project.org/"
  documentation: "https://www.doctrine-project.org/projects/orm.html"
  repository: "https://github.com/doctrine/orm"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Doctrine ORM is MIT-licensed open source; database servers and drivers are separate."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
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
  latest_stable: "3.8.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2011-11-21"
    - major: '3'
      status: current
      released_at: "2024-02-03"
fit:
  use_when:
    - {statement: "PHP applications need a mature Data Mapper ORM with identity map and UnitOfWork semantics.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want DQL portability, lifecycle events, and migration tooling in one library.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your PHP codebase prefers Active Record simplicity, or you need type-safe query generation in a non-PHP stack.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Doctrine's mapper power handles complex domains, at the cost of proxy, detachment, and flush-ordering concepts to master.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Doctrine ORM persists PHP entities to PostgreSQL through DBAL platform support and PDO drivers.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlalchemy, relation: alternative_to, status: conditional, conditions: "Both are UnitOfWork-style ORMs; Doctrine serves PHP applications while SQLAlchemy serves Python.", evidence_ids: ["ev-002"]}
  - target_id: "tech:php"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Doctrine ORM composer.json requires PHP ^8.1."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Doctrine runs in-process with database credentials; use DQL or query-builder parameters and keep connection settings in environment variables."
lock_in:
  level: medium
  notes: "MIT library, but Doctrine entities, proxies, and DQL idioms shape the PHP data layer around the mapper."
evidence:
  - {id: ev-001, claim: "Doctrine ORM GitHub repository publishes Doctrine under the MIT License.", source_url: "https://github.com/doctrine/orm", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Doctrine ORM documentation covers entity mapping, the UnitOfWork, DQL, and events.", source_url: "https://www.doctrine-project.org/projects/orm.html", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official doctrine/orm release 3.8.0 confirms latest stable version 3.8.0.", source_url: "https://github.com/doctrine/orm/releases/tag/3.8.0", source_tier: "tier1_official_primary", version_scope: "3.8.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official doctrine/orm releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/doctrine/orm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official doctrine/orm composer.json requires php ^8.1."
    source_url: "https://raw.githubusercontent.com/doctrine/orm/HEAD/composer.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Doctrine ORM release support windows per PHP version were not verified in this record."
spec:
  package_ecosystem: "Packagist"
  package_name: "doctrine/orm"
  install_command: "composer require doctrine/orm"
  module_formats: ["php_package"]
---

# Doctrine ORM

## Overview
Doctrine ORM is the standard PHP object-relational mapper built on the Data Mapper pattern. Entities are plain PHP objects mapped with attributes or XML, an EntityManager and UnitOfWork track changes, and DQL provides database-portable object queries above DBAL.

## When to use
- PHP applications need a mature Data Mapper ORM with identity map and UnitOfWork semantics.
- Teams want DQL portability, lifecycle events, and migration tooling in one library.

## When to avoid
- Your PHP codebase prefers Active Record simplicity, or you need type-safe query generation in a non-PHP stack.

## Installation and setup
```bash
composer require doctrine/orm
```

## Configuration and usage
```php
<?php
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
class Order {
    #[ORM\Id, ORM\GeneratedValue]
    public int $id;
    #[ORM\Column(type: 'bigint')]
    public int $customerId;
    #[ORM\Column(type: 'decimal', precision: 18, scale: 2)]
    public string $amount;
}
```

## Limitations and trade-offs
- Doctrine's mapper power handles complex domains, at the cost of proxy, detachment, and flush-ordering concepts to master.
- Detached entities, lazy proxies, and flush ordering surprise newcomers; explicit fetch and transaction boundaries matter.

## Security and trust
- Doctrine runs in-process with database credentials; use DQL or query-builder parameters and keep connection settings in environment variables.
- Never interpolate untrusted values into SQL; use bound query parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Doctrine ORM release support windows per PHP version were not verified in this record.
