---
schema_version: "2.0.0"
id: "tech:codeigniter"
record_revision: 1
kind: "framework"
name: "CodeIgniter"
aliases: ["CodeIgniter 4", "CI4"]
summary: "PHP web framework providing routing, controllers, models, views, database access, validation, and security helpers with a small footprint and clear conventions."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "routing", "ssr"]
maintainer: {name: "CodeIgniter Foundation", type: "foundation", url: "https://codeigniter.com"}
external_ids: {github_repo: "codeigniter4/CodeIgniter4"}
links: {official_site: "https://codeigniter.com", documentation: "https://codeigniter.com/user_guide/", repository: "https://github.com/codeigniter4/CodeIgniter4", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.7.7"
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: "2020-02-24"
fit:
  use_when:
    - {statement: "You need a conventional PHP MVC web app or API with routing, models, views, and validation without a heavy framework footprint.", evidence_ids: ["ev-002"]}
    - {statement: "You want clear file conventions and a small core that runs well on shared PHP hosting and PHP-FPM.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want Laravel-style batteries included: Eloquent-style ORM conventions, Blade, queues, broadcasting, and artisan generators.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Node.js/TypeScript or Python and a separate PHP runtime would be extra operational surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "CodeIgniter keeps applications small and explicit, but queue, mail, and ecosystem packages are assembled by the team.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "CodeIgniter 4 applications are PHP applications installed with Composer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:laravel", relation: "alternative_to", status: "conditional", conditions: "Laravel is a larger batteries-included PHP framework; CodeIgniter favours a smaller core and explicit structure.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:symfony", relation: "alternative_to", status: "conditional", conditions: "Symfony is a component-based PHP framework; CodeIgniter provides a more integrated, convention-led MVC stack.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run composer audit, validate inputs with CodeIgniter validation, enable CSRF protection, set secure cookie flags, and keep PHP patched."
evidence:
  - {id: "ev-001", claim: "CodeIgniter 4 is distributed under the MIT License in the codeigniter4/CodeIgniter4 repository on GitHub.", source_url: "https://github.com/codeigniter4/CodeIgniter4", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CodeIgniter user guide covers installation, routing, controllers, models, views, database access, and validation for CodeIgniter 4.", source_url: "https://codeigniter.com/user_guide/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms codeigniter4/CodeIgniter4 latest stable version 4.7.7 (accessed 2026-12-12).","source_url":"https://github.com/codeigniter4/CodeIgniter4/releases/tag/v4.7.7","source_tier":"tier2_registry_advisory","version_scope":"4.7.7","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:codeigniter: versions.tracked_majors (source: https://github.com/codeigniter4/CodeIgniter4/releases).'
    source_url: https://github.com/codeigniter4/CodeIgniter4/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable CodeIgniter 4 patch version was not verified in this revision; check the official CodeIgniter releases."
  - "Exact PHP version floor for the adopted CodeIgniter release was not pinned in this revision."
spec:
  domain: "http_api_and_web"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP-FPM/mod_php request-response with MVC controllers, models, and PHP views (server-rendered or JSON)"
  install_command: "composer create-project codeigniter4/appstarter myapp"
  routing_model: "defined_routes_to_controllers"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker", "cloud"]
  built_in_capabilities: ["routing", "mvc_controllers", "models_query_builder", "views", "validation", "security_helpers"]
  starter_cli: "composer create-project codeigniter4/appstarter"
---

# CodeIgniter

## Overview
CodeIgniter is a PHP web framework for applications and APIs.
Version 4 is a rewrite with modern PHP, routing, controllers, models, views, a database query builder, validation, caching, and security helpers.
It favours explicit conventions and a small core over a large integrated stack.

## When to use
- Conventional PHP web apps or APIs needing routing, models, views, and validation together.
- Teams wanting a small footprint that runs well on PHP-FPM and shared hosting.

## When to avoid
- Products wanting Laravel-style integrated ORM, queues, broadcasting, and generators out of the box.
- Non-PHP stacks where introducing PHP adds a separate runtime to operate.

## Installation and setup
Create the CodeIgniter 4 application skeleton with Composer:

```bash
composer create-project codeigniter4/appstarter myapp
cd myapp
php spark serve
```

## Configuration and usage
A JSON health route in `app/Config/Routes.php`:

```php
<?php

use Config\Services;

$routes->get('/health', static fn () => Services::response()->setJSON(['ok' => true]));
```

## Limitations and trade-offs
- Small core means queues, mail transport, and ecosystem packages are team choices.
- Conventions are lighter than Laravel or Symfony, so project structure needs discipline.
- Upgrading between majors requires reviewing the upgrade guide and testing routes.

## Security and trust
- Run composer audit, validate all inputs, enable CSRF protection, and set secure cookie flags.
- Never expose `.env`, `writable`, or vendor paths through the web root; serve over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- CodeIgniter 4 is the current major line; check the official user guide for the adopted release.
- Exact latest-stable patches are in Unknowns; pin framework and PHP versions together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | CodeIgniter 4 is distributed under the MIT License in the codeigniter4/CodeIgniter4 repository on GitHub. | https://github.com/codeigniter4/CodeIgniter4 | 2026-12-11 |
| `ev-002` | Official CodeIgniter user guide covers installation, routing, controllers, models, views, database access, and validation for CodeIgniter 4. | https://codeigniter.com/user_guide/ | 2026-12-11 |

**Unknowns:** Exact latest stable CodeIgniter 4 patch version was not verified in this revision; check the official CodeIgniter releases. Exact PHP version floor for the adopted CodeIgniter release was not pinned in this revision.
