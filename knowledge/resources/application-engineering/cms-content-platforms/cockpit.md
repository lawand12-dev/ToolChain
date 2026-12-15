---
schema_version: "2.0.0"
id: "tech:cockpit"
record_revision: 2
kind: "framework"
name: "Cockpit CMS"
aliases: ["Cockpit"]
summary: "Self-hosted PHP CMS and content API with an admin interface and structured collections for small to mid-sized sites that own their hosting."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "api-first"]
maintainer: {name: "Cockpit CMS contributors", type: "community", url: "https://getcockpit.com"}
links: {official_site: "https://getcockpit.com", documentation: "https://getcockpit.com/documentation/", repository: "https://github.com/Cockpit-HQ/Cockpit", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Self-hosted CMS presented as open source; exact licence and edition terms for your version were not pinned in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Cockpit has had multiple major lines; confirm the exact release line and repository for the version you deploy."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.14.2"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want a self-hosted PHP CMS with an admin interface and structured content collections served through an API.", evidence_ids: ["ev-002"]}
    - {statement: "Your small site or app prefers owning PHP hosting and content storage instead of a managed CMS subscription.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a flat-file, no-database CMS workflow; Grav serves Markdown/Twig content from files instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is JavaScript/TypeScript and you do not want to operate a PHP runtime and admin surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cockpit keeps content and admin self-hosted in PHP, traded against operating the server, updates, and a smaller ecosystem than WordPress.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Cockpit CMS is a PHP application requiring a PHP web runtime.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grav", relation: "alternative_to", status: "conditional", conditions: "Grav is a flat-file PHP CMS with no database; Cockpit centres an admin UI and structured collections with an API.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is the large database-backed PHP CMS ecosystem; Cockpit is a smaller self-hosted content API alternative.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Cockpit is PHP server code with an admin surface: keep PHP and extensions patched, expose admin only over HTTPS with strong accounts, and restrict storage/config file permissions."
evidence:
  - {id: "ev-001", claim: "Cockpit CMS presents itself at getcockpit.com as a self-hosted content management system; exact licence terms were not pinned in this revision.", source_url: "https://getcockpit.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Cockpit site describes a PHP CMS with admin interface, collections, and API access to structured content.", source_url: "https://getcockpit.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.14.2 confirmed via Official Cockpit-HQ/Cockpit GitHub latest release tag v2.14.2. (accessed 2026-12-12).", "source_url": "https://github.com/Cockpit-HQ/Cockpit/releases/tag/v2.14.2", "source_tier": "tier1_official_primary", "version_scope": "2.14.2", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official site describes an MIT-licensed core: 'MIT licensed, forever free' and 'Free & open-source'; no price stated. (accessed 2026-12-12).", "source_url": "https://getcockpit.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official Cockpit documentation page documents the self-hosted PHP CMS with admin interface, collections, and API access."
    source_url: "https://getcockpit.com/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Cockpit-HQ/Cockpit LICENSE file states the MIT License terms for Cockpit Core."
    source_url: "https://raw.githubusercontent.com/Cockpit-HQ/Cockpit/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence terms for the current Cockpit release line were not pinned in this revision; check the official release you download."
  - "Exact latest stable Cockpit version and canonical repository were not verified in this revision; check getcockpit.com releases."
  - "Exact API token mechanics per Cockpit major were not pinned; follow the current Cockpit API documentation for your version."
spec:
  domain: "self_hosted_cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP server-rendered admin interface with content collections exposed through HTTP APIs to separate frontends"
  install_command: "Download Cockpit CMS from getcockpit.com and point a PHP web server at it (no pinned package install)"
  routing_model: "php_server_routes"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["admin_interface", "collections", "content_api", "media_manager"]
  starter_cli: null
---

# Cockpit CMS

## Overview
Cockpit CMS is a self-hosted PHP content management system.
Editors work in a web admin interface over structured collections.
Frontends consume content through HTTP APIs instead of coupled themes.
Hosting runs on standard PHP web servers you control.
It targets small to mid-sized sites and content-driven applications.
The ecosystem is smaller than WordPress or Drupal ecosystems.

## When to use
- Self-hosted PHP sites needing an admin UI over structured collections.
- Headless-style frontends fetching Cockpit content through APIs.
- Small products wanting content ownership without SaaS subscriptions.
- Teams already operating simple PHP hosting estates.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Flat-file, Git-versioned Markdown workflows; Grav fits those better.
- Large editorial estates needing the WordPress plugin ecosystem.
- JavaScript-first stacks unwilling to operate a PHP runtime.
- Sites needing managed hosting, backups, and updates handled for you.

## Installation and setup
Download Cockpit CMS from getcockpit.com and deploy it to PHP hosting.
Point a PHP web server at the installation and complete first-run setup:

```bash
php -S localhost:8000 -t /path/to/cockpit  # local example only
```

Use a production PHP server (Apache, nginx + PHP-FPM, or a host panel) for real deployments.
Keep the Cockpit installation path outside public document roots where your host allows it.

Then create the first admin user and your content collections.

## Configuration and usage
Frontends typically request collection entries through the content API.
Schematic request shape (token mechanics vary by Cockpit major):

```bash
curl -s "http://localhost:8000/api/collections/posts" \
  -H "Authorization: Bearer <api-token>"
```

Define fields per collection in the admin UI, then map API entries
into your frontend templates. Always follow the API documentation
for the exact Cockpit major you deploy.

## Limitations and trade-offs
- Self-hosting means operating PHP, storage, backups, and upgrades.
- The extension ecosystem is much smaller than WordPress ecosystems.
- Exact API and token conventions differ across Cockpit major lines.
- Licence and repository details must be confirmed per downloaded release.

## Security and trust
- Serve the admin interface only over HTTPS with strong admin accounts.
- Keep PHP, Cockpit, and extensions patched on a schedule.
- Restrict file permissions on config, storage, and uploads paths.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Cockpit has shipped multiple major lines with API differences.
- Pin the exact downloaded release and record its licence terms.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Back up content storage before every major upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Cockpit presents a self-hosted CMS at getcockpit.com; licence not pinned here. | https://getcockpit.com | 2026-12-11 |
| `ev-002` | Cockpit describes PHP admin UI, collections, and content APIs. | https://getcockpit.com | 2026-12-11 |

**Unknowns:** Exact licence terms for the current Cockpit release line were not pinned in this revision; check the official release you download. Exact latest stable Cockpit version and canonical repository were not verified in this revision; check getcockpit.com releases. Exact API token mechanics per Cockpit major were not pinned; follow the current Cockpit API documentation for your version.
