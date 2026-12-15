---
schema_version: "2.0.0"
id: "tech:prestashop"
record_revision: 2
kind: "framework"
name: "PrestaShop"
aliases: []
summary: "Open-source PHP ecommerce platform for building self-hosted online stores with a back office, product catalogue, checkout, modules, and themes."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source", "self-hosted", "fullstack", "extensible"]
maintainer: {name: "PrestaShop", type: "company", url: "https://www.prestashop.com"}
external_ids: {github_repo: "PrestaShop/PrestaShop"}
links: {official_site: "https://www.prestashop.com", documentation: "https://devdocs.prestashop.com/", repository: "https://github.com/PrestaShop/PrestaShop", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "OSL-3.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "PrestaShop Core is OSL-3.0 licensed and modules are AFL-3.0 per the official license file; paid modules and services are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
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
  latest_stable: "9.2.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2013-10-18"
    - major: '8'
      status: unknown
      released_at: "2022-10-26"
    - major: '9'
      status: current
      released_at: "2025-06-10"
fit:
  use_when:
    - {statement: "You want a self-hosted PHP store with a back office and a large module and theme ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "Your merchants need catalogue, orders, customers, carriers, and checkout managed in one admin.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a fully hosted SaaS storefront with no server, database, or upgrades to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Your commerce is headless-only and the storefront should be a separate application entirely.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PrestaShop is merchant-ready out of the box, traded against operating PHP hosting, database, and module updates.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "PrestaShop is a PHP application installed on a PHP web server with a MySQL or MariaDB database.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:woocommerce", relation: "alternative_to", status: "conditional", conditions: "WooCommerce runs inside WordPress; PrestaShop is a standalone PHP ecommerce platform with its own back office and module system.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "PrestaShop stores its catalogue and orders in a MySQL or MariaDB database."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "PrestaShop is a network service handling orders and payments data: run it over HTTPS, patch core, themes, and modules promptly, restrict back-office accounts, and back up the database."
evidence:
  - {id: "ev-001", claim: "PrestaShop Core is licensed under OSL-3.0 and PrestaShop Modules under AFL-3.0 in the official PrestaShop/PrestaShop license file.", source_url: "https://github.com/PrestaShop/PrestaShop/blob/develop/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PrestaShop developer documentation covers installation, architecture, back office, modules, themes, and the storefront application.", source_url: "https://devdocs.prestashop.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official PrestaShop/PrestaShop release 9.2.1 confirms latest stable version 9.2.1.", source_url: "https://github.com/PrestaShop/PrestaShop/releases/tag/9.2.1", source_tier: "tier1_official_primary", version_scope: "9.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official PrestaShop/PrestaShop releases page publishes the PrestaShop release history used for tracked majors."
    source_url: "https://github.com/PrestaShop/PrestaShop/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MySQL site presents MySQL as an open-source relational database."
    source_url: "https://www.mysql.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official PrestaShop releases."
  - "PrestaShop hosting, module marketplace pricing, and supported PHP version ranges were not pinned here."
spec:
  domain: "ecommerce_platform"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "Server-rendered PHP storefront with Smarty/Twig themes, back office, modules, and MySQL/MariaDB storage"
  install_command: "download a PrestaShop release archive and run the web installer (see body)"
  routing_model: "front_controller_and_friendly_urls"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["catalogue", "checkout", "orders", "customers", "back_office", "modules", "themes"]
  starter_cli: null
---

# PrestaShop

## Overview
PrestaShop is an open-source ecommerce platform written in PHP for building online stores. Merchants manage the catalogue, orders, customers, carriers, and checkout from a back office, while developers customise the storefront through themes and extend behaviour with modules.

The core application is self-hosted on a PHP web server with a MySQL or MariaDB database, rather than delivered as a hosted-only service.

## When to use
- You want a self-hosted PHP store with a back office and a large module and theme ecosystem.
- Your merchants need catalogue, orders, customers, carriers, and checkout managed in one admin.

## When to avoid
- You want a fully hosted SaaS storefront with no server, database, or upgrades to operate.
- Your commerce is headless-only and the storefront should be a separate application entirely.

## Installation and setup
Download a PrestaShop release archive, unpack it on your PHP web server hosting, create the database, then run the web installer:

```bash
# Unpack the release under your web root, create a MySQL/MariaDB database,
# then open https://shop.example.com/install/ in a browser.
```

Follow the official installation documentation for your exact PHP version and hosting setup.

## Configuration and usage
After installation, configure the shop from the back office and, for developers, from files:

```text
config/                 core configuration and parameters
modules/                installed PrestaShop modules
themes/                 storefront themes (classic theme reference)
app/                    Symfony-based backend components in modern PrestaShop
```

Keep environment-specific settings, database credentials, and mail/payment keys out of committed custom code.

## Limitations and trade-offs
- Operating the platform means owning hosting, database backups, security patches, and major upgrades.
- Modules and themes vary in quality and licensing; Core is OSL-3.0 while modules are AFL-3.0.

## Security and trust
- PrestaShop is a network service handling orders and payments data: run it over HTTPS, patch core, themes, and modules promptly, restrict back-office accounts, and back up the database.
- Never install untrusted modules: they execute with full application privileges in PHP.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- PrestaShop releases major lines with migration notes for merchants and module developers; test upgrades with modules in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | PrestaShop Core is licensed under OSL-3.0 and PrestaShop Modules under AFL-3.0 in the official PrestaShop/PrestaShop license file. | https://github.com/PrestaShop/PrestaShop/blob/develop/LICENSE.md | 2026-12-11 |
| `ev-002` | Official PrestaShop developer documentation covers installation, architecture, back office, modules, themes, and the storefront application. | https://devdocs.prestashop.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official PrestaShop releases. PrestaShop hosting, module marketplace pricing, and supported PHP version ranges were not pinned here.
