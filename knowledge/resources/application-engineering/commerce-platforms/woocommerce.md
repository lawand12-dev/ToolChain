---
schema_version: "2.0.0"
id: "tech:woocommerce"
record_revision: 2
kind: "framework"
name: "WooCommerce"
aliases: ["Woo"]
summary: "Open-source GPL e-commerce plugin for WordPress in PHP that adds products, cart, checkout, orders, and payments to WordPress sites with themes and extensions."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source", "self-hosted", "fullstack", "payments", "gpl"]
maintainer: {name: "Automattic (WooCommerce team)", type: "company", url: "https://woocommerce.com"}
external_ids: {context7_id: "/woocommerce/woocommerce", github_repo: "woocommerce/woocommerce"}
links: {official_site: "https://woocommerce.com", documentation: "https://developer.woocommerce.com/docs/", repository: "https://github.com/woocommerce/woocommerce", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-only open-source plugin; hosting, domains, paid extensions, and payment gateway fees cost separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "WooCommerce releases track WordPress and PHP support windows; pin WordPress, WooCommerce, theme, and extension versions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.3.2"
  lts: null
  tracked_majors:
    - major: '7'
      status: unknown
      released_at: "2023-06-27"
    - major: '8'
      status: unknown
      released_at: "2023-08-08"
    - major: '9'
      status: unknown
      released_at: "2024-06-18"
    - major: '10'
      status: unknown
      released_at: "2025-07-14"
    - major: '11'
      status: current
      released_at: "2026-08-04"
fit:
  use_when:
    - {statement: "You already run WordPress and want e-commerce products, checkout, and orders as a GPL plugin on your own hosting.", evidence_ids: ["ev-002"]}
    - {statement: "Your content site needs a store with WordPress themes, extensions, and a large PHP plugin ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully managed SaaS store with no WordPress, PHP, database, or extension updates to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Your storefront is a separate headless frontend and WordPress is only a content source.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "WooCommerce reuses WordPress content and extension depth, but you operate PHP hosting, updates, and plugin security yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:wordpress", relation: "requires", status: "verified", conditions: "WooCommerce is a WordPress plugin and runs inside a WordPress installation.", evidence_ids: ["ev-002"]}
  - target_id: "tech:shopify"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "WooCommerce is a WordPress plugin while Shopify is a hosted commerce platform; both run online stores."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "WooCommerce core is written in PHP and runs on a PHP web server with WordPress.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "database_access"]
  trust_notes: "WooCommerce extensions execute PHP on the server: keep WordPress, WooCommerce, theme, and PHP patched, vet extensions, and restrict admin access."
evidence:
  - {id: "ev-001", claim: "WooCommerce is distributed under the GNU General Public License v3.0 only in the woocommerce/woocommerce repository on GitHub.", source_url: "https://github.com/woocommerce/woocommerce", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WooCommerce developer documentation covers the plugin architecture, hooks, REST API, blocks, extensions, and store customisation on WordPress.", source_url: "https://developer.woocommerce.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official woocommerce/woocommerce release 11.3.2 confirms latest stable version 11.3.2 published 2026-12-10.", source_url: "https://github.com/woocommerce/woocommerce/releases/tag/11.3.2", source_tier: "tier1_official_primary", version_scope: "11.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official woocommerce/woocommerce releases page publishes the 7.x through 11.x release history used for tracked majors."
    source_url: "https://github.com/woocommerce/woocommerce/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Shopify site describes Shopify as a commerce platform for selling online."
    source_url: "https://www.shopify.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable WooCommerce patch version was not verified in this revision; check official WooCommerce releases."
  - "Paid extension, theme, and Automattic service pricing were not verified in this revision."
spec:
  domain: "wordpress_ecommerce_plugin"
  primary_languages: ["PHP", "JavaScript"]
  rendering_or_execution_model: "PHP WordPress plugin rendering storefronts through WordPress themes and WooCommerce templates with REST APIs"
  install_command: "wp plugin install woocommerce --activate"
  routing_model: "wordpress_pages_and_pretty_permalinks"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["products", "cart_and_checkout", "orders", "payments", "coupons", "extensions", "rest_api"]
  starter_cli: "wp plugin"
---

# WooCommerce

## Overview
WooCommerce is an e-commerce plugin for WordPress.
It adds products, cart, checkout, orders, and payments to WordPress sites.
Storefronts render through WordPress themes and WooCommerce templates.
Extensions and the WordPress plugin ecosystem add gateways and features.
A REST API exposes store data to headless and external applications.

## When to use
- WordPress sites that need a shop on self-hosted PHP hosting.
- Stores wanting WordPress content editing beside products and orders.
- Merchants relying on WooCommerce extensions for gateways and shipping.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Managed SaaS stores with no hosting or update operations.
- Headless commerce backends decoupled from WordPress entirely.
- Teams unwilling to maintain PHP, MySQL, plugins, and themes.
- Stores whose checkout needs exceed WooCommerce extension patterns.

## Installation and setup
Install into an existing WordPress site with WP-CLI or the admin plugins screen:

```bash
wp plugin install woocommerce --activate
wp plugin list
```

Complete the setup wizard for currency, payments, shipping, and tax.

## Configuration and usage
Expose store data through the WooCommerce REST API with consumer keys:

```bash
curl -u CK:CS "https://your-store.example/wp-json/wc/v3/products?per_page=5"
```

Create keys in WooCommerce settings, scope them minimally, and use HTTPS always.

## Limitations and trade-offs
- Plugin and theme combinations drive much of the security and performance risk.
- PHP hosting, database operations, and upgrades remain your responsibility.
- Extension quality and pricing vary widely across the marketplace.
- Scaling busy stores needs caching and hosting tuned for WordPress.

## Security and trust
- Keep WordPress, WooCommerce, themes, extensions, and PHP patched.
- Vet every extension as server-executable PHP before installing it.
- Restrict admin accounts, use HTTPS, and protect REST API keys.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- WooCommerce tracks WordPress releases with frequent minor updates.
- Pin WordPress, WooCommerce, theme, and extension versions together.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Test major updates on staging with payment extensions enabled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | WooCommerce is GPL-3.0-only in woocommerce/woocommerce. | https://github.com/woocommerce/woocommerce | 2026-12-11 |
| `ev-002` | WooCommerce docs cover plugin architecture, hooks, and REST API. | https://developer.woocommerce.com/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable WooCommerce patch version was not verified in this revision; check official WooCommerce releases. Paid extension, theme, and Automattic service pricing were not verified in this revision.
