---
schema_version: "2.0.0"
id: "tech:craft"
record_revision: 2
kind: "framework"
name: "Craft CMS"
aliases: ["Craft"]
summary: "PHP content management framework and control panel for building bespoke websites with Twig templates, element types, and structured content managed in Craft's admin interface."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "fullstack", "ssr", "extensible", "source-available"]
maintainer: {name: "Craft CMS", type: "company", url: "https://craftcms.com"}
external_ids: {github_repo: "craftcms/cms"}
links: {official_site: "https://craftcms.com", documentation: "https://craftcms.com/docs", repository: "https://github.com/craftcms/cms", changelog: null, pricing: "https://craftcms.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Craft CMS requires a commercial licence for production use; current pricing and edition terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Solo
      price_usd_month: 0
      summary: Self-hosted; free forever. For a website for you or a friend; one user account.
    - name: Team
      price_usd_month: null
      summary: Self-hosted; $279 per project, including one year of updates; updates are $99/year after that. For a small team; up to five user accounts and one user group.
    - name: Pro
      price_usd_month: null
      summary: Self-hosted; $399 per project, including one year of updates; updates are $99/year after that. For professional business or organization projects; unlimited user accounts and user groups.
    - name: Enterprise
      price_usd_month: null
      summary: For projects with specific licensing requirements; pricing is not shown. Includes first-party SAML SSO, custom license agreement, procurement support, and dedicated premium support.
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
  latest_stable: "5.12.6"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2024-12-19'
      eol_at: '2024-04-30'
    - major: '4'
      status: eol
      released_at: '2024-08-13'
      snapshot_path: "knowledge/versions/tech-craft/4.md"
      migration_url: "https://endoflife.date/api/v1/products/craft-cms/releases/3"
      eol_at: '2026-04-30'
    - major: '5'
      status: current
      released_at: '2024-08-13'
fit:
  use_when:
    - {statement: "You want a developer-led PHP CMS with a polished control panel, Twig templates, and structured element content.", evidence_ids: ["ev-002"]}
    - {statement: "Your site needs custom content types, fields, and workflows beyond a general-purpose CMS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You cannot purchase a Craft CMS production licence.", evidence_ids: ["ev-002"]}
    - {statement: "You need a free open-source CMS under OSI terms for every deployment.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Craft's element model and panel are powerful, traded against commercial licence costs and PHP hosting operations.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Craft CMS is a PHP application run on a PHP web server with a database.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is a free database CMS with a theme and plugin ecosystem; Craft is a commercial developer-led CMS built around elements and Twig.", evidence_ids: ["ev-002"]}
  - target_id: "tech:kirby"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Kirby is a proprietary flat-file PHP CMS; Craft is a database-backed developer-led PHP CMS built around structured elements and Twig."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Protect the Craft control panel with strong accounts and two-factor authentication, keep Craft and PHP patched, and back up the database and assets."
evidence:
  - {id: "ev-001", claim: "Craft CMS source is publicly available in the craftcms/cms repository under commercial licence terms, so no SPDX identifier is claimed in this record.", source_url: "https://github.com/craftcms/cms", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Craft CMS documentation covers project configuration, elements, fields, Twig templates, the control panel, and deployment.", source_url: "https://craftcms.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official craftcms/cms release 5.12.6 confirms latest stable version 5.12.6.", source_url: "https://github.com/craftcms/cms/releases/tag/5.12.6", source_tier: "tier1_official_primary", version_scope: "5.12.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official craftcms/cms releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/craftcms/cms/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official craftcms/cms LICENSE.md states the licence terms for use, copying, modification, and distribution of Craft CMS source."
    source_url: "https://raw.githubusercontent.com/craftcms/cms/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:craft: pricing.tiers (source: https://craftcms.com/pricing).'
    source_url: https://craftcms.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official craftcms/cms releases page lists versioned Craft CMS releases."
    source_url: "https://github.com/craftcms/cms/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Craft CMS releases."
  - "Current Craft CMS licence pricing and edition boundaries were not verified in this revision."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response with Twig templates and control-panel admin"
  install_command: "composer create-project craftcms/craft my-site"
  routing_model: "template_routing"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["control_panel", "twig_templates", "user_management", "element_types"]
  starter_cli: "composer create-project craftcms/craft my-site"
---

# Craft CMS

## Overview
Craft CMS is a PHP content management framework and application for bespoke websites. Editors work in the Craft control panel over content modelled as elements with custom fields, while developers render Twig templates and extend Craft with plugins and modules.

Its code is publicly visible but production use is governed by a commercial Craft licence rather than an OSI open-source licence.

## When to use
- Bespoke content sites needing structured elements and a refined editorial panel.
- Developer-led PHP projects that want Twig templating and plugin extensibility.

## When to avoid
- Budgets that cannot cover a Craft production licence.
- Sites that should use a free CMS with standard themes and plugins.

## Installation and setup
```bash
composer create-project craftcms/craft my-site
cd my-site
php craft setup
```

## Configuration and usage
Render an entry with a Twig template:

```html
{# templates/_entry.twig #}
<h1>{{ entry.title }}</h1>
<div>{{ entry.body }}</div>
```

## Limitations and trade-offs
- Commercial production licence required; Craft is not free for production sites.
- You operate PHP hosting, database, backups, and upgrades when self-hosting.
- Element-model expertise is Craft-specific and shapes content architecture.

## Security and trust
- Lock down control-panel accounts and roles, and keep Craft, plugins, and PHP patched.
- Back up the database and volume assets and serve the panel over HTTPS.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Craft CMS releases major lines with control-panel and element changes; pin a major and test upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Craft CMS source is publicly available in the craftcms/cms repository under commercial licence terms, so no SPDX identifier is claimed in this record. | https://github.com/craftcms/cms | 2026-12-11 |
| `ev-002` | Official Craft CMS documentation covers project configuration, elements, fields, Twig templates, the control panel, and deployment. | https://craftcms.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Craft CMS releases. Current Craft CMS licence pricing and edition boundaries were not verified in this revision.
