---
schema_version: "2.0.0"
id: "tech:cakephp"
record_revision: 1
kind: "framework"
name: "CakePHP"
aliases: ["CakePHP Framework"]
summary: "PHP web framework providing routing, ORM, views, migrations, auth, and Bake code generation for conventional web applications and APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "orm", "routing", "ssr"]
maintainer: {name: "Cake Software Foundation", type: "foundation", url: "https://cakephp.org"}
external_ids: {github_repo: "cakephp/cakephp"}
links: {official_site: "https://cakephp.org", documentation: "https://book.cakephp.org/", repository: "https://github.com/cakephp/cakephp", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "5.4.5"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2017-03-01'
    - major: '3'
      status: unknown
      released_at: '2017-03-10'
    - major: '4'
      status: current
      released_at: '2019-12-16'
    - major: '5'
      status: current
      released_at: '2023-09-10'
fit:
  use_when:
    - {statement: "You need a conventional PHP web app with routing, an ORM, views, migrations, and Bake-generated CRUD scaffolding.", evidence_ids: ["ev-002"]}
    - {statement: "You want built-in validation, CSRF protection, and form tampering protections in a mature PHP framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a minimal micro-framework core and prefer assembling only routing and middleware yourself (Slim-style).", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Node.js/TypeScript or Python and a separate PHP runtime would be extra operational surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "CakePHP convention-over-configuration accelerates CRUD apps, but its ORM and Bake conventions must be followed to upgrade smoothly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "CakePHP applications are PHP applications installed with Composer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:laravel", relation: "alternative_to", status: "conditional", conditions: "Laravel uses Eloquent and Blade; CakePHP uses its ORM, templates, and Bake generators.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:symfony", relation: "alternative_to", status: "conditional", conditions: "Symfony is component-based; CakePHP is a more integrated convention-led MVC framework.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run composer audit, keep CakePHP security components enabled, validate inputs, set secure cookie flags, and patch PHP promptly."
evidence:
  - {id: "ev-001", claim: "CakePHP is distributed under the MIT License in the cakephp/cakephp repository on GitHub; the official site also states CakePHP is licensed under the MIT license.", source_url: "https://github.com/cakephp/cakephp", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CakePHP book covers installation, routing, controllers, ORM, views, migrations, validation, security, and Bake.", source_url: "https://book.cakephp.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms cakephp/cakephp latest stable version 5.4.5 (accessed 2026-12-12).","source_url":"https://github.com/cakephp/cakephp/releases/tag/5.4.5","source_tier":"tier2_registry_advisory","version_scope":"5.4.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cakephp: versions.tracked_majors (source: https://github.com/cakephp/cakephp/releases).'
    source_url: https://github.com/cakephp/cakephp/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/cakephp/releases/5.4). endoflife.date product ''cakephp'' (https://endoflife.date/api/v1/products/cakephp), latest cycle ''5.4'', observe…'
    source_url: https://endoflife.date/api/v1/products/cakephp/releases/5.4
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/cakephp/cakephp/releases?per_page=100&page=1). github releases cakephp/cakephp: major 2 last tag 2.10.24 published 2020-12-16; major 5 first ta…'
    source_url: https://api.github.com/repos/cakephp/cakephp/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable CakePHP major and patch were not verified in this revision; check the official CakePHP releases."
  - "Exact PHP version floor for the adopted CakePHP release was not pinned in this revision."
spec:
  domain: "fullstack_web_and_api"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP-FPM/mod_php request-response with MVC controllers, ORM tables/entities, and server-rendered templates or JSON"
  install_command: "composer create-project cakephp/app my_app"
  routing_model: "connected_routes_to_controllers"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker", "cloud"]
  built_in_capabilities: ["routing", "orm_table_entities", "views_templates", "migrations", "bake_generation", "validation_csrf"]
  starter_cli: "composer create-project cakephp/app"
---

# CakePHP
## Overview
CakePHP is a PHP web framework for building web applications and APIs.
It provides routing, controllers, an ORM with table and entity classes, templates, migrations, authentication helpers, and the Bake code generator.
Built-in validation, CSRF protection, and form protections target conventional CRUD applications.
## When to use
- PHP applications with ORM-backed CRUD that benefit from Bake scaffolding and migrations.
- Teams wanting integrated validation and security helpers in a mature framework.
## When to avoid
- Tiny services that need only routing and middleware with no ORM or templating layer.
- Non-PHP stacks where introducing PHP adds a separate runtime to operate.
## Installation and setup
Create the CakePHP application skeleton with Composer:

```bash
composer create-project cakephp/app my_app
cd my_app
bin/cake server
```
## Configuration and usage
Connect a health route and handle it in a controller:

```php
<?php
// config/routes.php
$routes->connect('/health', ['controller' => 'Health', 'action' => 'index']);
```
```php
<?php
// src/Controller/HealthController.php
namespace App\Controller;

class HealthController extends AppController
{
    public function index()
    {
        $this->response = $this->response->withType('json')->withStringBody(json_encode(['ok' => true]));
        return $this->response;
    }
}
```
## Limitations and trade-offs
- Convention-over-configuration speeds CRUD work but couples code to CakePHP patterns.
- ORM association and marshalling rules must be learned to model non-trivial schemas.
- Application skeleton upgrades require merge discipline for custom changes.
## Security and trust
- Run composer audit, keep CSRF and security components enabled, and validate all inputs.
- Never expose configuration or webroot-adjacent secrets; serve production traffic over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Check the official CakePHP book for the adopted major; majors change PHP and ORM requirements.
- Exact latest-stable patches are in Unknowns; pin CakePHP and PHP versions together and test upgrades.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | CakePHP is distributed under the MIT License in the cakephp/cakephp repository on GitHub; the official site also states CakePHP is licensed under the MIT license. | https://github.com/cakephp/cakephp | 2026-12-11 |
| `ev-002` | Official CakePHP book covers installation, routing, controllers, ORM, views, migrations, validation, security, and Bake. | https://book.cakephp.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable CakePHP major and patch were not verified in this revision; check the official CakePHP releases. Exact PHP version floor for the adopted CakePHP release was not pinned in this revision.
