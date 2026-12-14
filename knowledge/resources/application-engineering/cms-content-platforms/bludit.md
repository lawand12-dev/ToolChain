---
schema_version: "2.0.0"
id: "tech:bludit"
record_revision: 1
kind: "framework"
name: "Bludit"
aliases: []
summary: "Flat-file PHP CMS storing content as JSON files, providing a simple admin panel, themes, and plugins for lightweight sites without a database."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "open-source", "extensible", "fullstack"]
maintainer: {name: "Bludit contributors", type: "community", url: "https://www.bludit.com"}
external_ids: {github_repo: "bludit/bludit"}
links: {official_site: "https://www.bludit.com", documentation: "https://docs.bludit.com/", repository: "https://github.com/bludit/bludit", changelog: null, pricing: null, security_advisories: null}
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
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.22.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-09-14'
    - major: '1'
      status: eol
      released_at: '2016-01-24'
      snapshot_path: "knowledge/versions/tech-bludit/1.md"
      migration_url: "https://api.github.com/repos/bludit/bludit/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2017-10-16'
    - major: '3'
      status: current
      released_at: '2018-09-21'
fit:
  use_when:
    - {statement: "Building lightweight blogs, portfolios, and documentation-style sites that want an admin panel with no database to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Small editorial sites where flat-file JSON content, themes, and plugins keep hosting simple.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Large multi-author platforms needing relational queries, commerce, or complex workflows and permissions.", evidence_ids: ["ev-002"]}
    - {statement: "Sites that need database-backed search/reporting or horizontal scaling beyond a flat-file content store.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bludit removes database operations, traded against flat-file limits for scale, querying, and concurrent editorial workflows.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Bludit is a PHP CMS run on a PHP web server, storing content in JSON files instead of a database.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress stores content in a database with a vast plugin ecosystem; Bludit is a flat-file JSON CMS for lightweight sites.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grav", relation: "alternative_to", status: "conditional", conditions: "Grav is a flat-file CMS with a modern developer/admin model; Bludit targets simpler flat-file JSON content and themes.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Bludit themes/plugins execute PHP and content lives in files: patch Bludit/plugins, protect the admin panel, restrict uploads, and back up the content directory."
evidence:
  - {id: "ev-001", claim: "Bludit is distributed under the MIT License in the bludit/bludit repository on GitHub.", source_url: "https://github.com/bludit/bludit/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Bludit documentation covers installation, themes, plugins, content management, and configuration.", source_url: "https://docs.bludit.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms bludit/bludit latest stable version 3.22.0 (accessed 2026-12-12).","source_url":"https://github.com/bludit/bludit/releases/tag/3.22.0","source_tier":"tier2_registry_advisory","version_scope":"3.22.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bludit: versions.tracked_majors (source: https://github.com/bludit/bludit/releases).'
    source_url: https://github.com/bludit/bludit/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/bludit/bludit/releases?per_page=100&page=1). github releases bludit/bludit: major 0 last tag 0.7.2 published 2015-12-10; major 2 first tag 2.0…'
    source_url: https://api.github.com/repos/bludit/bludit/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Bludit releases."
  - "Bludit plugin ecosystem maintenance per plugin was not pinned here."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response templates over flat-file JSON content"
  install_command: "Download Bludit from https://www.bludit.com/releases/ and unpack it in the web root"
  routing_model: "template_routing"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["flat_file_content", "admin_panel", "themes", "plugins"]
  starter_cli: null
---

# Bludit

## Overview
Bludit is a flat-file PHP CMS. Pages and settings are stored as JSON files rather than in a database, while editors use a simple admin panel and developers build themes and plugins in PHP, making small sites easy to host and move as files.

## When to use
- Small blogs/portfolios/docs that want an admin panel without a database.
- Portable flat-file sites with simple themes/plugins.

## When to avoid
- Scale, commerce, or complex relational content needs.
- Multi-site/multi-author operations requiring database workflows.

## Installation and setup
Download Bludit and unpack it into the web root, then complete the web installer:
```bash
# Download Bludit from https://www.bludit.com/releases/ and unpack it under your web server document root.
```

## Configuration and usage
Render page fields in a Bludit theme template:

```php
<h1><?php echo $page->title(); ?></h1>
<article><?php echo $page->content(); ?></article>
```

## Limitations and trade-offs
- Flat-file storage limits querying, scale, and concurrent editing patterns.
- Plugin/theme ecosystem is smaller than WordPress.
- File permissions and backups for the content directory are operational duties.

## Security and trust
- Protect /admin with strong credentials and HTTPS; patch Bludit and plugins.
- Keep content JSON and uploads backed up and web-server write access scoped.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Bludit versions semantically on the CMS line; pin a minor and test theme/plugin compatibility on upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bludit is distributed under the MIT License in the bludit/bludit repository on GitHub. | https://github.com/bludit/bludit/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Bludit documentation covers installation, themes, plugins, content management, and configuration. | https://docs.bludit.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Bludit releases. Bludit plugin ecosystem maintenance per plugin was not pinned here.
