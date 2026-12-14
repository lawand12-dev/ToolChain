---
schema_version: "2.0.0"
id: "tech:composer"
record_revision: 1
kind: "runtime_toolchain"
name: "Composer"
aliases: []
summary: "PHP dependency manager resolving Packagist packages into a project vendor directory governed by a committed composer.lock."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "package-manager", "cli-first", "cross-platform"]
maintainer: {"name": "Composer Contributors", "type": "community", "url": "https://getcomposer.org"}
external_ids:
  github_repo: "composer/composer"
links:
  official_site: "https://getcomposer.org"
  documentation: "https://getcomposer.org/doc/"
  repository: "https://github.com/composer/composer"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Resolves from Packagist by default; installs into vendor/ with PSR-4 autoloading."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"2.11.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-04-05","eol_at":"2026-05-30"},{"major":"2","status":"current","released_at":"2020-10-24"}]}
fit:
  use_when:
    - statement: "You build PHP applications or libraries and need Packagist dependency resolution, autoloading, and a committed composer.lock."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You work outside PHP, or you need system-package management rather than per-project PHP libraries."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Standard PHP dependency workflow versus per-project vendor trees and plugin/script execution risks at install time."
      evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": "Packagist", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Composer plugins and scripts run at install time: allow-plugins gate them; run `composer audit` and commit composer.lock."}
evidence:
  - {"id": "ev-001", "claim": "The composer/composer repository LICENSE states Composer is distributed under the MIT License.", "source_url": "https://github.com/composer/composer/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Composer documentation describes Composer as a dependency manager for PHP that pulls libraries from Packagist.", "source_url": "https://getcomposer.org/doc/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.11.4 confirmed via Official composer/composer GitHub latest release tag 2.11.4; Packagist composer/composer newest version 2.11.4 agrees. (accessed 2026-12-12).", "source_url": "https://github.com/composer/composer/releases/tag/2.11.4", "source_tier": "tier1_official_primary", "version_scope": "2.11.4", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:composer: versions.tracked_majors (source: https://github.com/composer/composer/releases).'
    source_url: https://github.com/composer/composer/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:php for tech:composer: Official Composer Introduction (getcomposer.org docs, Context.dev highlight of the official URL; Craft homepage capture was clean but thin and contained no such sentence): ''Composer…'
    source_url: https://getcomposer.org/doc//00-intro.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:git for tech:composer: Official Composer Introduction (getcomposer.org docs, Context.dev highlight of the official URL): ''Composer integrates seamlessly with Fossil, Git, Mercurial, Perforce and…'
    source_url: https://getcomposer.org/doc//00-intro.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:mercurial for tech:composer: Official Composer Introduction (getcomposer.org docs, Context.dev highlight of the official URL): ''Composer integrates seamlessly with Fossil, Git, Mercurial, Perforce and…'
    source_url: https://getcomposer.org/doc//00-intro.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:perforce for tech:composer: Official Composer Introduction (getcomposer.org docs, Context.dev highlight of the official URL): ''Composer integrates seamlessly with Fossil, Git, Mercurial, Perforce and…'
    source_url: https://getcomposer.org/doc//00-intro.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:svn for tech:composer: Official Composer Introduction (getcomposer.org docs, Context.dev highlight of the official URL): ''Composer integrates seamlessly with Fossil, Git, Mercurial, Perforce and…'
    source_url: https://getcomposer.org/doc//00-intro.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/composer/releases/1). endoflife.date product ''composer'' (https://endoflife.date/api/v1/products/composer), latest cycle ''2.11'', obser…'
    source_url: https://endoflife.date/api/v1/products/composer/releases/1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "The exact latest stable Composer minor release was not recorded; check getcomposer.org/download before pinning."
spec:
  role: "package_manager"
  target_languages: ["PHP"]
  install_methods: ["official_installer_script", "homebrew"]
  lockfile_formats: ["composer.lock"]
  supported_specs: ["Packagist", "PSR-4 autoloading"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
relationships:
  - target_id: tech:php
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:git
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:mercurial
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:perforce
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:svn
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-009"]
---

# Composer

## Overview
Composer is the standard dependency manager for PHP: `composer.json` declares requirements, resolution pulls packages from Packagist into `vendor/`, and `composer.lock` pins exact versions for reproducible installs. It also generates PSR-4 autoload maps and runs lifecycle scripts. Nearly every modern PHP framework assumes Composer-managed dependencies.

## When to use
- You build PHP applications or libraries and need Packagist dependency resolution, autoloading, and a committed composer.lock.
- Laravel/Symfony/WordPress-plugin PHP projects and libraries publishing to Packagist.

## When to avoid
- You work outside PHP, or you need system-package management rather than per-project PHP libraries.
- Non-PHP stacks, or OS-level provisioning where the distro package manager owns the software.

## Installation and setup
Install Composer with the official PHP-based installer:
```bash
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
composer --version
```

## Configuration and usage
A minimal `composer.json`:
```json
{
  "require": {
    "php": ">=8.2"
  },
  "autoload": {
    "psr-4": { "App\\": "src/" }
  }
}
```

## Limitations and trade-offs
- Scripts and plugins execute during install/update; unvetted packages are a supply-chain risk.
- `vendor/` trees duplicate dependencies per project, unlike shared system stores.
- Standard PHP dependency workflow versus per-project vendor trees and plugin/script execution risks at install time.

## Security and trust
- Keep `allow-plugins` minimal and review plugin packages before enabling them.
- Commit `composer.lock`, install with `--no-interaction` in CI, and run `composer audit` regularly.

## Version notes
- Composer follows semver on the 2.x train; exact latest stable minor was not recorded (see unknowns).
- Pin Composer in Docker/CI images; lockfiles should be regenerated only deliberately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The composer/composer repository LICENSE states Composer is distributed under the MIT License. | github.com/composer/composer/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Composer documentation describes Composer as a dependency manager for PHP that pulls libraries from Packagist. | getcomposer.org/doc/ | 2026-12-11 |

**Unknowns:** The exact latest stable Composer minor release was not recorded; check getcomposer.org/download before pinning.
