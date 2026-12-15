---
schema_version: "2.0.0"
id: "tech:opencart"
record_revision: 2
kind: "framework"
name: "OpenCart"
aliases: []
summary: "Free open-source PHP ecommerce platform for online merchants, providing a storefront, admin panel, catalogue, orders, and extension-based features."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source", "self-hosted", "extensible", "gpl"]
maintainer: {name: "OpenCart", type: "community", url: "https://www.opencart.com"}
external_ids: {github_repo: "opencart/opencart"}
links: {official_site: "https://www.opencart.com", documentation: "https://github.com/opencart/opencart/blob/master/INSTALL.md", repository: "https://github.com/opencart/opencart", changelog: "https://github.com/opencart/opencart/blob/master/CHANGELOG.md", pricing: null, security_advisories: null}
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0 licensed open-source ecommerce platform; paid extensions and support are separate."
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
  latest_stable: "4.1.0.4"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2015-05-27'
    - major: '3'
      status: unknown
      released_at: '2017-06-19'
    - major: '4'
      status: current
      released_at: '2022-05-23'
fit:
  use_when:
    - {statement: "You want a free self-hosted PHP store with an admin panel and extension marketplace for payments and shipping.", evidence_ids: ["ev-002"]}
    - {statement: "Your merchant needs catalogue, orders, customers, and checkout without a hosted SaaS subscription.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a fully hosted storefront with no server, database, or upgrade duties.", evidence_ids: ["ev-002"]}
    - {statement: "Your commerce architecture is headless API-first with a separately built storefront application.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "OpenCart is lightweight and merchant-focused, traded against operating PHP/MySQL hosting and extension quality control.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "OpenCart is a PHP-based online ecommerce solution installed on a PHP web server.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "works_with", status: "conditional", conditions: "OpenCart stores shop data in MySQL in the standard installation, with MariaDB as the MySQL-compatible option used by its Docker setup.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mariadb"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The OpenCart Docker development environment runs its mysql service on MariaDB."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "OpenCart is a network service handling store and order data: serve it over HTTPS, patch core and extensions, restrict admin accounts, and back up the database and uploads."
evidence:
  - {id: "ev-001", claim: "OpenCart is licensed under the GNU General Public License version 3 in the opencart/opencart repository license file.", source_url: "https://github.com/opencart/opencart/blob/master/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official OpenCart repository describes a free open-source PHP ecommerce platform with installation, upgrade, and Docker local-development instructions.", source_url: "https://github.com/opencart/opencart", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official opencart/opencart release 4.1.0.4 confirms latest stable version 4.1.0.4.", source_url: "https://github.com/opencart/opencart/releases/tag/4.1.0.4", source_tier: "tier1_official_primary", version_scope: "4.1.0.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official opencart/opencart releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/opencart/opencart/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official opencart/opencart releases page lists versioned OpenCart releases."
    source_url: "https://github.com/opencart/opencart/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OpenCart repository README describes Docker local development where the mysql service runs MariaDB."
    source_url: "https://raw.githubusercontent.com/opencart/opencart/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official OpenCart releases."
  - "Supported PHP version range per OpenCart release was not pinned beyond the repository Docker default in this revision."
spec:
  domain: "ecommerce_platform"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "Server-rendered PHP storefront and admin panel with MVC-L catalogue, orders, and extensions over MySQL/MariaDB"
  install_command: "download an OpenCart release archive and run the /install web installer (see body)"
  routing_model: "front_controller_routes"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["catalogue", "checkout", "orders", "customers", "admin_panel", "extensions"]
  starter_cli: null
---

# OpenCart

## Overview
OpenCart is a free open-source ecommerce platform for online merchants, described by its repository as a PHP-based online ecommerce solution. It provides a professional foundation to build an online store with a storefront, an administration panel, catalogue and order management, and features added through extensions for payments, shipping, and integrations.

The standard deployment is self-hosted PHP with a MySQL-compatible database; the repository also documents a Docker local-development setup.

## When to use
- You want a free self-hosted PHP store with an admin panel and extension marketplace for payments and shipping.
- Your merchant needs catalogue, orders, customers, and checkout without a hosted SaaS subscription.

## When to avoid
- You want a fully hosted storefront with no server, database, or upgrade duties.
- Your commerce architecture is headless API-first with a separately built storefront application.

## Installation and setup
Download a release archive, unpack it under your web root, create the database, then run the web installer:

```bash
# Unpack the release, create a MySQL/MariaDB database, then open:
# https://shop.example.com/install/
```

For local Docker development from a checkout, run `make init && make build && make up`, then open `http://localhost` per the repository docs.

## Configuration and usage
OpenCart keeps configuration in generated PHP config files created by the installer, and extends behaviour through the admin extension installer:

```text
upload/                 application code deployed to the web root
config.php              generated configuration (created by /install)
admin/                  administration panel code
extension/              bundled and installed extensions
```

Manage payment gateways, shipping, taxes, and licences from the admin panel rather than editing core files.

## Limitations and trade-offs
- Extension quality and licence terms vary by vendor; review each extension before installing it.
- Major OpenCart upgrades can break extensions that depend on changed core structures.

## Security and trust
- OpenCart is a network service handling store and order data: serve it over HTTPS, patch core and extensions, restrict admin accounts, and back up the database and uploads.
- Report serious security bugs privately to OpenCart moderators with exact reproduction steps, per the repository guidance.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- OpenCart versions as MAJOR.MINOR.FEATURE.PATCH; the repository warns that major and minor increments likely break some third-party modules.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | OpenCart is licensed under the GNU General Public License version 3 in the opencart/opencart repository license file. | https://github.com/opencart/opencart/blob/master/LICENSE.md | 2026-12-11 |
| `ev-002` | The official OpenCart repository describes a free open-source PHP ecommerce platform with installation, upgrade, and Docker local-development instructions. | https://github.com/opencart/opencart | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official OpenCart releases. Supported PHP version range per OpenCart release was not pinned beyond the repository Docker default in this revision.
