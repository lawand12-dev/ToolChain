---
schema_version: "2.0.0"
id: "tech:laminas"
record_revision: 2
kind: "framework"
name: "Laminas"
aliases: ["Laminas Project", "Laminas MVC"]
summary: "PHP component framework providing MVC, routing, forms, validation, caching, and PSR-based components for web applications and APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "routing", "api-first"]
maintainer: {name: "Laminas Project", type: "foundation", url: "https://getlaminas.org"}
external_ids: {github_repo: "laminas/laminas"}
links: {official_site: "https://getlaminas.org", documentation: "https://docs.laminas.dev/", repository: "https://github.com/laminas/laminas", changelog: null, pricing: null, security_advisories: null}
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
  note: "Laminas is the continuation of Zend Framework; adopt current Laminas components and MVC packages."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You need PHP MVC plus reusable PSR-based components for routing, forms, validation, caching, and HTTP you can adopt piecemeal.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain a Zend Framework-era application and want the Laminas continuation path for its components.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a single batteries-included application framework with one ORM, templates, queues, and generators integrated for you.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Node.js/TypeScript or Python and a separate PHP runtime would be extra operational surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Laminas components compose flexibly and follow PSR standards, but application structure and persistence choices are largely yours.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Laminas applications are PHP applications installed with Composer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:symfony", relation: "alternative_to", status: "conditional", conditions: "Symfony and Laminas both offer PHP components; Symfony is a full framework distribution while Laminas is component-first.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:laravel", relation: "alternative_to", status: "conditional", conditions: "Laravel integrates ORM, views, queues, and generators; Laminas composes MVC and PSR components explicitly.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run composer audit, validate inputs with Laminas filters/validators, set secure cookie flags, and keep PHP and components patched."
evidence:
  - {id: "ev-001", claim: "Laminas is distributed under the BSD 3-Clause License in the laminas/laminas repository on GitHub.", source_url: "https://github.com/laminas/laminas", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Laminas documentation covers MVC, routing, controllers, forms, filters/validation, caching, and PSR components.", source_url: "https://docs.laminas.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "The Components documentation index presents 'Components for Enterprise Applications' and lists component packages such as laminas-eventmanager and laminas-hydrator.", source_url: "https://docs.laminas.dev/components/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
  - {id: "ev-004", claim: "The MVC documentation page is headed 'MVC for Enterprise Applications' and notes the laminas-mvc components are feature-complete, in security-only maintenance mode.", source_url: "https://docs.laminas.dev/mvc/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
unknowns:
  - "Exact latest stable Laminas component versions were not verified in this revision; check the official Laminas releases."
  - "Exact PHP version floor for the adopted Laminas components was not pinned in this revision."
spec:
  domain: "web_and_api_components"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP-FPM/mod_php request-response with Laminas MVC controllers and actions, or standalone PSR-7/PSR-15 components"
  install_command: "composer require laminas/laminas-mvc"
  routing_model: "mvc_routes_to_controllers"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker", "cloud"]
  built_in_capabilities: ["mvc", "routing", "forms", "filters_validation", "caching", "psr_components"]
  starter_cli: null
---

# Laminas
## Overview
Laminas is a PHP framework project and the continuation of Zend Framework.
It provides an MVC layer plus standalone PSR-based components for routing, HTTP, forms, filters, validation, caching, and logging.
Applications can adopt the full MVC stack or compose only the components they need.
## When to use
- PHP web or API applications built on MVC plus reusable PSR components.
- Zend Framework-era codebases migrating to the maintained Laminas continuation.
## When to avoid
- Greenfield apps wanting one integrated ORM/template/queue stack chosen for them.
- Non-PHP stacks where introducing PHP adds a separate runtime to operate.
## Installation and setup
Require the MVC package with Composer in an existing PHP project:

```bash
composer require laminas/laminas-mvc
```
## Configuration and usage
A JSON health action in an MVC controller:

```php
<?php

namespace App\Controller;

use Laminas\Mvc\Controller\AbstractActionController;
use Laminas\View\Model\JsonModel;

class HealthController extends AbstractActionController
{
    public function indexAction()
    {
        return new JsonModel(['ok' => true]);
    }
}
```

Route `/health` to this action in your module route configuration.
## Limitations and trade-offs
- Component-first design leaves persistence, templating, and structure choices to the team.
- MVC plus components is two adoption modes; mixed usage needs clear conventions.
- Each component has its own version train, so dependency upgrades need testing.
## Security and trust
- Run composer audit, validate inputs with filters/validators, and set secure cookie flags.
- Never expose configuration or vendor paths through the web root; serve over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Laminas components release independently; check documentation for the adopted component set.
- Exact latest-stable patches are in Unknowns; pin component and PHP versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Laminas is distributed under the BSD 3-Clause License in the laminas/laminas repository on GitHub. | https://github.com/laminas/laminas | 2026-12-11 |
| `ev-002` | Official Laminas documentation covers MVC, routing, controllers, forms, filters/validation, caching, and PSR components. | https://docs.laminas.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable Laminas component versions were not verified in this revision; check the official Laminas releases. Exact PHP version floor for the adopted Laminas components was not pinned in this revision.
