---
schema_version: "2.0.0"
id: "tech:boltcms"
record_revision: 1
kind: "framework"
name: "Bolt CMS"
aliases: ["Bolt"]
summary: "PHP CMS based on Symfony and Twig for editorial websites with structured content types, an admin interface, collections, and extensible fields."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "open-source", "extensible", "fullstack"]
maintainer: {name: "Bolt contributors", type: "community", url: "https://bolt.cm"}
external_ids: {github_repo: "bolt/core"}
links: {official_site: "https://bolt.cm", documentation: "https://docs.bolt.cm/", repository: "https://github.com/bolt/core", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Bolt CMS is treated as maintenance-stage here; verify current upstream release and security support before new site builds."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.1.10"
  lts: null
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2020-09-24'
    - major: '5'
      status: unknown
      released_at: '2021-08-30'
    - major: '6'
      status: current
      released_at: '2026-01-01'
fit:
  use_when:
    - {statement: "Maintaining Bolt CMS sites built on Symfony/Twig with structured collections and editorial content types.", evidence_ids: ["ev-002"]}
    - {statement: "Editorial PHP sites that want Bolt's admin interface and content modeling without WordPress plugin sprawl.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "New site builds that need a clearly active CMS roadmap and security-support horizon; Bolt is maintenance-stage here.", evidence_ids: ["ev-002"]}
    - {statement: "Frontend-only or non-PHP stacks where a headless/static CMS fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bolt's Symfony/Twig model is clean for editorial sites, traded against maintenance-stage upstream and a smaller extension ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Bolt CMS is a PHP application run on a PHP web server with a database.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is a general-purpose publishing CMS with a vast theme/plugin ecosystem; Bolt is a Symfony/Twig developer-led CMS in maintenance.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:craft", relation: "alternative_to", status: "conditional", conditions: "Craft CMS is a commercial PHP/Twig CMS with element types; Bolt is an open-source Symfony-based CMS treated as maintenance-stage here.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Bolt extensions/templates execute PHP: patch Bolt and Composer dependencies, lock down admin accounts, serve over HTTPS, and back up database plus uploads."
evidence:
  - {id: "ev-001", claim: "Bolt CMS is distributed under the MIT License in the bolt/core repository on GitHub.", source_url: "https://github.com/bolt/core/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Bolt documentation covers installation, content types and collections, Twig templates, the admin interface, and extensions.", source_url: "https://docs.bolt.cm/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms bolt/core latest stable version 6.1.10 (accessed 2026-12-12).","source_url":"https://github.com/bolt/core/releases/tag/6.1.10","source_tier":"tier2_registry_advisory","version_scope":"6.1.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:boltcms: versions.tracked_majors (source: https://github.com/bolt/core/releases).'
    source_url: https://github.com/bolt/core/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/bolt/core/releases?per_page=100&page=1). github releases bolt/core: major 4 last tag 4.2.6 published 2022-04-05; major 6 first tag 6.0.0 publis…'
    source_url: https://api.github.com/repos/bolt/core/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Bolt releases."
  - "Bolt CMS maintenance/support horizon and current security-release cadence were not pinned beyond maintenance status."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response with Twig templates, collections, and admin interface"
  install_command: "composer create-project bolt/project my-site"
  routing_model: "template_routing"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["structured_content", "admin_interface", "twig_templates", "extensions"]
  starter_cli: "composer create-project bolt/project my-site"
---

# Bolt CMS

## Overview
Bolt CMS is a PHP CMS built on Symfony components and Twig templates. Editors manage structured collections in Bolt's admin interface while developers define content types, fields, and templates in configuration/code. This record treats Bolt as maintenance-stage upstream.

## When to use
- Existing Bolt sites needing continued Symfony/Twig maintenance.
- Editorial sites already committed to Bolt collections and taxonomy.

## When to avoid
- Greenfield CMS choices where support horizon matters most.
- Teams wanting WordPress/Craft ecosystems or headless-first delivery.

## Installation and setup
Create a Bolt project with Composer (maintenance path for existing Bolt estates):
```bash
composer create-project bolt/project my-site
cd my-site
# Complete Bolt setup from the official documentation, then serve the site over PHP.
```

## Configuration and usage
Render records with a Twig template:

```html
{# templates/record/listing.twig #}
{% for record in records %}
  <h2>{{ record.title }}</h2>
  <div>{{ record.excerpt }}</div>
{% endfor %}
```

## Limitations and trade-offs
- Maintenance-stage upstream is the central adoption risk for new builds.
- Extension ecosystem is smaller than WordPress/Drupal.
- You operate PHP hosting, database, media, backups, and upgrades.

## Security and trust
- Patch Bolt core and Composer dependencies promptly; verify security support before new builds.
- Restrict admin users/roles and escape content in Twig output contexts.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002; maintenance status is noted honestly above.

## Version notes
- Bolt versions had major CMS lines with Symfony alignment changes; pin a major and test upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bolt CMS is distributed under the MIT License in the bolt/core repository on GitHub. | https://github.com/bolt/core/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Bolt documentation covers installation, content types and collections, Twig templates, the admin interface, and extensions. | https://docs.bolt.cm/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Bolt releases. Bolt CMS maintenance/support horizon and current security-release cadence were not pinned beyond maintenance status.
