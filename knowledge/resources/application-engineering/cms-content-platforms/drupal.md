---
schema_version: "2.0.0"
id: "tech:drupal"
record_revision: 2
kind: "cloud_service"
name: "Drupal"
aliases: []
summary: "Open-source PHP content management framework and CMS for structured content modeling, editorial workflows, and multilingual sites."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "sql", "fullstack"]
maintainer: {name: "Drupal contributors", type: "community", url: "https://www.drupal.org"}
external_ids: {github_repo: "drupal/drupal"}
links: {official_site: "https://www.drupal.org", documentation: "https://www.drupal.org/docs", repository: "https://github.com/drupal/drupal", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-licensed open-source software; hosting and development services cost separately."
  status: "verified"
  evidence_ids: ["ev-001"]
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
  latest_stable: "12.0.0"
  lts: null
  tracked_majors: [{"major": "12", "status": "current", "released_at": "2026-12-11"}]
fit:
  use_when:
    - {statement: "You need structured content types, complex editorial permissions, and multilingual publishing at scale.", evidence_ids: ["ev-002"]}
    - {statement: "You want a CMS framework with contrib modules for APIs, commerce, and workflows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the simplest possible blog or marketing site with minimal configuration.", evidence_ids: ["ev-002"]}
    - {statement: "Your team lacks PHP/Drupal expertise for hosting, updates, and module maintenance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Drupal's modeling and permissions depth exceed typical CMSs, at the cost of a steeper learning and operations curve.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Drupal core is written in PHP and runs on a PHP web server such as Apache or Nginx with PHP-FPM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "works_with", status: "verified", conditions: "Drupal supports MySQL/MariaDB as a database backend alongside PostgreSQL and SQLite.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", status: "verified", conditions: "Drupal supports PostgreSQL as a production database backend.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Drupal modules execute PHP on the server: patch core and contrib modules promptly and follow the Drupal security advisories."
evidence:
  - {id: "ev-001", claim: "Drupal is distributed under the GNU General Public License v2 or later in the drupal/drupal repository on GitHub.", source_url: "https://github.com/drupal/drupal/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Drupal documentation covers installing Drupal, content types, modules, configuration management, and the APIs.", source_url: "https://www.drupal.org/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 12.0.0 confirmed via Official drupal.org Drupal core project page: 'Drupal core 12.0.0 Released Dec 11 2026' (above 11.5.0). (accessed 2026-12-12).", "source_url": "https://www.drupal.org/project/drupal", "source_tier": "tier1_official_primary", "version_scope": "12.0.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Drupal releases."
  - "Contrib module maintenance status per module was not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "GraphQL (via contrib modules)", "JSON:API (contrib/core module)"]
  auth_methods: ["Session cookies", "HTTP basic auth (via modules)", "Access tokens via modules"]
---

# Drupal

## Overview
Drupal is an open-source PHP CMS framework. You model content types with fields, extend the site with contrib modules, manage configuration as code, and serve pages or APIs for multilingual, permission-heavy editorial workflows.

## When to use
- Universities, government, and publishers needing structured content and granular permissions.
- Sites exposing headless JSON:API/GraphQL content to modern frontends.

## When to avoid
- Simple blogs or brochure sites where a lighter CMS suffices.
- Teams without PHP hosting and Drupal upgrade capacity.

## Installation and setup
Scaffold and install a site with Composer and Drush (official recommended project):

```bash
composer create-project drupal/recommended-project my_site
cd my_site
composer require drush/drush
vendor/bin/drush site:install --account-name=admin --account-pass='change-me'
```

## Configuration and usage
Define a content type field configuration example (YAML config):

```yaml
id: node.book.title
field_name: title
entity_type: node
type: string
settings:
  text_processing: false
```

## Limitations and trade-offs
- Drupal's flexibility means more configuration, module choices, and upgrade planning.
- Major-version upgrades and contrib compatibility need staged testing.
- Hosting PHP, database, and cache layers is an operations responsibility.

## Security and trust
- Drupal modules execute PHP on the server: patch core and contrib modules promptly and follow the Drupal security advisories.
- Subscribe to Drupal security advisories and patch core/contrib immediately when released.
- Restrict admin roles, use HTTPS, and keep configuration exports free of secrets.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Drupal releases minor updates monthly with security fixes; major upgrades between versions require documented migration paths.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Drupal is distributed under the GNU General Public License v2 or later in the drupal/drupal repository on GitHub. | https://github.com/drupal/drupal/blob/HEAD/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official Drupal documentation covers installing Drupal, content types, modules, configuration management, and the APIs. | https://www.drupal.org/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Drupal releases. Contrib module maintenance status per module was not verified in this revision.
