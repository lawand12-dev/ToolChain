---
schema_version: "2.0.0"
id: "tech:processwire"
record_revision: 2
kind: "framework"
name: "ProcessWire"
aliases: []
summary: "PHP CMS and content management framework with a page-tree API, flexible fieldtypes, and template system for building bespoke websites and applications."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "open-source", "extensible", "fullstack"]
maintainer: {name: "ProcessWire", type: "community", url: "https://processwire.com"}
external_ids: {github_repo: "processwire/processwire"}
links: {official_site: "https://processwire.com", documentation: "https://processwire.com/docs/", repository: "https://github.com/processwire/processwire", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Mozilla Public License 2.0 open-source project."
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
  latest_stable: "3.0.261"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-11-26"}]
fit:
  use_when:
    - {statement: "Building bespoke PHP websites where a page-tree API, custom fieldtypes, and developer-first templates fit better than a general-purpose CMS.", evidence_ids: ["ev-002"]}
    - {statement: "Headless or traditional content sites that need granular fields, access control, and module extensibility.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Simple blogs/marketing sites where WordPress familiarity and theme ecosystem matter more than API flexibility.", evidence_ids: ["ev-002"]}
    - {statement: "Teams without PHP hosting and upgrade capacity for a self-hosted CMS.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ProcessWire's API is unusually developer-friendly, traded against a smaller theme/module ecosystem than WordPress or Drupal.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "ProcessWire is a PHP CMS/framework run on a PHP web server with a database.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is a database-driven publishing CMS with a huge theme/plugin ecosystem; ProcessWire is a developer-led page API and fieldtype framework.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:drupal", relation: "alternative_to", status: "conditional", conditions: "Drupal targets complex structured/content workflows with contrib modules; ProcessWire centers on a unified page tree and template API.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "ProcessWire modules/templates execute PHP on the server: patch core and modules, restrict admin roles, serve over HTTPS, and back up files plus database."
evidence:
  - {id: "ev-001", claim: "ProcessWire is distributed under the Mozilla Public License 2.0 in the processwire/processwire repository on GitHub.", source_url: "https://github.com/processwire/processwire/blob/master/LICENSE.TXT", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official ProcessWire documentation covers installation, the page API, fieldtypes, templates, modules, and access control.", source_url: "https://processwire.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.0.261 confirmed via Official ProcessWire core download page: 'Download master (3.0.261)'; dev (3.0.278) is the weekly dev channel and was excluded. (accessed 2026-12-12).", "source_url": "https://processwire.com/download/core/", "source_tier": "tier1_official_primary", "version_scope": "3.0.261", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official ProcessWire releases."
  - "ProcessWire module ecosystem maintenance per module was not pinned here."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response with templates and page-tree API"
  install_command: "composer create-project processwire/processwire my-site"
  routing_model: "template_routing"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["page_tree_api", "fieldtypes", "user_management", "template_system"]
  starter_cli: "composer create-project processwire/processwire my-site"
---

# ProcessWire

## Overview
ProcessWire is a PHP CMS and content management framework built around a single page tree and API. Everything from pages and fields to users is exposed consistently to PHP templates and modules, letting developers build bespoke content sites, applications, and APIs with custom fieldtypes and access control.

## When to use
- Developer-led PHP content sites and applications.
- Projects needing a clean page/field API more than a theme marketplace.

## When to avoid
- WordPress-shaped publishing where themes/plugins are the priority.
- Non-PHP teams or hosts without PHP operations capacity.

## Installation and setup
Create a ProcessWire project with Composer and complete the web installer:
```bash
composer create-project processwire/processwire my-site
cd my-site
# Open the site in a browser and complete the ProcessWire installer.
```

## Configuration and usage
Fetch a page through the ProcessWire API in a template:

```php
<?php
$about = $pages->get("/about/");
echo "<h1>" . $sanitizer->entities($about->title) . "</h1>";
echo $about->body;
```

## Limitations and trade-offs
- Smaller module/theme ecosystem than WordPress or Drupal.
- You operate PHP, database, backups, and upgrades when self-hosting.
- ProcessWire-specific APIs shape templates and integrations.

## Security and trust
- Patch ProcessWire core/modules and restrict admin accounts/roles.
- Escape page values in templates unless the field is trusted rich text.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- ProcessWire releases minor versions with API additions; pin a minor and test template/module upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | ProcessWire is distributed under the Mozilla Public License 2.0 in the processwire/processwire repository on GitHub. | https://github.com/processwire/processwire/blob/master/LICENSE.TXT | 2026-12-11 |
| `ev-002` | Official ProcessWire documentation covers installation, the page API, fieldtypes, templates, modules, and access control. | https://processwire.com/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official ProcessWire releases. ProcessWire module ecosystem maintenance per module was not pinned here.
