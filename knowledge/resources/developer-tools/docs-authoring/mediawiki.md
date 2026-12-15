---
schema_version: "2.0.0"
id: "tech:mediawiki"
record_revision: 2
kind: "developer_tool"
name: "MediaWiki"
aliases: []
summary: "PHP wiki software powering Wikipedia, providing namespaces, categories, revision history, and a large extension ecosystem on a relational database."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "self-hosted", "documentation", "gpl"]
maintainer:
  name: "Wikimedia Foundation"
  type: "foundation"
  url: "https://www.mediawiki.org/"
external_ids:
  github_repo: "wikimedia/mediawiki"
links:
  official_site: "https://www.mediawiki.org/"
  documentation: "https://www.mediawiki.org/wiki/Copyright"
  repository: "https://github.com/wikimedia/mediawiki"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Mature, large-scale wiki platform operated by Wikimedia, requiring a web server and relational database."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.47.0"
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need a proven large-scale collaborative wiki with revisions, categories, and extensions, as operated for Wikipedia.", evidence_ids: ["ev-002"]}
    - {statement: "You want structured, high-traffic internal publishing backed by MySQL, MariaDB, PostgreSQL, or SQLite.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a no-database wiki you can back up as plain files; DokuWiki fits that constraint better.", evidence_ids: ["ev-002"]}
    - {statement: "You need a modern bookshelf-style documentation UI out of the box; BookStack or Wiki.js present differently.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Battle-tested scale, revisions, and extension breadth, traded against database/operations complexity and a traditional wiki interface.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bookstack", relation: "alternative_to", conditions: "Both are self-hosted documentation wikis; BookStack targets polished team documentation, MediaWiki targets large-scale collaborative editing.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wikijs", relation: "alternative_to", conditions: "Both publish self-hosted wiki content; Wiki.js is a modern Node application, MediaWiki is the mature PHP platform behind Wikipedia.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are PHP systems for publishing web content, with MediaWiki providing wiki collaboration and WordPress providing blog and content management publishing.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "MediaWiki runs on your server with a database; harden LocalSettings.php, protect secrets, and review extensions before enabling them."
evidence:
  - {id: "ev-001", claim: "The official MediaWiki copyright page states MediaWiki is free software under the GNU General Public Licence version 2.", source_url: "https://www.mediawiki.org/wiki/Copyright", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official MediaWiki site describes MediaWiki as the wiki software powering Wikipedia and thousands of other wikis.", source_url: "https://www.mediawiki.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.47.0 confirmed via Official MediaWiki download page: 'Download MediaWiki 1.47.0 (.zip)'. (accessed 2026-12-12).", "source_url": "https://www.mediawiki.org/wiki/Download", "source_tier": "tier1_official_primary", "version_scope": "1.47.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "Extensions and skins may carry different licences than MediaWiki itself; check each extension before deployment."
spec:
  interface: "browser"
  install_methods: ["installer", "source_build"]
  primary_workflows: ["wiki_publishing", "collaborative_editing", "revision_history_management", "extension_ecosystem_use"]
  config_files: ["LocalSettings.php"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# MediaWiki

## Overview
MediaWiki is the PHP wiki software developed by the Wikimedia Foundation that powers Wikipedia and thousands of other wikis. It provides namespaces, categories, full revision history with diffs, user accounts, and a vast extension ecosystem, backed by MySQL, MariaDB, PostgreSQL, or SQLite. It is GPL-2.0-only licensed free software built for large-scale collaborative editing and publishing.

## When to use
- You need a proven large-scale collaborative wiki with revisions, categories, and extensions, as operated for Wikipedia.
- You want structured, high-traffic internal publishing backed by MySQL, MariaDB, PostgreSQL, or SQLite.

## When to avoid
- You want a no-database wiki you can back up as plain files; DokuWiki fits that constraint better.
- You need a modern bookshelf-style documentation UI out of the box; BookStack or Wiki.js present differently.

## Installation and setup
Install MediaWiki with its web installer on a PHP server with a supported database:
```bash
# On a PHP web server with a database, unpack MediaWiki and open:
# https://example.org/mw-config/  (web installer)
```

## Configuration and usage
Configuration is generated into LocalSettings.php; secrets belong there or in environment-backed includes, never in pages:
```bash
grep -E "^\$wgSitename" LocalSettings.php || echo "run the web installer first"
```

## Limitations and trade-offs
- Requires a web server plus database and ongoing extension maintenance versus file-based wikis.
- Interface and wikitext are traditional; modern docs-as-code teams may prefer generated sites.
- Extension licence and security posture vary; each extension is its own dependency.

## Security and trust
- Protect LocalSettings.php secrets and restrict installer access after setup.
- Vet extensions like code dependencies and keep MediaWiki/PHP updated.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- MediaWiki core is GPL-2.0-only licensed; extensions and skins may carry different licences.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official MediaWiki copyright page states MediaWiki is free software under the GNU Gene | www.mediawiki.org | 2026-12-11 |
| `ev-002` | The official MediaWiki site describes MediaWiki as the wiki software powering Wikipedia an | www.mediawiki.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. Extensions and skins may carry different licences than MediaWiki itself; check each extension before deployment.
