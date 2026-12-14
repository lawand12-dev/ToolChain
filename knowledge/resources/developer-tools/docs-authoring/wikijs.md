---
schema_version: "2.0.0"
id: "tech:wikijs"
record_revision: 1
kind: "developer_tool"
name: "Wiki.js"
aliases: ["Wiki.js wiki"]
summary: "Modern open-source wiki application running on Node.js with Markdown and page builders, Git storage sync options, and support for PostgreSQL, MySQL, MariaDB, or SQLite."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "self-hosted", "documentation", "markdown", "javascript", "full-text-search"]
maintainer:
  name: "Requarks"
  type: "company"
  url: "https://js.wiki/"
external_ids:
  github_repo: "requarks/wiki"
links:
  official_site: "https://js.wiki/"
  documentation: null
  repository: "https://github.com/requarks/wiki"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0-only-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  note: "Actively developed Node.js wiki from Requarks with pluggable storage backends including Git, database, and disk sync."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.9.0"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2017-07-22'
    - major: '2'
      status: unknown
      released_at: '2019-11-18'
    - major: '3'
      status: current
      released_at: '2026-11-01'
fit:
  use_when:
    - {statement: "You want a polished self-hosted wiki with Markdown editing, search, groups, and themes on your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You want wiki pages backed by Git sync or a mainstream SQL database rather than a single-vendor database format.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your docs are versioned in Git and built in CI; static generators like Docusaurus avoid running a wiki server.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot operate a Node.js web service and database; Wiki.js is a server application, not a hosted default.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Modern wiki UX with flexible storage backends, traded against operating a Node service and copyleft licence obligations.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "Wiki.js can store its content data in PostgreSQL (also MySQL, MariaDB, or SQLite) when the database storage backend is selected.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process", "outbound_network"]
  trust_notes: "Wiki.js is a multi-user web service; run it behind TLS, restrict editor groups, and remember Git-sync modes can commit page content to connected repositories."
evidence:
  - {id: "ev-001", claim: "The official requarks/wiki repository presents Wiki.js under the AGPL-3.0 licence as a modern open-source wiki application.", source_url: "https://github.com/requarks/wiki", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Wiki.js site documents its features, storage backends, and self-hosted deployment model.", source_url: "https://js.wiki/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms requarks/wiki latest stable version 3.9.0 (accessed 2026-12-12).","source_url":"https://github.com/requarks/wiki/releases/tag/3.9.0","source_tier":"tier2_registry_advisory","version_scope":"3.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wikijs: versions.tracked_majors (source: https://github.com/requarks/wiki/releases).'
    source_url: https://github.com/requarks/wiki/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/requarks/wiki/releases?per_page=100&page=1). github releases requarks/wiki: major 1 last tag v1.0.102 published 2018-08-03; major 2 first tag 2…'
    source_url: https://api.github.com/repos/requarks/wiki/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check js.wiki before citing one."
  - "Major-version storage and module differences affect upgrades; follow the Wiki.js upgrade notes for your storage backend."
spec:
  interface: "browser"
  install_methods: ["docker"]
  primary_workflows: ["self_hosted_wiki_publishing", "markdown_documentation", "git_backed_wiki_sync", "team_knowledge_base"]
  config_files: ["config.yml"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Wiki.js

## Overview
Wiki.js is a modern open-source wiki application written in Node.js by Requarks. It provides Markdown and visual page editing, full-text search, user groups and permissions, themes, and integrations, with pluggable storage so pages can live in a database or sync to Git and disk. It is AGPL-3.0-only licensed and is usually run self-hosted, commonly via its official Docker image, as a team knowledge base.

## When to use
- You want a polished self-hosted wiki with Markdown editing, search, groups, and themes on your own infrastructure.
- You want wiki pages backed by Git sync or a mainstream SQL database rather than a single-vendor database format.

## When to avoid
- Your docs are versioned in Git and built in CI; static generators like Docusaurus avoid running a wiki server.
- You cannot operate a Node.js web service and database; Wiki.js is a server application, not a hosted default.

## Installation and setup
Run Wiki.js with its Docker image and a database (PostgreSQL shown):
```bash
docker run -d --name wiki -p 3000:3000 -e DB_TYPE=postgres requarks/wiki:2
docker logs wiki | head -20   # finish first-run admin setup in the browser
```

## Configuration and usage
First-run setup chooses the storage backend and admin account; ongoing config is mainly environment variables plus in-app modules:
```bash
# config.yml / environment selects DB_TYPE, host, and credentials for local installs
test -f config.yml && head -30 config.yml || echo "container installs use environment variables"
```

## Limitations and trade-offs
- AGPL-3.0-only terms matter if you modify and network-serve Wiki.js for third parties; review obligations before embedding it.
- Running a Node service plus database is operational work that static documentation sites avoid entirely.
- Storage backend choice (database vs Git sync) shapes backup, search, and migration behaviour for the life of the wiki.

## Security and trust
- Put Wiki.js behind TLS with strong admin credentials and restrictive editor groups; pages may hold internal procedures.
- Git-sync storage writes commits with the configured credentials; scope that token to the wiki content repository only.

## Version notes
- Exact latest stable release was not pinned for this record; check js.wiki or GitHub releases of requarks/wiki.
- Wiki.js is AGPL-3.0-only licensed; modules and themes may carry additional terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Wiki.js repository and AGPL-3.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Wiki.js site | js.wiki | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check js.wiki before citing one. Major-version storage and module differences affect upgrades; follow the Wiki.js upgrade notes for your storage backend.
