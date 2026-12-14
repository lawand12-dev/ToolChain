---
schema_version: "2.0.0"
id: "tech:slim"
record_revision: 1
kind: "framework"
name: "Slim (PHP)"
aliases: ["Slim Framework", "Slim PHP"]
summary: "PHP micro-framework for HTTP APIs and web apps providing routing, middleware, and PSR-7/PSR-15 support with a minimal core."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "api-first", "routing"]
maintainer: {name: "Slim PHP Contributors", type: "community", url: "https://www.slimframework.com"}
external_ids: {context7_id: "/slimphp/Slim", github_repo: "slimphp/Slim"}
links: {official_site: "https://www.slimframework.com", documentation: "https://www.slimframework.com/docs/v4/", repository: "https://github.com/slimphp/Slim", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "4.16.1"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2013-07-14'
    - major: '3'
      status: unknown
      released_at: '2015-12-07'
    - major: '4'
      status: current
      released_at: '2019-08-01'
fit:
  use_when:
    - {statement: "You need a minimal PHP HTTP API or microservice with routing and PSR-15 middleware you assemble yourself.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer standards-based PSR-7 requests/responses and small-surface PHP services over a full-stack framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want Laravel-style batteries included: ORM, Blade views, queues, auth scaffolding, and generators.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Node.js/TypeScript or Python and a separate PHP runtime would be extra operational surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Slim's minimal core keeps services small and explicit, but validation, persistence, templating, and structure are your choices.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Slim is a PHP framework installed and run with Composer on a PHP runtime.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:laravel", relation: "alternative_to", status: "conditional", conditions: "Laravel is a full-stack PHP framework; Slim is a minimal micro-framework for focused HTTP services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "alternative_to", status: "conditional", conditions: "Express is the analogous minimal middleware framework in the Node.js ecosystem; Slim serves the same role in PHP.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run composer audit, validate all inputs in middleware/handlers, set secure cookie flags, and keep Slim and PHP patched."
evidence:
  - {id: "ev-001", claim: "Slim is distributed under the MIT License in the slimphp/Slim repository on GitHub.", source_url: "https://github.com/slimphp/Slim", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Slim documentation covers installation, routing, middleware, PSR-7 request/response handling, and the Slim 4 application skeleton.", source_url: "https://www.slimframework.com/docs/v4/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms slimphp/Slim latest stable version 4.16.1 (accessed 2026-12-12).","source_url":"https://github.com/slimphp/Slim/releases/tag/4.16.1","source_tier":"tier2_registry_advisory","version_scope":"4.16.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:slim: versions.tracked_majors (source: https://github.com/slimphp/Slim/releases).'
    source_url: https://github.com/slimphp/Slim/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/slimphp/Slim/releases?per_page=100&page=1). github releases slimphp/Slim: major 2 last tag 2.6.3 published 2017-01-07; major 4 first tag 4.0.0…'
    source_url: https://api.github.com/repos/slimphp/Slim/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Slim patch version was not verified in this revision; check the official Slim releases."
  - "Slim 4 support horizon and any future major roadmap details were not pinned in this revision."
spec:
  domain: "http_api"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP-FPM request-response with PSR-15 middleware pipeline and PSR-7 messages"
  install_command: "composer require slim/slim slim/psr7"
  routing_model: "route_definitions_with_middleware"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker", "cloud"]
  built_in_capabilities: ["routing", "middleware", "psr7_psr15"]
  starter_cli: null
---

# Slim (PHP)

## Overview
Slim is a PHP micro-framework for building HTTP APIs and focused web applications. It provides routing, a PSR-15 middleware pipeline, and PSR-7 request/response objects with a deliberately minimal core, leaving persistence, templating, and validation to your chosen components.

## When to use
- Small PHP APIs and microservices with explicit middleware composition.
- Services that need PSR-7/PSR-15 interoperability without a full-stack framework.

## When to avoid
- Conventional server-rendered products needing integrated ORM, views, and auth scaffolding.
- Non-PHP stacks where introducing PHP adds a separate runtime.

## Installation and setup
Require Slim and a PSR-7 implementation with Composer:

```bash
composer require slim/slim slim/psr7
```

## Configuration and usage
A minimal Slim 4 application entry point:
```php
<?php
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Message\ResponseInterface as Response;
use Slim\Factory\AppFactory;
require __DIR__ . '/vendor/autoload.php';
$app = AppFactory::create();
$app->get('/health', function (Request $request, Response $response) {
    $response->getBody()->write(json_encode(['ok' => true]));
    return $response->withHeader('Content-Type', 'application/json');
});
$app->run();
```

## Limitations and trade-offs
- Minimal core means you assemble validation, persistence, logging, and error handling.
- Middleware ordering and PSR-7 details are explicit but must be learned and reviewed.
- No generators or conventions like a full-stack framework; structure is team-defined.

## Security and trust
- Run composer audit, validate all inputs in middleware/handlers, set secure cookie flags, and keep Slim and PHP patched.
- Never expose vendor or `.env` files through the web root and terminate production traffic over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Slim 4 is the current major line built on PSR-7/PSR-15; pin Slim and PSR-7 implementation versions together. Exact patches are in Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Slim is distributed under the MIT License in the slimphp/Slim repository on GitHub. | https://github.com/slimphp/Slim | 2026-12-11 |
| `ev-002` | Official Slim documentation covers installation, routing, middleware, PSR-7 request/response handling, and the Slim 4 application skeleton. | https://www.slimframework.com/docs/v4/ | 2026-12-11 |

**Unknowns:** Exact latest stable Slim patch version was not verified in this revision; check the official Slim releases. Slim 4 support horizon and any future major roadmap details were not pinned in this revision.
