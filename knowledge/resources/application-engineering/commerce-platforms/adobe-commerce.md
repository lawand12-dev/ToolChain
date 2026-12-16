---
schema_version: "2.0.0"
id: "tech:adobe-commerce"
record_revision: 3
kind: "framework"
name: "Adobe Commerce (Magento)"
aliases: ["Adobe Commerce", "Magento Commerce"]
summary: "Enterprise e-commerce platform from Adobe, evolved from Magento, providing catalog, cart, checkout, and orders in PHP with themes, extensions, and B2B features."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["self-hosted", "fullstack", "payments", "api-first", "managed-saas"]
maintainer: {name: "Adobe", type: "company", url: "https://business.adobe.com"}
links: {official_site: "https://business.adobe.com/products/commerce/adobe-commerce.html", documentation: "https://experienceleague.adobe.com/docs/commerce.html", repository: "https://github.com/magento/magento2", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Adobe Commerce is a paid enterprise product with licence and hosting costs by agreement; confirm current Adobe pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Adobe Commerce as a Cloud Service (SaaS)
      price_usd_month: null
      summary: Custom pricing; multi-tenant cloud service with automatic feature and security updates.
    - name: Adobe Commerce on Cloud (PaaS)
      price_usd_month: null
      summary: Custom pricing; single-tenant, dedicated cloud infrastructure.
    - name: Adobe Commerce Optimizer
      price_usd_month: null
      summary: Custom pricing; multi-tenant cloud service for shop front, catalogue and merchandising, paired with an existing ecommerce transaction engine.
platforms: ["linux", "cloud"]
languages: ["PHP", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Adobe Commerce is the paid enterprise edition; the separately licensed Magento Open Source codebase is a different product record scope."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.9"
  lts: null
  tracked_majors: [{major: "2", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You are a large PHP organisation needing enterprise catalog, B2B, multi-store, and extension-based commerce on Adobe Commerce.", evidence_ids: ["ev-002"]}
    - {statement: "Your existing Magento customisations and extensions must continue on the Adobe-maintained enterprise platform.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an open-source licence core or a small store; Magento Open Source or WooCommerce fit smaller budgets.", evidence_ids: ["ev-002"]}
    - {statement: "Your team does not operate PHP, MySQL-compatible databases, search, and cache infrastructure at Adobe Commerce scale.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Adobe Commerce offers enterprise depth and Magento extension continuity, traded against licence cost and platform operating complexity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Adobe Commerce is written in PHP and runs on a PHP web stack.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "works_with", status: "conditional", conditions: "Adobe Commerce deployments use MySQL-compatible databases such as MySQL or MariaDB depending on hosting option.", evidence_ids: ["ev-002"]}
  - target_id: "tech:woocommerce"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both power online stores with catalogues and checkout; Adobe Commerce is an enterprise PHP platform evolved from Magento while WooCommerce runs as a WordPress plugin."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_listen", "database_access", "persistent_storage", "search_access"]
  trust_notes: "Adobe Commerce extensions execute PHP on the server: keep core and extensions patched against Adobe security releases, vet marketplace modules, and protect admin paths."
evidence:
  - {id: "ev-001", claim: "Adobe presents Adobe Commerce on business.adobe.com as its enterprise commerce product evolved from Magento, sold under commercial licence terms.", source_url: "https://business.adobe.com/products/commerce/adobe-commerce.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Adobe Commerce documentation covers installation, architecture, themes, modules, REST and GraphQL APIs, B2B features, and cloud deployment options.", source_url: "https://experienceleague.adobe.com/docs/commerce.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.4.9 confirmed via Official Adobe Commerce 'Released versions' page: 2.4.9 released May 12, 2026 is the newest stable line; the only 2.4.10 entry is 2.4.10-alpha1 (Oct 13, 2026) and is excluded as alpha. (accessed 2026-12-12).", "source_url": "https://experienceleague.adobe.com/en/docs/commerce-operations/release/versions", "source_tier": "tier1_official_primary", "version_scope": "2.4.9", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Adobe Commerce documentation presents Adobe Commerce as Adobe enterprise commerce platform for catalog, checkout, and B2B features."
    source_url: "https://experienceleague.adobe.com/docs/commerce.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official repository for Adobe Commerce (Magento) maintained by Adobe via magento org: README shows Adobe branding and Magento Open Source; description cites Adobe CLA."
    source_url: "https://github.com/magento/magento2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-16"
unknowns:
  - "Exact latest Adobe Commerce patch version was not verified in this revision; check Adobe Commerce release notes."
  - "Exact licence pricing, edition boundaries, and Adobe-managed cloud terms were not verified in this revision."
spec:
  domain: "enterprise_ecommerce_platform"
  primary_languages: ["PHP", "JavaScript"]
  rendering_or_execution_model: "PHP Adobe Commerce application rendering storefront themes and exposing REST and GraphQL APIs over a MySQL-compatible database"
  install_command: "composer create-project (Adobe Commerce licence credentials required; see body)"
  routing_model: "magento_frontname_routes_and_rest_graphql_apis"
  deployment_targets: ["linux", "cloud"]
  built_in_capabilities: ["catalog", "cart_and_checkout", "orders", "b2b", "multi_store", "extensions", "rest_and_graphql_apis"]
  starter_cli: "bin/magento"
---

# Adobe Commerce (Magento)

## Overview
Adobe Commerce is Adobe's enterprise e-commerce platform.
It evolved from Magento and retains Magento modules, themes, and data models.
The application is PHP-based with a MySQL-compatible database.
It exposes REST and GraphQL APIs beside server-rendered storefronts.
Adobe Commerce is the paid enterprise edition, distinct from Magento Open Source.

## When to use
- Large catalogues and multi-store setups needing enterprise commerce depth.
- Organisations carrying Magento code, modules, and integrations forward.
- B2B commerce with company accounts, quotes, and approval workflows.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Small stores that only need open-source Magento or WooCommerce.
- Teams without PHP platform operations for search, cache, and queues.
- Headless-only commerce where a composable API platform fits better.
- Budgets that cannot carry enterprise licence and hosting costs.

## Installation and setup
Adobe Commerce installation requires Adobe licence credentials via Composer.
Follow current official installation documentation for your hosting option:

```bash
composer create-project magento/project-enterprise-edition
# Adobe Commerce editions require Adobe licence keys from repo.magento.com
# complete setup with bin/magento setup:install per official docs
bin/magento --version
```

Cloud deployments follow Adobe Commerce Cloud tooling instead of local install.

## Configuration and usage
Manage the application with the Magento CLI and its REST APIs:

```bash
bin/magento module:status
bin/magento cache:flush
curl -H "Content-Type: application/json" \
  "https://your-store.example/rest/V1/products?searchCriteria[pageSize]=5"
```

Use an OAuth or token-authenticated admin integration in production, never link-only access.

## Limitations and trade-offs
- Enterprise licence cost excludes small merchants and simple stores.
- Operating PHP, database, search, cache, and queues is substantial work.
- Upgrades touch custom modules, themes, and data patches across versions.
- Adobe Commerce and Magento Open Source licensing must not be conflated.

## Security and trust
- Apply Adobe security patches promptly; extensions run as server PHP code.
- Vet marketplace modules and restrict admin paths and accounts.
- Keep licence keys, database, and service credentials out of version control.
- Pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Adobe Commerce releases track compatibility and security patch trains.
- Pin core, PHP, database, search, and extension versions as one stack.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Plan upgrades around Adobe end-of-life dates per version line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Adobe Commerce is Adobe's paid enterprise product evolved from Magento. | https://business.adobe.com/products/commerce/adobe-commerce.html | 2026-12-11 |
| `ev-002` | Adobe docs cover install, architecture, modules, APIs, and B2B. | https://experienceleague.adobe.com/docs/commerce.html | 2026-12-11 |

**Unknowns:** Exact latest Adobe Commerce patch version was not verified in this revision; check Adobe Commerce release notes. Exact licence pricing, edition boundaries, and Adobe-managed cloud terms were not verified in this revision.
