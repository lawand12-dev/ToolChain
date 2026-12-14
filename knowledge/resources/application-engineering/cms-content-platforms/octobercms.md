---
schema_version: "2.0.0"
id: "tech:octobercms"
record_revision: 1
kind: "framework"
name: "October CMS"
aliases: ["October"]
summary: "Self-hosted PHP CMS built on Laravel providing a backend panel, Twig templating, plugins, and themes for building websites."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "fullstack", "ssr", "source-available"]
maintainer: {name: "October CMS", type: "company", url: "https://octobercms.com"}
external_ids: {github_repo: "octobercms/october"}
links: {official_site: "https://octobercms.com", documentation: "https://docs.octobercms.com/", repository: "https://github.com/octobercms/october", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "October CMS installation requires a license key per official docs; confirm current October CMS pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: One Free License
      price_usd_month: 0
      summary: Free; one year of system updates included, extendable for $39/year afterwards.
    - name: Buy a Single License
      price_usd_month: null
      summary: $39 per license; one year of system updates included, extendable for $39/year afterwards.
    - name: Subscribe for Unlimited Licenses
      price_usd_month: 26
      summary: $26 per month, billed annually ($312 annually); unlimited licenses.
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
  latest_stable: "4.4.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2022-01-02'
    - major: '3'
      status: unknown
      released_at: '2022-05-11'
    - major: '4'
      status: current
      released_at: '2025-09-21'
fit:
  use_when:
    - {statement: "You build PHP websites with an editorial backend panel, Twig themes, and plugins on a Laravel foundation.", evidence_ids: ["ev-002"]}
    - {statement: "You want a self-hosted CMS whose backend UI and content models are code/extensible.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a headless API-only CMS with no server-rendered backend panel.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot accept October CMS license-key/EULA terms for production use.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "October CMS combines a friendly backend with Laravel underneath, but its EULA/license-key model and PHP hosting duties must be accepted.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:laravel", relation: "requires", status: "verified", conditions: "October CMS is a self-hosted CMS platform based on the Laravel PHP framework.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "October CMS is a PHP application installed and managed with Composer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is the general-purpose PHP CMS ecosystem; October CMS is a Laravel-based platform with Twig themes and plugins.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "October backend and plugin code run on your PHP server; keep October/PHP/Composer dependencies patched and protect backend accounts."
evidence:
  - {id: "ev-001", claim: "October CMS is distributed under its own EULA (LICENSE.md) in octobercms/october, so no single SPDX identifier is claimed here.", source_url: "https://github.com/octobercms/october/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official October CMS documentation covers installation with Composer, Twig templates, plugins, themes, and the backend guide.", source_url: "https://docs.octobercms.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms octobercms/october latest stable version 4.4.0 (accessed 2026-12-12).","source_url":"https://github.com/octobercms/october/releases/tag/v4.4.0","source_tier":"tier2_registry_advisory","version_scope":"4.4.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Source-available October CMS requires a production licence: $39 per licence (each website needs its own), perpetual for versions downloaded while active, with complimentary first-year licence for new accounts, per official…", "source_url": "https://octobercms.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:octobercms: versions.tracked_majors (source: https://github.com/octobercms/october/releases).'
    source_url: https://github.com/octobercms/october/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:octobercms: license.spdx (source: https://raw.githubusercontent.com/octobercms/october/HEAD/LICENSE.md).'
    source_url: https://raw.githubusercontent.com/octobercms/october/HEAD/LICENSE.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:octobercms: pricing.tiers (source: https://octobercms.com/pricing).'
    source_url: https://octobercms.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/octobercms/october/releases?per_page=100&page=1). github releases octobercms/october: major 2 last tag v2.2.0 published 2022-03-04; major 4 fir…'
    source_url: https://api.github.com/repos/octobercms/october/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official October CMS releases."
  - "Current license-key pricing and plan boundaries were not verified in this revision."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response with Twig server-rendered themes and backend panel"
  install_command: "composer create-project october/october myoctober"
  routing_model: "cms_pages_and_routes"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["backend_panel", "twig_templates", "plugins", "themes", "media_manager"]
  starter_cli: "composer create-project october/october"
---

# October CMS

## Overview
October CMS is a self-hosted PHP content management system based on Laravel. It provides an editorial backend panel, Twig-based themes and CMS pages, plugins extending models and backends, and a media manager, with installation via Composer and a required license key.

## When to use
- PHP websites needing an editorial backend plus code-driven themes/plugins.
- Laravel-familiar teams wanting a CMS layer without WordPress conventions.

## When to avoid
- Headless/API-first content products with no backend panel (Strapi/content platforms).
- Teams unwilling to accept October's EULA/license-key terms.

## Installation and setup
Create an October project with Composer, then install with artisan (a license key is required):
```bash
composer create-project october/october myoctober
cd myoctober
php artisan october:install
```

## Configuration and usage
A CMS page template using October's Twig page variables:
```twig
url = "/hello"
==
<h1>{{ this.page.title }}</h1>
<p>Rendered by an October CMS page.</p>
```

## Limitations and trade-offs
- Proprietary EULA and license key: confirm production terms before adopting.
- You operate PHP hosting, database, backups, and October/plugin upgrades.
- Twig/Laravel knowledge is required for deep customization.

## Security and trust
- October backend and plugin code run on your PHP server; keep October/PHP/Composer dependencies patched and protect backend accounts.
- Restrict backend users by role, keep plugins patched, and never expose .env or storage through the web root.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- October CMS releases major lines documented by version (3.x/4.x/5.x docs); pin a line and test plugin upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | October CMS is distributed under its own EULA (LICENSE.md) in octobercms/october, so no single SPDX identifier is claimed here. | https://github.com/octobercms/october/blob/HEAD/LICENSE.md | 2026-12-11 |
| `ev-002` | Official October CMS documentation covers installation with Composer, Twig templates, plugins, themes, and the backend guide. | https://docs.octobercms.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official October CMS releases. Current license-key pricing and plan boundaries were not verified in this revision.
