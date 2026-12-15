---
schema_version: "2.0.0"
id: "tech:bookstack"
record_revision: 2
kind: "developer_tool"
name: "BookStack"
aliases: ["BookStack wiki"]
summary: "Self-hosted wiki and documentation platform built on Laravel and MariaDB/MySQL that organises content into books, chapters, and pages with roles and search."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "self-hosted", "documentation", "markdown", "mysql", "full-text-search"]
maintainer:
  name: "BookStack contributors"
  type: "community"
  url: "https://www.bookstackapp.com/"
external_ids:
  github_repo: "BookStackApp/BookStack"
links:
  official_site: "https://www.bookstackapp.com/"
  documentation: https://codeberg.org/bookstack/bookstack
  repository: "https://github.com/BookStackApp/BookStack"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software; hosted BookStack services are separate from the self-hosted release."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["PHP"]
software_status:
  state: "active"
  note: "Actively maintained self-hosted wiki (PHP/Laravel) aimed at internal documentation with books, chapters, pages, and granular permissions."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.12"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-01-31'
    - major: '21'
      status: eol
      released_at: '2021-04-09'
      snapshot_path: "knowledge/versions/tech-bookstack/21.md"
      migration_url: "https://api.github.com/repos/BookStackApp/BookStack/releases?per_page=100&page=1"
    - major: '22'
      status: eol
      released_at: '2022-02-26'
      snapshot_path: "knowledge/versions/tech-bookstack/22.md"
      migration_url: "https://api.github.com/repos/BookStackApp/BookStack/releases?per_page=100&page=1"
    - major: '23'
      status: unknown
      released_at: '2023-01-31'
    - major: '24'
      status: unknown
      released_at: '2024-02-28'
    - major: '25'
      status: unknown
      released_at: '2025-02-26'
    - major: '26'
      status: current
      released_at: '2026-03-15'
fit:
  use_when:
    - {statement: "You want a browsable internal wiki with books, chapters, page hierarchy, and role-based permissions on your own server.", evidence_ids: ["ev-002"]}
    - {statement: "Non-technical teams need WYSIWYG pages, diagrams, and image handling without adopting a developer-docs static site.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your docs must live in Git as code-reviewed Markdown; Docusaurus or MkDocs-style static sites fit that workflow better.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot operate a PHP and MariaDB/MySQL stack; BookStack is a server application, not a zero-ops SaaS default.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Friendly structured wiki publishing with permissions and search, traded against running a PHP web application and its database.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:mysql", relation: "works_with", conditions: "BookStack stores its content and user data in MariaDB or MySQL; a relational database is part of every self-hosted deployment.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:php"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "BookStack is a PHP application for self-hosted documentation wikis."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:mediawiki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "MediaWiki is the wiki software behind Wikipedia; BookStack is a simpler self-hosted documentation wiki organized as books and chapters."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process", "outbound_network"]
  trust_notes: "BookStack is a multi-user web app holding internal documentation; run it behind TLS with strong admin credentials, least-privilege roles, and regular database backups."
evidence:
  - {id: "ev-001", claim: "The official BookStackApp/BookStack repository publishes BookStack under the MIT licence as a self-hosted wiki platform.", source_url: "https://github.com/BookStackApp/BookStack", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official BookStack site documents its books, chapters, and pages model, permissions, and self-hosting requirements.", source_url: "https://www.bookstackapp.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official BookStackApp/BookStack release v26.12 confirms latest stable version 26.12.", source_url: "https://github.com/BookStackApp/BookStack/releases/tag/v26.12", source_tier: "tier1_official_primary", version_scope: "26.12", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official BookStackApp/BookStack repository presents BookStack as a self-hosted documentation and wiki platform application."
    source_url: "https://github.com/BookStackApp/BookStack"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official BookStackApp/BookStack releases page publishes the 26.x release history used for tracked majors."
    source_url: "https://github.com/BookStackApp/BookStack/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official BookStackApp/BookStack releases page lists versioned BookStack releases."
    source_url: "https://github.com/BookStackApp/BookStack/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check bookstackapp.com before citing one."
  - "Self-hosting needs PHP, Composer, and MariaDB/MySQL operations; confirm supported versions for your upgrade path."
spec:
  interface: "browser"
  install_methods: ["composer", "docker"]
  primary_workflows: ["internal_wiki_publishing", "documentation_organisation", "team_knowledge_base", "permissioned_page_management"]
  config_files: [".env"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# BookStack

## Overview
BookStack is a free, open-source, self-hosted wiki and documentation platform built with Laravel (PHP) on MariaDB or MySQL. Content is organised as shelves, books, chapters, and pages, with a visual editor, Markdown support, drawings, image handling, full-text search, and role-based permissions. It targets internal documentation and knowledge bases that non-developers can maintain in a browser, rather than docs-as-code pipelines.

## When to use
- You want a browsable internal wiki with books, chapters, page hierarchy, and role-based permissions on your own server.
- Non-technical teams need WYSIWYG pages, diagrams, and image handling without adopting a developer-docs static site.

## When to avoid
- Your docs must live in Git as code-reviewed Markdown; Docusaurus or MkDocs-style static sites fit that workflow better.
- You cannot operate a PHP and MariaDB/MySQL stack; BookStack is a server application, not a zero-ops SaaS default.

## Installation and setup
Self-host BookStack with PHP and Composer (or the published Docker route), then configure `.env`:
```bash
git clone https://github.com/BookStackApp/BookStack.git bookstack && cd bookstack
composer install
cp .env.example .env   # set APP_URL and database credentials before first run
```

## Configuration and usage
Application behaviour is configured via `.env` and the admin UI; content hierarchy is created in the browser:
```bash
php artisan key:generate
php artisan migrate   # create schema in MariaDB/MySQL, then serve via your web server
```

## Limitations and trade-offs
- Server application to operate: PHP runtime, database, backups, and upgrades are your responsibility unlike static sites.
- Content lives in the database, so Git-based review and diffing of page changes is not the native model.
- Structured books/chapters fit manuals well but are rigid for free-form personal knowledge graphs.

## Security and trust
- Exposed BookStack instances must use TLS, strong admin passwords, and least-privilege roles for editors and viewers.
- Back up the database and uploaded images together; a database-only backup loses page attachments.

## Version notes
- Exact latest stable release was not pinned for this record; check bookstackapp.com or GitHub releases of BookStackApp/BookStack.
- BookStack is MIT-licensed; hosted services and themes are separate from the self-hosted release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | BookStack repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official BookStack site | bookstackapp.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check bookstackapp.com before citing one. Self-hosting needs PHP, Composer, and MariaDB/MySQL operations; confirm supported versions for your upgrade path.
