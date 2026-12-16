---
schema_version: "2.0.0"
id: "tech:keystone"
record_revision: 2
kind: "framework"
name: "KeystoneJS"
aliases: ["Keystone"]
summary: "Open-source Node.js headless CMS framework for building typed content APIs and admin UI with Prisma on PostgreSQL, MySQL, or SQLite."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "typescript", "javascript", "nodejs", "api-first", "graphql"]
maintainer: {name: "KeystoneJS Contributors", type: "community", url: "https://keystonejs.com"}
external_ids: {github_repo: "keystonejs/keystone"}
links: {official_site: "https://keystonejs.com", documentation: "https://keystonejs.com/docs", repository: "https://github.com/keystonejs/keystone", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; hosting and database costs are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You build Node.js products and want a typed headless CMS with lists, an admin UI, and GraphQL APIs from schema code.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer Prisma-backed content models on PostgreSQL, MySQL, or SQLite controlled in TypeScript.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully managed SaaS CMS with no server or database to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Node.js/TypeScript, or your content team wants a no-code visual page builder.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Keystone gives code-first typed content APIs, but you operate the Node server, Prisma migrations, and database when self-hosting.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Keystone runs as a Node.js application scaffolded and started with npm.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", status: "conditional", conditions: "Keystone can use PostgreSQL through Prisma when configured as the database provider.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:payload", relation: "alternative_to", status: "conditional", conditions: "Payload runs inside Next.js; Keystone is a standalone Node.js CMS framework with Prisma storage.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Keystone access control and hooks run server-side: scope database credentials, validate list inputs, and keep Node and Prisma packages patched."
evidence:
  - {id: "ev-001", claim: "KeystoneJS is distributed under the MIT License in the keystonejs/keystone repository on GitHub.", source_url: "https://github.com/keystonejs/keystone", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Keystone documentation covers creating an app, lists and fields, Prisma databases, the admin UI, and GraphQL APIs.", source_url: "https://keystonejs.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "The repository README banner presents Keystone as 'The superpowered CMS for developers' and links the @keystone-6/core npm package.", source_url: "https://github.com/keystonejs/keystone/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
  - {id: "ev-004", claim: "The repository LICENSE file is the MIT License, copyright 2024 Thinkmill Labs Pty Ltd.", source_url: "https://github.com/keystonejs/keystone/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
unknowns:
  - "Exact latest stable Keystone patch version was not verified in this revision; check the official Keystone releases."
  - "Per-provider Prisma limitations for PostgreSQL, MySQL, and SQLite were not pinned in this revision."
spec:
  domain: "headless_cms"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Node.js server rendering the Keystone admin UI and GraphQL APIs over Prisma-backed lists"
  install_command: "npm create keystone-app@latest my-project"
  routing_model: "admin_and_api_routes"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["lists_and_fields", "admin_ui", "graphql_api", "prisma_migrations", "access_control"]
  starter_cli: "create-keystone-app"
---

# KeystoneJS

## Overview
KeystoneJS is an open-source headless CMS framework for Node.js. Developers define lists and fields in TypeScript, Keystone generates an admin UI and GraphQL APIs on top of Prisma, and frontends consume typed content APIs backed by PostgreSQL, MySQL, or SQLite.

## When to use
- Node.js products needing typed content models with a generated admin.
- Teams preferring Prisma schemas and migrations under their own hosting.

## When to avoid
- Managed SaaS content operations with no server or database duties.
- Non-Node stacks or visual page-building workflows.

## Installation and setup
Scaffold a Keystone project and start the dev server:

```bash
npm create keystone-app@latest my-project
cd my-project
npm run dev
```

## Configuration and usage
A minimal Keystone config with one list:

```typescript
import { config, list } from "@keystone-6/core";
import { text } from "@keystone-6/core/fields";
export default config({
  db: { provider: "postgresql", url: process.env.DATABASE_URL ?? "" },
  lists: {
    Post: list({ fields: { title: text() } }),
  },
});
```

## Limitations and trade-offs
- You operate hosting, Prisma migrations, backups, and upgrades when self-hosting.
- GraphQL-first APIs may need REST adapters or client discipline for simple consumers.
- Hooks and access control become application code to maintain and test.

## Security and trust
- Keystone access control and hooks run server-side: scope database credentials, validate list inputs, and keep Node and Prisma packages patched.
- Keep DATABASE_URL in server-only environment variables and rotate it if exposed.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Keystone 6 is the current major line; pin framework and Prisma versions together and follow upgrade guides. Exact latest-stable patches are in Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | KeystoneJS is distributed under the MIT License in the keystonejs/keystone repository on GitHub. | https://github.com/keystonejs/keystone | 2026-12-11 |
| `ev-002` | Official Keystone documentation covers creating an app, lists and fields, Prisma databases, the admin UI, and GraphQL APIs. | https://keystonejs.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable Keystone patch version was not verified in this revision; check the official Keystone releases. Per-provider Prisma limitations for PostgreSQL, MySQL, and SQLite were not pinned in this revision.
