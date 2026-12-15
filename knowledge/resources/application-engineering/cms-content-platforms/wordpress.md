---
schema_version: "2.0.0"
id: "tech:wordpress"
record_revision: 2
kind: "cloud_service"
name: "WordPress"
aliases: []
summary: "Open-source PHP content management system for building blogs, sites, and applications with themes, plugins, and a large publishing ecosystem."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "mysql", "fullstack"]
maintainer: {name: "WordPress contributors", type: "community", url: "https://wordpress.org"}
external_ids: {github_repo: "WordPress/WordPress"}
links: {official_site: "https://wordpress.org", documentation: "https://developer.wordpress.org/", repository: "https://github.com/WordPress/WordPress", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-licensed open-source software; hosting, domains, and premium themes/plugins cost separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP", "JavaScript"]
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
  latest_stable: "7.2"
  lts: null
  tracked_majors:
    - major: "7"
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "You need a mature CMS for blogs, marketing sites, WooCommerce stores, or membership sites with themes and plugins.", evidence_ids: ["ev-002"]}
    - {statement: "Your editors need a familiar admin, roles, revisions, and a huge extension ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a headless API-only CMS with structured content delivered to custom frontends.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot operate PHP/MySQL hosting, plugin updates, and security hardening.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "WordPress offers unmatched ecosystem depth, but plugin/theme quality and update security are operational responsibilities.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "WordPress core is written in PHP and runs on a PHP web server.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "requires", status: "verified", conditions: "WordPress stores content in a MySQL-compatible database (MySQL or MariaDB).", evidence_ids: ["ev-002"]}
  - {target_id: "tech:woocommerce", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "WooCommerce is distributed as a plugin in the WordPress.org plugin directory for WordPress sites.", status: "verified", evidence_ids: ["ev-004"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "WordPress plugins and themes execute PHP on the server: keep core, plugins, and PHP patched and restrict admin access."
evidence:
  - {id: "ev-001", claim: "WordPress is distributed under the GNU General Public License v2 or later in the WordPress/WordPress repository on GitHub.", source_url: "https://github.com/WordPress/WordPress/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WordPress developer documentation covers themes, plugins, the REST API, hooks, and site development.", source_url: "https://developer.wordpress.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 7.2 confirmed via Official WordPress download page: 'Download WordPress 7.2'. (accessed 2026-12-12).", "source_url": "https://wordpress.org/download/", "source_tier": "tier1_official_primary", "version_scope": "7.2", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official WordPress.org plugin directory lists WooCommerce as a WordPress plugin.", source_url: "https://wordpress.org/plugins/woocommerce/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official WordPress releases."
  - "Hosted WordPress.com plan terms differ from self-hosted wordpress.org software and were not verified here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST API", "XML-RPC (legacy)", "WP-CLI"]
  auth_methods: ["Session cookies", "Application passwords", "OAuth via plugins"]
---

# WordPress

## Overview
WordPress is the dominant open-source PHP CMS. Authors publish posts and pages (or custom post types) through wp-admin, presentation comes from themes, and functionality is extended by plugins; a REST API exposes content to headless frontends.

## When to use
- Content sites, blogs, stores, and communities needing themes/plugins and editor familiarity.
- Sites where non-developer editors must publish without developer help.

## When to avoid
- API-only headless architectures with custom frontends on every channel.
- Teams unwilling to run PHP hosting and plugin security updates.

## Installation and setup
Self-host with WP-CLI on a PHP/MySQL stack, or download from wordpress.org and run a web installer:

```bash
wp core download
wp config create --dbname=wordpress --dbuser=wpuser --dbpass='change-me'
wp db create
wp core install --url=https://example.com --title='Example' --admin_user=admin --admin_email=admin@example.com
```

## Configuration and usage
Register a custom post type in a theme or plugin:

```php
<?php
add_action('init', function () {
    register_post_type('book', [
        'labels' => ['name' => 'Books', 'singular_name' => 'Book'],
        'public' => true,
        'show_in_rest' => true,
        'has_archive' => true,
    ]);
});
```

## Limitations and trade-offs
- Plugin and theme supply chains are the main security and compatibility risk.
- Managing PHP/MySQL hosting, caching, and updates is ongoing operations work.
- Monolithic page rendering fits headless use through the REST API, with more moving parts.

## Security and trust
- WordPress plugins and themes execute PHP on the server: keep core, plugins, and PHP patched and restrict admin access.
- Keep core, themes, and plugins patched; remove unused plugins and enforce strong admin MFA where available.
- Protect wp-config.php outside the web root where possible and never commit database credentials.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- WordPress ships frequent minor releases; auto-updates cover core minors, while major/plugin upgrades need staging tests.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | WordPress is distributed under the GNU General Public License v2 or later in the WordPress/WordPress repository on GitHub. | https://github.com/WordPress/WordPress/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official WordPress developer documentation covers themes, plugins, the REST API, hooks, and site development. | https://developer.wordpress.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official WordPress releases. Hosted WordPress.com plan terms differ from self-hosted wordpress.org software and were not verified here.
