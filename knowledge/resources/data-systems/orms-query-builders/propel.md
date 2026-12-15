---
schema_version: "2.0.0"
id: tech:propel
record_revision: 2
kind: library
name: "Propel (PHP ORM)"
aliases: []
summary: "PHP ORM generating model and query classes from a schema definition for ActiveRecord-style data access in PHP applications."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "sql", "open-source"]
maintainer:
  name: "Propel contributors"
  type: community
  url: "https://propelorm.org"
external_ids:
  github_repo: propelorm/Propel2
links:
  official_site: "https://propelorm.org/"
  documentation: "https://propelorm.org/documentation/"
  repository: "https://github.com/propelorm/Propel2"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Propel is MIT-licensed open source; PHP hosting and databases for applications using it are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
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
  latest_stable: "2.0.1"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2026-06-23"
fit:
  use_when:
    - {statement: "PHP applications wanting generated ActiveRecord-style models, criteria queries, and schema-driven code generation.", evidence_ids: ["ev-002"]}
    - {statement: "Legacy PHP estates that already generate Propel model classes from a schema file.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Doctrine-style unit-of-work mapping, modern PHP framework conventions, or non-PHP data access.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Generated models and query builders speed PHP data work, at the cost of code generation discipline and a smaller ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:doctrine, relation: alternative_to, status: conditional, conditions: "Both are PHP ORMs; Propel generates ActiveRecord-style classes from schema while Doctrine provides a unit-of-work object mapper.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: works_with, status: conditional, conditions: "Propel commonly targets MySQL databases through generated models and platform-specific SQL behaviour.", evidence_ids: ["ev-002"]}
  - target_id: "tech:php"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Propel is a PHP ORM whose generated models and queries run on PHP."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Propel runs in-process; keep database credentials in environment configuration and never interpolate untrusted criteria values into SQL."
lock_in:
  level: medium
  notes: "MIT-licensed generator, but generated model classes and schema conventions shape the PHP data layer."
evidence:
  - {id: ev-001, claim: "Propel GitHub repository publishes Propel under the MIT License.", source_url: https://github.com/propelorm/Propel2, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Propel documentation covers schema definitions, model generation, queries, and migrations.", source_url: https://propelorm.org/documentation/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official propelorm/Propel2 release 2.0.1 confirms latest stable version 2.0.1.", source_url: "https://github.com/propelorm/Propel2/releases/tag/2.0.1", source_tier: "tier1_official_primary", version_scope: "2.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official propelorm/Propel2 releases page publishes the Propel release history used for tracked majors."
    source_url: "https://github.com/propelorm/Propel2/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PHP site presents PHP as a scripting language widely used for web development."
    source_url: "https://www.php.net/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Propel generator behaviour and database platform support per major version were not verified in this record."
spec:
  package_ecosystem: "Composer"
  package_name: "propel/propel"
  install_command: "composer require propel/propel"
  module_formats: ["php package"]
---

# Propel (PHP ORM)

## Overview
Propel is a PHP ORM that generates model and query classes from an XML schema. Applications use ActiveRecord-style objects and criteria-based query builders over supported SQL databases, regenerating models as the schema evolves.

## When to use
- PHP applications wanting generated ActiveRecord-style models, criteria queries, and schema-driven code generation.
- Legacy PHP estates that already generate Propel model classes from a schema file.

## When to avoid
- You need Doctrine-style unit-of-work mapping, modern PHP framework conventions, or non-PHP data access.

## Installation and setup
```bash
composer require propel/propel
```

## Configuration and usage
```php
<?php
$orders = OrderQuery::create()->filterByAmount(10, Criteria::GREATER_THAN)->find();
foreach ($orders as $order) { echo $order->getAmount(); }
```

## Limitations and trade-offs
- Generated models and query builders speed PHP data work, at the cost of code generation discipline and a smaller ecosystem.
- Generated-code workflows require committing generated classes consistently; mixing hand edits into generated models causes regeneration conflicts.

## Security and trust
- Propel runs in-process; keep database credentials in environment configuration and never interpolate untrusted criteria values into SQL.
- Run indexed content and local data files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Propel generator behaviour and database platform support per major version were not verified in this record.
