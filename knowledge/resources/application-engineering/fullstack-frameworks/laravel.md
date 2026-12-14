---
schema_version: "2.0.0"
id: "tech:laravel"
record_revision: 1
kind: "framework"
name: "Laravel"
aliases: ["Laravel PHP"]
summary: "Elegant PHP full-stack web framework providing routing, Eloquent ORM, Blade templates, queues, mail, and artisan tooling."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "fullstack", "http-framework", "orm", "routing", "ssr"]
maintainer: {name: "Laravel Contributors", type: "community", url: "https://laravel.com"}
external_ids: {github_repo: "laravel/framework", context7_id: "/laravel/framework"}
links:
  official_site: "https://laravel.com"
  documentation: "https://laravel.com/docs"
  repository: "https://github.com/laravel/framework"
  changelog: "https://laravel.com/docs/releases"
  security_advisories: "https://github.com/laravel/framework/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source PHP framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  note: "Laravel ships major releases annually with bug-fix and security support windows per release policy."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "13.46.0"
  tracked_majors:
    - major: '10'
      status: eol
      released_at: '2024-03-15'
      eol_at: '2025-02-04'
    - major: '11'
      status: eol
      released_at: '2024-03-13'
      snapshot_path: "knowledge/versions/tech-laravel/11.md"
      migration_url: "https://endoflife.date/api/v1/products/laravel/releases/10"
      eol_at: '2026-03-12'
    - major: '12'
      status: current
      released_at: '2025-02-24'
    - major: '13'
      status: current
      released_at: '2026-03-17'
fit:
  use_when:
    - {statement: "You are building a PHP web application that needs routing, Eloquent ORM, Blade views, auth scaffolding, queues, and scheduled tasks together.", evidence_ids: ["ev-002"]}
    - {statement: "You want artisan generators, migrations, and a large package ecosystem for conventional server-rendered PHP apps.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is centered on Node.js/TypeScript or Python and a PHP service would be anextra runtime to operate.", evidence_ids: ["ev-002"]}
    - {statement: "You need a minimal microservice or edge function and do not want Laravel's full application structure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Laravel's integrated stack accelerates conventional PHP products, but its conventions and service container are a substantial framework to learn and upgrade.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:mysql", relation: "works_with", conditions: "Laravel Eloquent and migrations support MySQL/MariaDB as first-class database backends.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "Laravel Eloquent and migrations support PostgreSQL as a production database backend.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "SQLite is supported for tests and small Laravel applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redis", relation: "works_with", conditions: "Laravel cache, queue, and broadcast drivers can use Redis.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run composer audit, set APP_KEY per environment, enable HTTPS, and patch Laravel security releases promptly."
evidence:
  - id: "ev-001"
    claim: "Laravel framework is distributed under the MIT License in the laravel/framework repository."
    source_url: "https://github.com/laravel/framework"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Laravel documentation covers routing, Eloquent, Blade, migrations, queues, and artisan commands."
    source_url: "https://laravel.com/docs"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms laravel/framework latest stable version 13.46.0 (accessed 2026-12-12)."
    source_url: https://github.com/laravel/framework/releases/tag/v13.46.0
    source_tier: tier2_registry_advisory
    version_scope: "13.46.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:laravel: versions.tracked_majors (source: https://github.com/laravel/framework/releases).'
    source_url: https://github.com/laravel/framework/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/laravel/releases/10). endoflife.date product ''laravel'' (https://endoflife.date/api/v1/products/laravel), latest cycle ''13'', observed…'
    source_url: https://endoflife.date/api/v1/products/laravel/releases/10
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns: []
spec:
  domain: "fullstack_web"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP-FPM/mod_php request-response with Blade server rendering"
  install_command: "composer create-project laravel/laravel example-app"
  routing_model: "route_files_web_and_api"
  deployment_targets: ["php_fpm", "apache", "nginx", "laravel_cloud", "docker"]
  built_in_capabilities: ["eloquent_orm", "blade_templates", "migrations", "queues", "artisan_cli", "auth_scaffolding"]
  starter_cli: "composer create-project laravel/laravel"
---

# Laravel

## Overview
Laravel is a PHP web framework providing routing, Blade templates, the Eloquent ORM, migrations, authentication, queues, broadcasting, mail, and the Artisan CLI. It favors a conventional full-stack application structure for server-rendered products and APIs.

## When to use
- PHP applications and admin-backed products that benefit from an integrated ORM/view/queue stack.
- Teams wanting batteries-included conventions, generators, and a broad package ecosystem.

## When to avoid
- Apps in a TypeScript/Python/Go stack where introducing PHP adds a separate runtime.
- Tiny edge functions or single-endpoint services that need minimal surface area.

## Installation and setup
Create a Laravel project with Composer:

```bash
composer create-project laravel/laravel example-app
cd example-app
php artisan serve
```

## Configuration and usage
Define a JSON route in `routes/web.php` (or `routes/api.php`):

```php
<?php

use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => response()->json(['ok' => true]));
```

## Limitations and trade-offs
- Full-stack conventions and frequent major upgrades require deliberate upgrade testing.
- Blade-first rendering is less suited to component-sharing with a separate JavaScript frontend.

## Security and trust
- Set a unique `APP_KEY` per environment, run `composer audit`, and keep PHP and Laravel patched.
- Validate requests with Form Requests/policies and never expose `.env` through the web root.

## Version notes
- Laravel releases new majors annually; check the official support window before adopting a major.
- Run `php artisan migrate` migrations in staging first and review framework upgrade guides.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/laravel/framework | 2026-12-11 |
| `ev-002` | Official Laravel documentation | https://laravel.com/docs | 2026-12-11 |

**Unknowns:** Exact latest Laravel major and patch were not verified in this revision; check the official Laravel releases page.
