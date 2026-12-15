---
schema_version: "2.0.0"
id: "tech:php"
record_revision: 2
kind: "language"
name: "PHP"
aliases: []
summary: "Dynamic scripting language executed on the web server, powering a large share of dynamic websites and CMS backends."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "runtime", "cross-platform"]
maintainer: {"name": "PHP Group", "type": "community", "url": "https://www.php.net"}
external_ids:
  github_repo: "php/php-src"
links:
  official_site: "https://www.php.net"
  documentation: "https://www.php.net/docs.php"
  repository: "https://github.com/php/php-src"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "PHP-3.01", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "PHP-3.01 licensed open-source language and interpreter.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Mainstream execution is server-side via PHP-FPM/mod_php; CLI SAPIs also exist."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "8.6.0", "lts": null, "tracked_majors": [{"major": "8", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build traditional server-rendered web applications or CMS-backed sites (WordPress, Drupal, Laravel) on shared or PHP-FPM hosting."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a statically typed language with strong compile-time guarantees, or a non-web domain where PHP tooling is thin."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Ubiquitous cheap hosting and a huge framework ecosystem come with type-juggling pitfalls and a large legacy-code surface."
      evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The php/php-src repository LICENSE states PHP is licensed under the PHP License version 3.01.", "source_url": "https://github.com/php/php-src/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official PHP manual documents PHP as a server-side scripting language embedded in HTML and run on the web server.", "source_url": "https://www.php.net/docs.php", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "The official php.net releases page lists PHP 8.6.0 (released 19 Nov 2026) as the latest stable PHP release.", "source_url": "https://www.php.net/releases/", "source_tier": "tier1_official_primary", "version_scope": "8.6.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Symfony migration documentation explains upgrading when a Symfony release requires a newer PHP version than the existing application supports."
    source_url: "https://symfony.com/doc/current/migration.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: []
spec:
  paradigms: ["imperative", "object-oriented", "functional", "procedural"]
  typing_discipline: "dynamic, weak/gradual with declared scalar types and strict_types mode"
  memory_model: "reference counting plus cycle garbage collection"
  execution_modes: ["interpreted", "bytecode_vm", "just_in_time"]
  standard_body: "PHP Group"
  package_ecosystems: ["Packagist (Composer)"]
  interop_targets: ["C extensions", "FFI", "databases via PDO"]
  edition_or_spec: null
relationships:
  - target_id: tech:symfony
    relation: works_with
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: "tech:laravel"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Laravel is a PHP framework whose applications execute on the PHP interpreter."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:wordpress"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "WordPress is a PHP application that executes on the PHP interpreter."
    status: "verified"
    evidence_ids: ["ev-002"]
---

# PHP

## Overview
PHP is a dynamic server-side scripting language executed by an interpreter (Zend Engine) typically behind a web server via PHP-FPM. It offers a large standard library, loose-to-gradual typing, and a mature framework and CMS ecosystem. Modern PHP adds scalar type declarations, `strict_types`, enums, and fibers on top of its procedural heritage.

## When to use
- You build traditional server-rendered web applications or CMS-backed sites (WordPress, Drupal, Laravel) on shared or PHP-FPM hosting.
- Server-rendered websites, WordPress/Drupal backends, and Laravel/Symfony applications on conventional hosting.

## When to avoid
- You need a statically typed language with strong compile-time guarantees, or a non-web domain where PHP tooling is thin.
- New long-running, typed service architectures where a statically typed language fits the team and constraints better.

## Installation and setup
Install the PHP CLI from your distribution (hosting images usually ship PHP-FPM instead):
```bash
sudo apt install -y php-cli
php --version
```

## Configuration and usage
A minimal PHP script:
```php
<?php
declare(strict_types=1);

echo "Hello from PHP\n";
```

## Limitations and trade-offs
- Weak typing and type juggling historically demand `strict_types` and careful comparisons.
- Per-request process isolation (FPM) resets state each request, which shapes framework and caching design.
- Ubiquitous cheap hosting and a huge framework ecosystem come with type-juggling pitfalls and a large legacy-code surface.

## Security and trust
- Web-facing PHP is a top attack surface: escape output, use prepared statements, and keep extensions patched.
- Disable dangerous functions in shared hosting and review `php.ini` (`expose_php`, error display) before production.

## Version notes
- PHP follows major.minor release trains with security backports; latest stable is PHP 8.6.0 (released 19 Nov 2026, per php.net/releases/).
- Honor each minor series end-of-life date; frameworks increasingly require a recent minor.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The php/php-src repository LICENSE states PHP is licensed under the PHP License version 3.01. | github.com/php/php-src/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The official PHP manual documents PHP as a server-side scripting language embedded in HTML and run on the web server. | www.php.net/docs.php | 2026-12-11 |
| `ev-003` | The official php.net releases page lists PHP 8.6.0 (released 19 Nov 2026) as the latest stable PHP release. | www.php.net/releases/ | 2026-12-12 |
