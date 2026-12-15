---
schema_version: "2.0.0"
id: "tech:joomla"
record_revision: 2
kind: "framework"
name: "Joomla"
aliases: ["Joomla CMS"]
summary: "PHP content management framework and application platform providing site administration, extensions, templates, users, and content workflows for websites and intranets."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "fullstack", "ssr", "gpl", "extensible"]
maintainer: {name: "Joomla Project", type: "community", url: "https://www.joomla.org"}
external_ids: {github_repo: "joomla/joomla-cms"}
links: {official_site: "https://www.joomla.org", documentation: "https://docs.joomla.org", repository: "https://github.com/joomla/joomla-cms", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later licensed open-source project; comply with GPL terms when distributing modified Joomla code."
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
  latest_stable: "6.2.2"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2021-08-17'
      eol_at: '2023-08-17'
    - major: '4'
      status: eol
      released_at: '2021-08-17'
      snapshot_path: "knowledge/versions/tech-joomla/4.md"
      migration_url: "https://endoflife.date/api/v1/products/joomla/releases/3"
      eol_at: '2025-10-14'
    - major: '5'
      status: maintenance
      released_at: '2023-10-17'
    - major: '6'
      status: current
      released_at: '2025-10-14'
fit:
  use_when:
    - {statement: "You want a GPL PHP CMS platform with administration, extensions, templates, and user management for websites or intranets.", evidence_ids: ["ev-002"]}
    - {statement: "Your organisation wants Joomla's content workflows and extension ecosystem rather than a bespoke build.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a headless-only API CMS with no server-rendered administration.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers a different PHP CMS ecosystem such as TYPO3, Drupal, or WordPress.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Joomla gives a complete GPL application platform, traded against extension quality variance and PHP operations you run yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Joomla CMS is a PHP application run on a PHP web server with a database.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress centres on blogs and sites with a theme and plugin ecosystem; Joomla provides a broader application platform with ACL and components.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Joomla requires a PHP server with a database; MySQL is one of the supported databases alongside MariaDB and PostgreSQL."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Protect the Joomla administrator with strong accounts and two-factor authentication, vet extensions as PHP code, keep Joomla patched, and back up database and media."
evidence:
  - {id: "ev-001", claim: "Joomla CMS is distributed under the GNU General Public License v2.0 or later in the joomla/joomla-cms repository on GitHub.", source_url: "https://github.com/joomla/joomla-cms/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Joomla documentation covers installation, administration, templates, extensions, users, and content workflows.", source_url: "https://docs.joomla.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official joomla/joomla-cms release 6.2.2 confirms latest stable version 6.2.2.", source_url: "https://github.com/joomla/joomla-cms/releases/tag/6.2.2", source_tier: "tier1_official_primary", version_scope: "6.2.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official joomla/joomla-cms releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/joomla/joomla-cms/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official joomla/joomla-cms tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/joomla/joomla-cms/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Joomla CMS README states Joomla requires a server with PHP and either MySQL, MariaDB or PostgreSQL."
    source_url: "https://github.com/joomla/joomla-cms/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Joomla releases."
  - "Joomla extension ecosystem maintenance per extension was not pinned here."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response with server-rendered templates and administration"
  install_command: "git clone https://github.com/joomla/joomla-cms.git joomla-cms"
  routing_model: "template_routing"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["admin_panel", "extensions", "templates", "user_management", "workflows"]
  starter_cli: null
---

# Joomla

## Overview
Joomla is a free, open-source content management system and application platform written in PHP under the GPL. It provides site administration, templates, extensions and components, user and permission management, and content workflows for websites and intranets.

A large extension ecosystem extends core Joomla, so extension vetting and update discipline are part of operating it.

## When to use
- Websites and intranets wanting a complete GPL CMS application platform.
- Organisations needing Joomla extensions, ACL, and content workflows out of the box.

## When to avoid
- Headless-only content architectures with no server-rendered site or admin.
- Teams that cannot vet third-party PHP extensions or run PHP hosting.

## Installation and setup
```bash
git clone https://github.com/joomla/joomla-cms.git joomla-cms
# Point a PHP web server at the checkout and run the Joomla web installer.
```

## Configuration and usage
Render an item title safely in a template override:

```php
<?php defined('_JEXEC') or die; ?>
<h1><?= htmlspecialchars($this->item->title, ENT_QUOTES, 'UTF-8') ?></h1>
```

## Limitations and trade-offs
- Extension quality and maintenance vary widely across the third-party ecosystem.
- Self-hosting means PHP, database, backup, and upgrade operations are yours.
- GPL terms apply when distributing modified Joomla code.

## Security and trust
- Use strong administrator accounts with two-factor authentication and least-privilege groups.
- Vet extensions as executable PHP and keep Joomla and extensions patched.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Joomla releases major lines with template and extension compatibility changes; pin a major and test extensions before upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Joomla CMS is distributed under the GNU General Public License v2.0 or later in the joomla/joomla-cms repository on GitHub. | https://github.com/joomla/joomla-cms/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Joomla documentation covers installation, administration, templates, extensions, users, and content workflows. | https://docs.joomla.org | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Joomla releases. Joomla extension ecosystem maintenance per extension was not pinned here.
