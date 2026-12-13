---
schema_version: "2.0.0"
id: "tech:yii"
record_revision: 1
kind: "framework"
name: "Yii"
aliases: ["Yii PHP Framework", "Yii2"]
summary: "PHP framework providing MVC routing, ActiveRecord ORM, RBAC, caching, and code generation for web applications and REST APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "orm", "routing", "ssr"]
maintainer: {name: "YiiSoft", type: "community", url: "https://www.yiiframework.com"}
external_ids: {github_repo: "yiisoft/yii2"}
links: {official_site: "https://www.yiiframework.com", documentation: "https://www.yiiframework.com/doc/guide/2.0/en", repository: "https://github.com/yiisoft/yii2", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Yii 2 is the established line covered here; newer Yii 3 work is a separate component-based line."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.55"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2014-10-12"
fit:
  use_when:
    - {statement: "You build a PHP web app or REST API needing MVC, ActiveRecord, RBAC, caching, and Gii-generated CRUD together.", evidence_ids: ["ev-002"]}
    - {statement: "You want a performance-conscious PHP framework with a component architecture and mature extension ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a greenfield project that requires the newest Yii component-based line rather than the Yii 2 application framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Node.js/TypeScript or Python and a separate PHP runtime would be extra operational surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Yii gives integrated ORM, RBAC, and generators, but its configuration-driven components and upgrade path must be learned deliberately.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Yii 2 applications are PHP applications installed with Composer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:laravel", relation: "alternative_to", status: "conditional", conditions: "Laravel and Yii are both full-stack PHP frameworks with different conventions and ecosystems.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:symfony", relation: "alternative_to", status: "conditional", conditions: "Symfony is component-based with a service container; Yii 2 is a more integrated MVC framework with ActiveRecord.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run composer audit, keep debug mode off in production, validate inputs, set secure cookie flags, and patch Yii and PHP promptly."
evidence:
  - {id: "ev-001", claim: "The official Yii license page states Yii framework licensing terms (BSD-style conditions for the framework) on yiiframework.com.", source_url: "https://www.yiiframework.com/license", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Yii 2 guide covers installation, MVC, ActiveRecord, requests, RBAC, caching, REST, and Gii code generation.", source_url: "https://www.yiiframework.com/doc/guide/2.0/en", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms yiisoft/yii2 latest stable version 2.0.55 (accessed 2026-12-12).","source_url":"https://github.com/yiisoft/yii2/releases/tag/2.0.55","source_tier":"tier2_registry_advisory","version_scope":"2.0.55","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:yii: versions.tracked_majors (source: https://github.com/yiisoft/yii2/releases).'
    source_url: https://github.com/yiisoft/yii2/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Yii 2 patch version was not verified in this revision; check the official Yii releases."
  - "Adoption status and release cadence of the separate Yii 3 line were not pinned in this revision."
spec:
  domain: "fullstack_web_and_api"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP-FPM/mod_php request-response with MVC controllers and ActiveRecord models (server-rendered or REST JSON)"
  install_command: "composer create-project yiisoft/yii2-app-basic myapp"
  routing_model: "url_rules_to_controllers"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker", "cloud"]
  built_in_capabilities: ["mvc", "activerecord_orm", "rbac", "caching", "rest_api", "gii_code_generation"]
  starter_cli: "composer create-project yiisoft/yii2-app-basic"
---

# Yii
## Overview
Yii is a PHP framework for web applications and REST APIs.
Yii 2 provides an MVC structure, ActiveRecord ORM, role-based access control, caching, validation, and the Gii code generator for CRUD scaffolding.
Its component-based configuration lets applications swap behaviours and services explicitly.
## When to use
- PHP applications or APIs needing ORM, RBAC, caching, and generated CRUD in one framework.
- Teams wanting a performance-conscious framework with a mature extension ecosystem.
## When to avoid
- Greenfield work that specifically requires the newer component-based Yii 3 line.
- Non-PHP stacks where introducing PHP adds a separate runtime to operate.
## Installation and setup
Create the basic Yii application skeleton with Composer:

```bash
composer create-project yiisoft/yii2-app-basic myapp
cd myapp
php yii serve
```
## Configuration and usage
A JSON health action in a Yii controller:

```php
<?php

namespace app\controllers;

use yii\web\Controller;
use yii\web\Response;

class HealthController extends Controller
{
    public function actionIndex()
    {
        \Yii::$app->response->format = Response::FORMAT_JSON;
        return ['ok' => true];
    }
}
```
## Limitations and trade-offs
- Configuration-driven components are powerful but must be learned and reviewed.
- Yii 2 and the separate Yii 3 line have different structures; do not mix assumptions.
- Gii-generated code still needs security review before production use.
## Security and trust
- Run composer audit, keep `YII_DEBUG` off in production, and validate all inputs.
- Never expose configuration or runtime files through the web root; serve over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Yii 2 is the established application-framework line; check the official guide for the adopted release.
- Exact latest-stable patches are in Unknowns; pin Yii, extensions, and PHP versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official Yii license page states Yii framework licensing terms (BSD-style conditions for the framework) on yiiframework.com. | https://www.yiiframework.com/license | 2026-12-11 |
| `ev-002` | Official Yii 2 guide covers installation, MVC, ActiveRecord, requests, RBAC, caching, REST, and Gii code generation. | https://www.yiiframework.com/doc/guide/2.0/en | 2026-12-11 |

**Unknowns:** Exact latest stable Yii 2 patch version was not verified in this revision; check the official Yii releases. Adoption status and release cadence of the separate Yii 3 line were not pinned in this revision.
