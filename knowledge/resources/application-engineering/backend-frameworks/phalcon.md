---
schema_version: "2.0.0"
id: "tech:phalcon"
record_revision: 1
kind: "framework"
name: "Phalcon"
aliases: ["Phalcon PHP Framework"]
summary: "PHP framework implemented as a C extension providing MVC routing, ORM, caching, and Volt templates with native-code performance characteristics."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "routing", "orm", "performance"]
maintainer: {name: "Phalcon Contributors", type: "community", url: "https://phalcon.io"}
external_ids: {github_repo: "phalcon/cphalcon"}
links: {official_site: "https://phalcon.io", documentation: "https://docs.phalcon.io/", repository: "https://github.com/phalcon/cphalcon", changelog: null, pricing: null, security_advisories: null}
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
  note: "Phalcon is a C extension loaded into PHP; host PHP-ABI compatibility must be checked before adoption."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.24.2"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2016-07-29'
    - major: '4'
      status: unknown
      released_at: '2019-12-21'
    - major: '5'
      status: current
      released_at: '2022-09-22'
fit:
  use_when:
    - {statement: "You need a PHP MVC framework whose core runs as a compiled C extension for performance on suitable PHP hosts.", evidence_ids: ["ev-002"]}
    - {statement: "You can operate PHP extension builds and versions deliberately in your deployment pipeline.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You deploy only to shared hosting or images where you cannot install or match a PHP C extension build.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is pure-PHP tooling (Composer-only) and an extension ABI constraint would block upgrades.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Phalcon gains speed from compiled C code, traded against extension/ABI coupling and narrower hosting choices.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Phalcon runs as a PHP extension loaded by the PHP runtime.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:laravel", relation: "alternative_to", status: "conditional", conditions: "Laravel is pure PHP with Composer delivery; Phalcon is a compiled PHP extension framework.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:slim", relation: "alternative_to", status: "conditional", conditions: "Slim is a minimal pure-PHP micro-framework; Phalcon is a full MVC framework delivered as a C extension.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Match the Phalcon extension build to the PHP ABI, run composer audit, validate inputs, and patch PHP and the extension together."
evidence:
  - {id: "ev-001", claim: "Phalcon is distributed under the BSD 3-Clause License in the phalcon/cphalcon repository on GitHub.", source_url: "https://github.com/phalcon/cphalcon", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Phalcon documentation covers installation as a PHP extension, MVC, routing, ORM, Volt templates, and caching.", source_url: "https://docs.phalcon.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms phalcon/cphalcon latest stable version 5.24.2 (accessed 2026-12-12).","source_url":"https://github.com/phalcon/cphalcon/releases/tag/v5.24.2","source_tier":"tier2_registry_advisory","version_scope":"5.24.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:phalcon: versions.tracked_majors (source: https://github.com/phalcon/cphalcon/releases).'
    source_url: https://github.com/phalcon/cphalcon/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/phalcon/cphalcon/releases?per_page=100&page=1). github releases phalcon/cphalcon: major 3 last tag v3.4.5 published 2019-10-30; major 5 first t…'
    source_url: https://api.github.com/repos/phalcon/cphalcon/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Phalcon version and supported PHP versions were not verified in this revision; check the official Phalcon installation docs."
  - "Exact Phalcon 5 versus newer release-line adoption guidance was not pinned in this revision."
spec:
  domain: "fullstack_web_and_api"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response with the framework core running as a compiled C extension (MVC or Micro app) and Volt templates"
  install_command: "pecl install phalcon"
  routing_model: "router_to_controllers_or_micro_handlers"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker", "cloud"]
  built_in_capabilities: ["mvc_micro", "routing", "orm_models", "volt_templates", "caching", "c_extension_core"]
  starter_cli: null
---

# Phalcon
## Overview
Phalcon is a PHP framework implemented as a C extension loaded into the PHP runtime.
Unusually for PHP, the framework core is compiled C code rather than pure PHP, with an MVC layer, a Micro application mode, ORM models, Volt templates, routing, and caching.
That delivery model changes how you install, deploy, and upgrade it.
## When to use
- PHP applications that can run a compiled extension matched to their PHP build.
- Teams that want MVC/Micro modes with ORM and templating in one framework.
## When to avoid
- Shared hosting or managed PHP images where custom extensions cannot be installed.
- Projects that need Composer-only delivery with no PHP ABI coupling.
## Installation and setup
Install the extension with PECL, matching your PHP version, then enable it:

```bash
pecl install phalcon
php -m | grep -i phalcon
```
## Configuration and usage
A minimal Phalcon Micro application:

```php
<?php

$app = new \Phalcon\Mvc\Micro();

$app->get('/health', function () {
    return json_encode(['ok' => true]);
});

echo $app->handle();
```
## Limitations and trade-offs
- The C extension must match the PHP ABI and OS/architecture of every runtime.
- Debugging and profiling native extension code differs from pure-PHP frameworks.
- Hosting choices narrow when extension installation is restricted.
## Security and trust
- Match extension builds to PHP ABI, run composer audit, and validate all inputs.
- Patch PHP and the Phalcon extension together; an ABI mismatch can break deploys.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Check official Phalcon installation docs for the extension matching your PHP version.
- Exact latest-stable versions are in Unknowns; do not assume a Composer package alone suffices.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Phalcon is distributed under the BSD 3-Clause License in the phalcon/cphalcon repository on GitHub. | https://github.com/phalcon/cphalcon | 2026-12-11 |
| `ev-002` | Official Phalcon documentation covers installation as a PHP extension, MVC, routing, ORM, Volt templates, and caching. | https://docs.phalcon.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable Phalcon version and supported PHP versions were not verified in this revision; check the official Phalcon installation docs. Exact Phalcon 5 versus newer release-line adoption guidance was not pinned in this revision.
