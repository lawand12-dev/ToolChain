---
schema_version: "2.0.0"
id: "tech:kirby"
record_revision: 2
kind: "framework"
name: "Kirby CMS"
aliases: ["Kirby"]
summary: "File-based PHP CMS with no database that provides a Panel admin interface, blueprints, and flexible templates for content-driven sites."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "fullstack", "source-available", "ssr"]
maintainer: {name: "Kirby", type: "company", url: "https://getkirby.com"}
external_ids: {github_repo: "getkirby/kirby"}
links: {official_site: "https://getkirby.com", documentation: "https://getkirby.com/docs", repository: "https://github.com/getkirby/kirby", changelog: null, pricing: "https://getkirby.com/license/", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Kirby requires a purchased license for production use per its license agreement; confirm current Kirby pricing."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Kirby Basic
      price_usd_month: null
      summary: 'One-time license for a single site; $109 (discounted price shown: $85 per site). For individuals and small teams with total annual revenue/funding below €1 million (~$1.1M); includes 3 years of feature updates.'
    - name: Kirby Enterprise
      price_usd_month: null
      summary: 'One-time license for a single site; $385 (discounted price shown: $308 per site). For companies and organizations of any size, with no revenue limit; includes 3 years of feature updates.'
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
  latest_stable: "6.0.2"
  lts: null
  tracked_majors:
    - major: '3'
      status: unknown
      released_at: '2019-02-05'
    - major: '4'
      status: eol
      released_at: '2023-11-28'
      snapshot_path: "knowledge/versions/tech-kirby/4.md"
      migration_url: "https://endoflife.date/api/v1/products/kirby/releases/4"
      eol_at: '2026-11-28'
    - major: '5'
      status: supported
      released_at: '2025-06-24'
    - major: '6'
      status: current
      released_at: '2026-11-24'
fit:
  use_when:
    - {statement: "You want a file-based PHP CMS with no database, an editorial Panel, and blueprint-defined content.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer content as files/folders with developer-controlled templates over a database CMS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a headless API-only CMS or a large multi-editor database-backed publishing operation.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot purchase a Kirby production license.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kirby's file-based model is fast and portable, but you buy a production licence and operate PHP hosting and content-file workflows yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Kirby is a PHP CMS run on a PHP web server with the Panel and templates.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress stores content in a database with a plugin ecosystem; Kirby stores content as files with blueprints.", evidence_ids: ["ev-002"]}
  - target_id: "tech:craft"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Craft is a database-backed developer-led PHP CMS; Kirby is a proprietary flat-file PHP CMS with no database requirement."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Kirby reads content files and runs PHP templates; protect the Panel with strong accounts, keep Kirby/PHP patched, and back up content files."
evidence:
  - {id: "ev-001", claim: "Kirby's LICENSE.md states Kirby is not free and requires a purchased license for production, so no SPDX identifier is claimed.", source_url: "https://github.com/getkirby/kirby/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Kirby documentation covers installation, the Panel, blueprints, templates, and content structure for the file-based CMS.", source_url: "https://getkirby.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official getkirby/kirby release 6.0.2 confirms latest stable version 6.0.2.", source_url: "https://github.com/getkirby/kirby/releases/tag/6.0.2", source_tier: "tier1_official_primary", version_scope: "6.0.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official getkirby/kirby releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/getkirby/kirby/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official getkirby/kirby LICENSE.md is the Kirby License Agreement governing use of Kirby source."
    source_url: "https://raw.githubusercontent.com/getkirby/kirby/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official getkirby/kirby releases page lists versioned Kirby releases."
    source_url: "https://github.com/getkirby/kirby/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:kirby: pricing.tiers (source: https://getkirby.com/buy).'
    source_url: https://getkirby.com/buy
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Kirby releases."
  - "Current Kirby license pricing and terms were not verified beyond the LICENSE.md requirement to purchase one."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response rendering file-based content through templates"
  install_command: "composer create-project getkirby/plainkit my-site"
  routing_model: "template_routing"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["panel_admin", "blueprints", "file_content", "templates", "users_and_roles"]
  starter_cli: "composer create-project getkirby/plainkit"
---

# Kirby CMS

## Overview
Kirby is a file-based PHP CMS with no database. Content lives as structured files and folders defined by blueprints, editors work in the Kirby Panel, and developers render PHP templates. Kirby's license requires purchasing a license for production use.

## When to use
- Content sites wanting database-free, version-controllable content files and a polished Panel.
- Developer-led sites where blueprints/templates beat database CMS conventions.

## When to avoid
- Headless API-first multi-channel publishing (use a headless CMS).
- Budgets that cannot cover a Kirby production license.

## Installation and setup
Start from the Kirby Plainkit with Composer:
```bash
composer create-project getkirby/plainkit my-site
cd my-site
php -S localhost:8000 -t public
```

## Configuration and usage
Render a page title and text in a Kirby template:
```php
<?php /// site/templates/default.php ?>
<h1><?= $page->title() ?></h1>
<div><?= $page->text() ?></div>
```

## Limitations and trade-offs
- Commercial production license required; Kirby is not free for production.
- File-based content needs Git/backup discipline for multi-editor safety.
- Scale-out publishing workflows differ from database CMS platforms.

## Security and trust
- Kirby reads content files and runs PHP templates; protect the Panel with strong accounts, keep Kirby/PHP patched, and back up content files.
- Lock down Panel accounts and roles, and keep PHP/Kirby/plugins patched.
- License status is unknown in SPDX terms (see ev-001, which requires a purchased licence); product claims are evidenced by ev-002.

## Version notes
- Kirby releases major lines with Panel/blueprint changes; pin a major and test template upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Kirby's LICENSE.md states Kirby is not free and requires a purchased license for production, so no SPDX identifier is claimed. | https://github.com/getkirby/kirby/blob/HEAD/LICENSE.md | 2026-12-11 |
| `ev-002` | Official Kirby documentation covers installation, the Panel, blueprints, templates, and content structure for the file-based CMS. | https://getkirby.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Kirby releases. Current Kirby license pricing and terms were not verified beyond the LICENSE.md requirement to purchase one.
