---
schema_version: "2.0.0"
id: "tech:backdrop"
record_revision: 2
kind: "framework"
name: "Backdrop CMS"
aliases: []
summary: "Open-source PHP content management system forked from Drupal 7, providing content types, views, layouts, and configuration management for multi-site content platforms."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "gpl"]
maintainer: {name: "Backdrop CMS contributors", type: "community", url: "https://backdropcms.org"}
external_ids: {github_repo: "backdrop/backdrop"}
links: {official_site: "https://backdropcms.org", documentation: "https://docs.backdropcms.org/", repository: "https://github.com/backdrop/backdrop", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later open-source PHP CMS in the backdrop/backdrop repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Backdrop continues the Drupal 7 codebase line independently; pin Backdrop core with its PHP version requirements."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.35.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2015-01-16"
fit:
  use_when:
    - {statement: "You run a Drupal 7-era site and want Backdrop's maintained upgrade path with layouts and views in core.", evidence_ids: ["ev-002"]}
    - {statement: "Your editors need content types, views, and configuration management in a self-hosted PHP CMS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Drupal 10/11 module ecosystem depth; Backdrop is a smaller fork.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is JavaScript-first and a PHP runtime is unwanted.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Backdrop keeps Drupal 7 concepts with core layouts/views, traded against a smaller module ecosystem than Drupal.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Backdrop CMS requires a supported PHP version to run.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:drupal", relation: "alternative_to", status: "conditional", conditions: "Drupal is the upstream CMS Backdrop forked from version 7; Backdrop ships layouts and views in core.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Backdrop requires MySQL 5.5.0 or higher with PDO enabled for its site database."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_listen", "persistent_storage", "database_access"]
  trust_notes: "Backdrop sites are PHP applications: patch core and contributed modules, protect settings.php and uploaded files, and serve over HTTPS."
evidence:
  - {id: "ev-001", claim: "The backdrop/backdrop repository distributes Backdrop CMS under GPL version 2 or later.", source_url: "https://github.com/backdrop/backdrop", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Backdrop documentation covers installation, content types, views, layouts, and configuration management.", source_url: "https://docs.backdropcms.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official backdrop/backdrop release 1.35.2 confirms latest stable version 1.35.2.", source_url: "https://github.com/backdrop/backdrop/releases/tag/1.35.2", source_tier: "tier1_official_primary", version_scope: "1.35.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official backdrop/backdrop releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/backdrop/backdrop/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Backdrop README lists MySQL 5.5.0 or higher with PDO enabled among requirements and instructs creating the site database in MySQL."
    source_url: "https://raw.githubusercontent.com/backdrop/backdrop/1.x/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Backdrop CMS version was not verified in this revision; check official Backdrop CMS releases."
  - "Exact latest stable Backdrop version was not verified in this revision; check the Backdrop releases."
spec:
  domain: "cms_platform"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP server-rendered themes with layout, view, and content-type rendering"
  install_command: "composer create-project backdrop/backdrop my-site"
  routing_model: "file_based_and_routes"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["content_types", "views", "layouts", "config_management"]
  starter_cli: null
---
# Backdrop CMS
## Overview
Backdrop CMS is a PHP content management system forked from Drupal 7.
Content types, views, and layouts ship in core.
Configuration management exports site config to files.
Themes render pages from layouts and templates.
It is self-hosted under GPL-2.0-or-later.
## When to use
- You run a Drupal 7-era site and want Backdrop's maintained upgrade path with layouts and views in core.
- Your editors need content types, views, and configuration management in a self-hosted PHP CMS.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You need Drupal 10/11 module ecosystem depth; Backdrop is a smaller fork.
- Your stack is JavaScript-first and a PHP runtime is unwanted.
## Installation and setup
Create a Backdrop site with Composer, or download a release archive:
```bash
composer create-project backdrop/backdrop my-site
cd my-site
php -S localhost:8000
```
## Configuration and usage
A contributed module declares itself in an `.info` file:
```text
name = Example
type = module
description = Example Backdrop module
core = 1.x
```
Enable the module from the administration interface after placing it under `modules/`.
## Limitations and trade-offs
- Module ecosystem is smaller than Drupal's.
- PHP hosting and patching remain your responsibility.
- Drupal 7 upgrades need planning; they are not automatic.
- Contributed themes and modules are trusted PHP code.
## Security and trust
- Backdrop sites are PHP applications: patch core and contributed modules, protect settings.php and uploaded files, and serve over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin Backdrop core with the supported PHP version.
- Test major upgrades in staging with content backups.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The backdrop/backdrop repository distributes Backdrop CMS under GPL version 2 or later. | https://github.com/backdrop/backdrop | 2026-12-11 |
| `ev-002` | Official Backdrop documentation covers installation, content types, views, layouts, and configuration management. | https://docs.backdropcms.org/ | 2026-12-11 |
**Unknowns:** Exact latest stable Backdrop CMS version was not verified in this revision; check official Backdrop CMS releases. Exact latest stable Backdrop version was not verified in this revision; check the Backdrop releases.
