---
schema_version: "2.0.0"
id: "tech:statamic"
record_revision: 1
kind: "framework"
name: "Statamic"
aliases: ["Statamic CMS"]
summary: "Laravel-based CMS providing flat-file or database content, an editorial control panel, Antlers templating, and headless API options."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "fullstack", "source-available", "ssr", "api-first"]
maintainer: {name: "Statamic", type: "company", url: "https://statamic.com"}
external_ids: {github_repo: "statamic/cms"}
links: {official_site: "https://statamic.com", documentation: "https://statamic.dev/", repository: "https://github.com/statamic/cms", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Statamic production licensing applies per Statamic terms; confirm current Statamic licensing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Core
      price_usd_month: 0
      summary: Free forever; includes one super admin user account and one content form.
    - name: Pro
      price_usd_month: null
      summary: $349 per site, includes one year of updates; updates thereafter are $99 per year. Free to use while in development.
    - name: Enterprise
      price_usd_month: null
      summary: Pricing not shown; for large enterprise organizations requiring SLAs, with dedicated premium support and custom procurement options.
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
  latest_stable: "6.44.3"
  lts: null
  tracked_majors:
    - major: '3'
      status: unknown
      released_at: '2023-10-24'
    - major: '4'
      status: eol
      released_at: '2023-08-30'
      snapshot_path: "knowledge/versions/tech-statamic/4.md"
      migration_url: "https://endoflife.date/api/v1/products/statamic/releases/4"
      eol_at: '2024-09-30'
    - major: '5'
      status: maintenance
      released_at: '2024-05-09'
    - major: '6'
      status: current
      released_at: '2026-01-28'
fit:
  use_when:
    - {statement: "You want a Laravel CMS with flat-file or database storage, a control panel, and Antlers templates.", evidence_ids: ["ev-002"]}
    - {statement: "You need traditional or headless delivery from one Laravel-based content platform.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You cannot accept Statamic's production licensing terms.", evidence_ids: ["ev-002"]}
    - {statement: "You want a Node headless CMS (Strapi) or a database-free independent PHP CMS (Kirby).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Statamic's Laravel foundation and flat-file flexibility are powerful, but production licensing and Laravel hosting/upgrades are your responsibility.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:laravel", relation: "works_with", status: "verified", conditions: "Statamic CMS is a Laravel-based CMS package installed into Laravel applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Statamic runs on PHP/Laravel and is installed with Composer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:strapi", relation: "alternative_to", status: "conditional", conditions: "Strapi is a Node.js headless CMS with REST/GraphQL; Statamic is Laravel/PHP with Antlers templates and optional APIs.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Statamic runs PHP/Laravel code and addons; restrict control-panel roles, validate Antlers output, and keep Statamic/Laravel patched."
evidence:
  - {id: "ev-001", claim: "Statamic CMS is distributed under its own LICENSE.md in statamic/cms, so no single SPDX identifier is claimed here.", source_url: "https://github.com/statamic/cms/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Statamic documentation covers installation, collections, entries, the control panel, Antlers templating, and headless/API delivery.", source_url: "https://statamic.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms statamic/cms latest stable version 6.44.3 (accessed 2026-12-12).","source_url":"https://github.com/statamic/cms/releases/tag/v6.44.3","source_tier":"tier2_registry_advisory","version_scope":"6.44.3","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Pro licence is $349 USD per site including one year of updates ($99 USD/year for updates after that); free to use while in development, per official Statamic pricing page. (accessed 2026-12-12).", "source_url": "https://statamic.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:statamic: versions.tracked_majors (source: https://github.com/statamic/cms/releases).'
    source_url: https://github.com/statamic/cms/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:statamic: license.spdx (source: https://raw.githubusercontent.com/statamic/cms/HEAD/LICENSE.md).'
    source_url: https://raw.githubusercontent.com/statamic/cms/HEAD/LICENSE.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:statamic: pricing.tiers (source: https://statamic.com/pricing).'
    source_url: https://statamic.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/statamic/releases/4). endoflife.date product ''statamic'' (https://endoflife.date/api/v1/products/statamic), latest cycle ''6'', observed…'
    source_url: https://endoflife.date/api/v1/products/statamic/releases/4
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Statamic releases."
  - "Current Statamic production licensing tiers were not verified in this revision."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "Laravel PHP request-response with Antlers server rendering; REST/GraphQL APIs optional"
  install_command: "composer create-project statamic/starter-kit my-site"
  routing_model: "antlers_templates_and_routes"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["control_panel", "collections", "antlers_templates", "flat_file_or_database", "rest_graphql_apis"]
  starter_cli: "composer create-project statamic/starter-kit"
---

# Statamic

## Overview
Statamic is a Laravel-based CMS that can store content as flat files or in a database. It provides an editorial control panel, collections and taxonomies, Antlers templating for server-rendered sites, and optional REST/GraphQL delivery for headless frontends.

## When to use
- Laravel teams wanting a CMS with control panel plus Antlers or headless APIs.
- Sites choosing flat-file content with Git, or database content at scale.

## When to avoid
- Node-first headless stacks (Strapi) or free-for-production CMS requirements.
- Teams unwilling to accept Statamic production licensing.

## Installation and setup
Create a Statamic site with Composer's starter kit:
```bash
composer create-project statamic/starter-kit my-site
cd my-site
php artisan serve
```

## Configuration and usage
An Antlers template rendering entry fields:
```antlers
<h1>{{ title }}</h1>
<div>{{ content }}</div>
{{ terms:categories }}<span>{{ title }}</span> {{ /terms:categories }}
```

## Limitations and trade-offs
- Production licensing terms must be confirmed; not an OSI-free CMS claim here.
- Laravel hosting, upgrades, cache, and backups are operational duties.
- Antlers is Statamic-specific templating to learn.

## Security and trust
- Statamic runs PHP/Laravel code and addons; restrict control-panel roles, validate Antlers output, and keep Statamic/Laravel patched.
- Limit control-panel permissions by role and audit Statamic addons before installing them.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Statamic majors track Laravel majors; pin Statamic/Laravel versions together and test addon compatibility.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Statamic CMS is distributed under its own LICENSE.md in statamic/cms, so no single SPDX identifier is claimed here. | https://github.com/statamic/cms/blob/HEAD/LICENSE.md | 2026-12-11 |
| `ev-002` | Official Statamic documentation covers installation, collections, entries, the control panel, Antlers templating, and headless/API delivery. | https://statamic.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Statamic releases. Current Statamic production licensing tiers were not verified in this revision.
