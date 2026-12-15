---
schema_version: "2.0.0"
id: "tech:pocketbase"
record_revision: 2
kind: "developer_tool"
name: "PocketBase"
aliases: []
summary: "Single-binary Go backend in a file delivering SQLite-backed collections, authentication, realtime subscriptions, file storage, and an admin UI/APIs/SDKs for small-to-medium applications."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "self-hosted", "baas", "auth", "sqlite", "embedded", "api-first"]
maintainer:
  name: "PocketBase contributors"
  type: "community"
  url: "https://pocketbase.io"
external_ids:
  github_repo: "pocketbase/pocketbase"
links:
  official_site: "https://pocketbase.io"
  documentation: "https://pocketbase.io/docs/"
  repository: "https://github.com/pocketbase/pocketbase"
  changelog: "https://github.com/pocketbase/pocketbase/releases"
  pricing: null
  security_advisories: "https://github.com/pocketbase/pocketbase/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source binary free to self-host; your server/hosting and any paid services around it are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT-licensed upstream single-binary release; check the official repository/releases for the current release line before pinning."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.40.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2022-07-07"
fit:
  use_when:
    - statement: "You want a tiny self-hosted backend (auth, CRUD collections, files, realtime) as one binary plus SQLite, with an admin UI and JS SDKs, for a small/medium app or prototype."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need horizontally scaled multi-node writes, a managed cloud SLA, or complex relational reporting beyond a single SQLite-backed node."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Extreme deployment simplicity (one binary, one data directory), traded against single-node SQLite scaling and growing your own backups/HA around it."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:sqlite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PocketBase stores collections and auth data in an embedded SQLite database inside its pb_data directory."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:supabase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Single-binary, self-hosted BaaS alternative to Supabase for small apps that do not need managed PostgreSQL scale or a hosted control plane."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "PocketBase is an open source Go backend with embedded SQLite."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "filesystem_access", "superuser_credentials"]
  trust_notes: "The binary serves admin and APIs from one process: protect superuser credentials and the pb_data directory, put TLS/reverse proxy in front, and back up the SQLite data like a production database."
evidence:
  - id: "ev-001"
    claim: "The pocketbase/pocketbase repository LICENSE.md is the MIT License text."
    source_url: "https://github.com/pocketbase/pocketbase/blob/master/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official PocketBase documentation covers collections, authentication/OAuth2, realtime, file storage, admin UI, APIs/JS SDKs, backups, and JS hooks."
    source_url: "https://pocketbase.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official pocketbase/pocketbase release v0.40.6 confirms latest stable version 0.40.6."
    source_url: "https://github.com/pocketbase/pocketbase/releases/tag/v0.40.6"
    source_tier: "tier1_official_primary"
    version_scope: "0.40.6"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pocketbase/pocketbase releases page publishes the PocketBase release history used for tracked majors."
    source_url: "https://github.com/pocketbase/pocketbase/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pocketbase/pocketbase repository describes PocketBase as an open source Go backend with embedded SQLite."
    source_url: "https://github.com/pocketbase/pocketbase"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable PocketBase release number is not pinned here; check pocketbase/pocketbase releases before pinning a binary in production."
spec:
  interface: "daemon"
  install_methods: ["GitHub release single binary", "Docker (community images)"]
  primary_workflows: ["serve backend + admin UI from one binary", "SQLite collections with rules/APIs", "auth and OAuth2 providers", "realtime subscriptions", "file storage"]
  config_files: ["pb_data directory", "pb_migrations", "pb_hooks (JavaScript hooks)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# PocketBase

## Overview
PocketBase is an MIT-licensed, single-binary Go backend: one executable serves a SQLite-backed REST/realtime API, user authentication (including OAuth2), file storage, and a web admin UI, with JavaScript SDKs/hooks for app logic. It targets small-to-medium applications and prototypes that want a Firebase/Supabase-style backend without a fleet of services.

## When to use
- You want a tiny self-hosted backend (auth, CRUD collections, files, realtime) as one binary plus SQLite, with an admin UI and JS SDKs, for a small/medium app or prototype.

## When to avoid
- You need horizontally scaled multi-node writes, a managed cloud SLA, or complex relational reporting beyond a single SQLite-backed node.

## Installation and setup
Download the release binary for your OS from GitHub, create a superuser, and serve it (data lives in `pb_data` next to the binary):

```bash
./pocketbase superuser create admin@example.org "change-me-not-in-git"
./pocketbase serve --http=127.0.0.1:8090
```

## Configuration and usage
Define collections and access rules in the admin UI or migrations, then query from a JS SDK — public rules and auth tokens still govern every request:

```javascript
import PocketBase from 'pocketbase';
const pb = new PocketBase('http://127.0.0.1:8090');
const posts = await pb.collection('posts').getList(1, 20, { filter: 'status="published"' });
```

## Limitations and trade-offs
- One process, one SQLite file: plan backups, disk, and vertical scaling yourself; read/write concurrency and multi-node HA are out of scope.
- Collection rules and JS hooks are powerful but become your application backend — review them like production code, not console clicks.

## Security and trust
- Protect the superuser account and `pb_data`: anyone with that directory has your database and stored files.
- Serve behind TLS with a reverse proxy, use OAuth2/email auth instead of homemade tokens, and keep collection API rules deny-by-default.

## Version notes
- PocketBase follows semver-ish releases and the exact latest stable version is not pinned here — check GitHub releases and test upgrades against a copy of `pb_data`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pocketbase/pocketbase repository LICENSE.md is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | Official PocketBase documentation covers collections, authentication/OAuth2, realtime, file storage, admin UI, APIs/JS SDKs, backups, and JS hooks. | pocketbase.io | 2026-12-11 |

**Unknowns:** Latest stable PocketBase release number is not pinned here; check pocketbase/pocketbase releases before pinning a binary in production.
