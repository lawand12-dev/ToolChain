---
schema_version: "2.0.0"
id: "tech:payload"
record_revision: 2
kind: "framework"
name: "Payload CMS"
aliases: ["Payload"]
summary: "Open-source TypeScript CMS and application framework built on Next.js for defining collections and APIs with strict types and a database adapter."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "typescript", "javascript", "nodejs", "api-first", "fullstack"]
maintainer: {name: "Payload", type: "company", url: "https://payloadcms.com"}
external_ids: {context7_id: "/payloadcms/payload", github_repo: "payloadcms/payload"}
links: {official_site: "https://payloadcms.com", documentation: "https://payloadcms.com/docs", repository: "https://github.com/payloadcms/payload", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.96.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2024-04-26"
    - major: '3'
      status: current
      released_at: "2024-11-19"
fit:
  use_when:
    - {statement: "You build Next.js apps and want a typed CMS with collections, access control, and Local/REST/GraphQL APIs in the same codebase.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer defining content models in TypeScript config with a database adapter you choose.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a non-Next.js or non-TypeScript stack, or a fully managed SaaS CMS with no app code.", evidence_ids: ["ev-002"]}
    - {statement: "Your content team wants a hosted editor with no developer-operated deployment.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Payload integrates deeply with Next.js, which simplifies full-stack apps but ties the CMS to that ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "requires", status: "verified", conditions: "Payload CMS v3 runs inside a Next.js application and uses its server components and routes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", status: "conditional", conditions: "Payload can use the Postgres database adapter (@payloadcms/db-postgres) when configured.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mongodb"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Payload officially supports MongoDB through its Mongoose database adapter when MongoDB is configured."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Payload access control and collection hooks run server-side: validate inputs, scope database credentials, and keep Next.js/Payload patched."
evidence:
  - {id: "ev-001", claim: "Payload CMS is distributed under the MIT License in the payloadcms/payload repository on GitHub.", source_url: "https://github.com/payloadcms/payload/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Payload documentation covers installation into Next.js, configuration, collections, the Local API, REST and GraphQL APIs, and database adapters.", source_url: "https://payloadcms.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official payloadcms/payload release v3.96.0 confirms latest stable version 3.96.0.", source_url: "https://github.com/payloadcms/payload/releases/tag/v3.96.0", source_tier: "tier1_official_primary", version_scope: "3.96.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official payloadcms/payload releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/payloadcms/payload/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Payload database documentation lists MongoDB with Mongoose among the officially supported database adapters."
    source_url: "https://payloadcms.com/docs/database/overview"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Payload releases."
  - "Database adapter maturity per adapter (Postgres, MongoDB, SQLite) was not pinned in this revision."
spec:
  domain: "headless_cms"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Next.js full-stack framework: Payload admin and APIs run inside Next.js routes/server components with a configured database adapter"
  install_command: "npx create-payload-app@latest"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["collections", "access_control", "local_api", "rest_api", "graphql_api", "admin_ui", "lexical_editor"]
  starter_cli: "create-payload-app"
---

# Payload CMS

## Overview
Payload CMS is an open-source, TypeScript-first CMS-framework that lives inside a Next.js application. Developers declare collections and globals in a typed config, Payload generates an admin UI and Local, REST, and GraphQL APIs, and a database adapter (for example Postgres) persists content.

## When to use
- Next.js products needing a first-party CMS with typed content models.
- Apps that want CMS data queried without HTTP via the Local API.

## When to avoid
- Non-Next.js stacks or no-code editorial setups with no developer deployment.
- Teams that prefer a managed SaaS content platform.

## Installation and setup
Scaffold a Payload project, or add Payload packages to an existing Next.js app:

```bash
npx create-payload-app@latest my-cms
cd my-cms
npm install
npm run dev
```

## Configuration and usage
A minimal Payload config with the Postgres adapter:

```typescript
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
export default buildConfig({
  editor: lexicalEditor(),
  collections: [],
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URI ?? '' } }),
  secret: process.env.PAYLOAD_SECRET ?? '',
});
```

## Limitations and trade-offs
- Payload is coupled to Next.js versions and React server-component patterns.
- You operate hosting and the database when self-deploying the app.
- Collection hooks and access control are powerful but become application code to maintain.

## Security and trust
- Payload access control and collection hooks run server-side: validate inputs, scope database credentials, and keep Next.js/Payload patched.
- Keep DATABASE_URI and PAYLOAD_SECRET in server-only environment variables and rotate them if exposed.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Payload 3.x targets Next.js app-router applications; pin Payload and Next.js versions together and follow upgrade guides between majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Payload CMS is distributed under the MIT License in the payloadcms/payload repository on GitHub. | https://github.com/payloadcms/payload/blob/HEAD/LICENSE.md | 2026-12-11 |
| `ev-002` | Official Payload documentation covers installation into Next.js, configuration, collections, the Local API, REST and GraphQL APIs, and database adapters. | https://payloadcms.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Payload releases. Database adapter maturity per adapter (Postgres, MongoDB, SQLite) was not pinned in this revision.
