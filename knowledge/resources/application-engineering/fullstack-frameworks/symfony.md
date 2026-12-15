---
schema_version: "2.0.0"
id: "tech:symfony"
record_revision: 2
kind: "framework"
name: "Symfony"
aliases: ["Symfony PHP"]
summary: "PHP full-stack framework providing routing, controllers, Twig templates, Doctrine integration, security, and reusable components for web applications."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "fullstack", "http-framework", "orm", "ssr", "routing"]
maintainer: {name: "Symfony community", type: "community", url: "https://symfony.com"}
external_ids: {context7_id: "/symfony/symfony", github_repo: "symfony/symfony"}
links: {official_site: "https://symfony.com", documentation: "https://symfony.com/doc/current/setup.html", repository: "https://github.com/symfony/symfony", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.2.1"
  lts: null
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2022-09-30'
      eol_at: '2023-11-21'
    - major: '5'
      status: maintenance
      released_at: '2022-09-30'
    - major: '6'
      status: maintenance
      released_at: '2022-09-30'
    - major: '7'
      status: supported
      released_at: '2023-11-29'
    - major: '8'
      status: current
      released_at: '2025-11-27'
fit:
  use_when:
    - {statement: "You build PHP web apps/APIs needing routing, security, forms/templates, and Doctrine ORM integration.", evidence_ids: ["ev-002"]}
    - {statement: "You want reusable components and a mature ecosystem for conventional server-rendered products.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is Node/TypeScript or Python and adding PHP is an extra runtime to operate.", evidence_ids: ["ev-002"]}
    - {statement: "You need a minimalist microservice with no full-stack structure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Symfony components and conventions accelerate PHP products, but the framework surface is large and upgrade-paced.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:laravel", relation: "alternative_to", status: "conditional", conditions: "Symfony and Laravel are both full-stack PHP frameworks with different conventions and ecosystems.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Symfony applications run on PHP.", evidence_ids: ["ev-002"]}
  - target_id: "tech:composer"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Symfony projects are created and dependencies managed with Composer (composer create-project symfony/skeleton)."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Use Symfony security (firewalls/CSRF), run composer audit, and keep PHP/Symfony patched."
evidence:
  - {id: "ev-001", claim: "Symfony is distributed under the MIT License in the symfony/symfony repository on GitHub.", source_url: "https://github.com/symfony/symfony/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Symfony setup documentation covers creating projects, routing, controllers, and configuration.", source_url: "https://symfony.com/doc/current/setup.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official symfony/symfony GitHub release v8.2.1 confirms latest stable version 8.2.1.", source_url: "https://github.com/symfony/symfony/releases/tag/v8.2.1", source_tier: "tier1_official_primary", version_scope: "8.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official symfony/symfony GitHub releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/symfony/symfony/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Symfony releases page lists Symfony framework releases."
    source_url: "https://symfony.com/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Symfony setup documentation instructs creating projects with composer create-project symfony/skeleton."
    source_url: "https://symfony.com/doc/current/setup.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Symfony releases."
  - "Exact current LTS version support window was not pinned in this revision."
spec:
  domain: "fullstack_web"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP-FPM/mod_php request-response with Twig server rendering"
  install_command: "composer create-project symfony/skeleton my-project"
  routing_model: "annotation_attribute_routes"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker", "cloud"]
  built_in_capabilities: ["routing", "security_firewalls", "twig_templates", "forms", "doctrine_integration", "console_cli"]
  starter_cli: "composer create-project symfony/skeleton"
---

# Symfony

## Overview
Symfony is a PHP web application framework made of reusable components and a full-stack bundle system. It provides routing, controllers, Twig templates, security firewalls, forms, console tooling, and first-class Doctrine ORM integration.

## When to use
- PHP products needing an integrated framework and component ecosystem.
- Server-rendered apps and APIs with Doctrine-backed data models.

## When to avoid
- Non-PHP stacks where introducing PHP adds an operated runtime.
- Tiny services needing minimal structure.

## Installation and setup
Create a Symfony skeleton project with Composer:

```bash
composer create-project symfony/skeleton my-project
cd my-project
symfony server:start
```

## Configuration and usage
A controller route:

```php
<?php

namespace App\Controller;

use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class HelloController
{
    #[Route('/hello')]
    public function index(): Response
    {
        return new Response('Hello from Symfony');
    }
}
```

## Limitations and trade-offs
- Symfony components and conventions accelerate PHP products, but the framework surface is large and upgrade-paced.
- Large framework surface and release cadence require upgrade discipline.
- Configuration/bundles are powerful but can hide wiring from newcomers.

## Security and trust
- Use Symfony security (firewalls/CSRF), run composer audit, and keep PHP/Symfony patched.
- Configure firewalls/CSRF, run composer audit, and never expose .env through the web root.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Symfony ships feature releases plus periodic LTS releases; check support windows before adopting.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Symfony is distributed under the MIT License in the symfony/symfony repository on GitHub. | https://github.com/symfony/symfony/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Symfony setup documentation covers creating projects, routing, controllers, and configuration. | https://symfony.com/doc/current/setup.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Symfony releases. Exact current LTS version support window was not pinned in this revision.
