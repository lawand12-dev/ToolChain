---
schema_version: "2.0.0"
id: "tech:dokuwiki"
record_revision: 2
kind: "developer_tool"
name: "DokuWiki"
aliases: []
summary: "Self-hosted PHP wiki storing pages as plain-text files without a database, using namespaces, access control lists, and a plugin ecosystem."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "self-hosted", "documentation", "gpl"]
maintainer:
  name: "DokuWiki contributors"
  type: "community"
  url: "https://www.dokuwiki.org/"
external_ids:
  github_repo: "dokuwiki/dokuwiki"
links:
  official_site: "https://www.dokuwiki.org/"
  documentation: "https://github.com/dokuwiki/dokuwiki/blob/HEAD/README"
  repository: "https://github.com/dokuwiki/dokuwiki"
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Database-free PHP wiki kept simple by storing pages as plain files, tuned for small teams and intranets."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026-07-14"
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want a small self-hosted PHP wiki with no database to administer, using namespaces over plain-text files.", evidence_ids: ["ev-002"]}
    - {statement: "You need built-in accounts and ACLs for a team or intranet wiki without heavy infrastructure.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need large-scale wiki publishing with structured data and extensions at Wikipedia's scope; MediaWiki fits better.", evidence_ids: ["ev-002"]}
    - {statement: "You want a zero-server single-file notebook; TiddlyWiki serves personal use without PHP hosting.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "No-database simplicity and easy backups of plain files, traded against scaling limits and a PHP-hosting requirement.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bookstack", relation: "alternative_to", conditions: "Both are self-hosted team wikis; BookStack offers a polished books/chapters model, DokuWiki offers database-free namespaces and files.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wikijs", relation: "alternative_to", conditions: "Both are self-hosted documentation wikis; Wiki.js is a modern Node application, DokuWiki is a database-free PHP application.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mediawiki", relation: "alternative_to", conditions: "Both are self-hosted wikis; DokuWiki stores database-free plain-text files while MediaWiki uses a database-backed model.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "DokuWiki stores page content and ACLs on your server; keep PHP updated, restrict write access to the data directory, and vet plugins."
evidence:
  - {id: "ev-001", claim: "The official dokuwiki/dokuwiki repository publishes DokuWiki as GPL-licenced PHP wiki software storing pages as plain-text files.", source_url: "https://github.com/dokuwiki/dokuwiki", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official DokuWiki site documents a self-hosted wiki with namespaces, access control, and no database requirement.", source_url: "https://www.dokuwiki.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official dokuwiki/dokuwiki GitHub release release-2026-07-14 exists for the recorded DokuWiki latest stable version."
    source_url: "https://github.com/dokuwiki/dokuwiki/releases/tag/release-2026-07-14"
    source_tier: "tier1_official_primary"
    version_scope: "2026-07-14"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check dokuwiki.org before citing one."
spec:
  interface: "browser"
  install_methods: ["installer", "source_build"]
  primary_workflows: ["wiki_publishing", "namespace_documentation", "access_controlled_pages", "plain_file_backups"]
  config_files: ["conf/local.php"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# DokuWiki

## Overview
DokuWiki is a GPL-licensed, self-hosted wiki written in PHP that stores all pages as plain-text files — no database required. Pages are organised into namespaces (folders) with built-in access control lists, revision history, and a large plugin ecosystem for authentication backends such as LDAP. Its no-database design makes installation, backup, and migration simple for small teams and intranets.

## When to use
- You want a small self-hosted PHP wiki with no database to administer, using namespaces over plain-text files.
- You need built-in accounts and ACLs for a team or intranet wiki without heavy infrastructure.

## When to avoid
- You need large-scale wiki publishing with structured data and extensions at Wikipedia's scope; MediaWiki fits better.
- You want a zero-server single-file notebook; TiddlyWiki serves personal use without PHP hosting.

## Installation and setup
Install DokuWiki on any PHP web server with the documented installer:
```bash
# On a PHP-capable web server, unpack DokuWiki and run the installer:
php -v | head -1
```

## Configuration and usage
Main settings live in conf/local.php; keep data directories writable only by the web server:
```bash
grep -E "^\$conf\['title'\]" conf/local.php || echo "finish setup at install.php"
```

## Limitations and trade-offs
- File-based storage simplifies operations but scales less cleanly than database-backed wikis at very large page counts.
- PHP hosting and plugin vetting remain operator responsibilities.
- Syntax and namespace model differ from Markdown-first documentation generators.

## Security and trust
- ACLs only help if authentication is configured; review default permissions before exposing a wiki.
- Vet plugins and keep PHP/DokuWiki updated; the data directory must not be directly web-accessible.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- DokuWiki is GPL-2.0-or-later licensed; check dokuwiki.org for the current stable release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official dokuwiki/dokuwiki repository publishes DokuWiki as GPL-licenced PHP wiki soft | github.com | 2026-12-11 |
| `ev-002` | The official DokuWiki site documents a self-hosted wiki with namespaces, access control, a | www.dokuwiki.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. Exact latest stable release number was not pinned for this record on 2026-12-11; check dokuwiki.org before citing one.
