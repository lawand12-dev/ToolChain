---
schema_version: "2.0.0"
id: "tech:wasp"
record_revision: 2
kind: "framework"
name: "Wasp"
aliases: ["Wasp Lang"]
summary: "Wasp is a full-stack framework with its own DSL that generates a React frontend, Node.js backend, Prisma data model, and deployment for type-safe web apps."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "fullstack", "react", "api-first", "typed"]
maintainer: {name: "Wasp", type: "company", url: "https://wasp.sh"}
external_ids: {github_repo: "wasp-lang/wasp"}
links: {official_site: "https://wasp.sh", documentation: "https://wasp.sh/docs", repository: "https://github.com/wasp-lang/wasp", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; Wasp hosting/deployment services are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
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
  latest_stable: "0.26.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-10-29"
fit:
  use_when:
    - {statement: "You are building a CRUD web app and want React, backend operations, auth, and Prisma generated from one DSL.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants type-safe client/server operations without hand-wiring a separate backend framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need full manual control over backend/layout architecture; Wasp DSL generation constrains unconventional designs.", evidence_ids: ["ev-002"]}
    - {statement: "Your app is a static site, mobile app, or non-web service rather than a Wasp-declared web application.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Wasp generates much of a full-stack app from a small DSL, at the cost of learning Wasp declarations and its generated architecture.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Wasp generates React frontend pages for declared routes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:prisma", relation: "works_with", status: "conditional", conditions: "Wasp declares data models that compile to a Prisma schema and database access.", evidence_ids: ["ev-002"]}
  - target_id: "tech:blitzjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are full-stack frameworks with an integrated data layer and frontend; Wasp uses its own DSL compiling to React, Prisma and Node while Blitz builds on Next.js conventions."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Wasp code generation runs locally with workspace access; review generated code and keep Prisma/database credentials out of client code."
evidence:
  - {id: "ev-001", claim: "Wasp is distributed under the MIT License in the wasp-lang/wasp repository on GitHub.", source_url: "https://github.com/wasp-lang/wasp/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Wasp documentation covers the DSL, entities, operations, auth, frontend pages, and deployment targets.", source_url: "https://wasp.sh/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official wasp-lang/wasp release v0.26.1 confirms latest stable version 0.26.1.", source_url: "https://github.com/wasp-lang/wasp/releases/tag/v0.26.1", source_tier: "tier1_official_primary", version_scope: "0.26.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official wasp-lang/wasp releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/wasp-lang/wasp/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Blitz.js site describes Blitz as a fullstack toolkit for Next.js providing libraries and conventions to manage everything from the database to the frontend in a single app."
    source_url: "https://blitzjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Wasp releases."
  - "Wasp-managed hosting pricing and limits were not verified in this revision."
spec:
  domain: "fullstack_web"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "React frontend with Node.js backend generated from a Wasp DSL declaration"
  install_command: "curl -sL https://package.wasp-lang.dev/install.sh | sh -s"
  routing_model: "declared_routes_and_pages"
  deployment_targets: ["docker", "flyio", "railway", "netlify"]
  built_in_capabilities: ["auth", "prisma_entities", "type_safe_operations", "jobs"]
  starter_cli: "wasp new"
---

# Wasp

## Overview
Wasp is a full-stack framework built around a declarative language. You declare the app, entities, API operations, auth methods, pages, and routes in a .wasp file, and Wasp generates the React client, Node.js server, Prisma schema, and type-safe RPC between them.

## When to use
- You are building a CRUD web app and want React, backend operations, auth, and Prisma generated from one DSL.
- Your team wants type-safe client/server operations without hand-wiring a separate backend framework.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need full manual control over backend/layout architecture; Wasp DSL generation constrains unconventional designs.
- Your app is a static site, mobile app, or non-web service rather than a Wasp-declared web application.

## Installation and setup
Review the installer script before running it, then scaffold an app:

```bash
curl -sL https://package.wasp-lang.dev/install.sh | sh -s
wasp new my-app
```

## Configuration and usage
```wasp
app myApp {
  title: "My App",
  auth: {
    userSignup: true,
    methods: ["email"],
    onAuthFailedRedirectTo: "/login"
  }
}

route rootPath "/" -> RootPage
page RootPage {
  component: import { Root } from "./src/Root"
}
```

## Limitations and trade-offs
- Wasp generates much of a full-stack app from a small DSL, at the cost of learning Wasp declarations and its generated architecture.
- Generated architecture accelerates conventional apps but escape hatches must be learned for unusual requirements.
- Wasp deployment targets and generated Prisma/Node stack are framework opinions you adopt wholesale.

## Security and trust
- Wasp code generation runs locally with workspace access; review generated code and keep Prisma/database credentials out of client code.
- Review the install script before execution, audit generated server code, and keep database/auth secrets in server-side environment variables only.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Wasp versions its DSL and compiler semantically; follow Wasp changelog/migration notes when upgrading projects.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Wasp is distributed under the MIT License in the wasp-lang/wasp repository on GitHub. | https://github.com/wasp-lang/wasp/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Wasp documentation covers the DSL, entities, operations, auth, frontend pages, and deployment targets. | https://wasp.sh/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Wasp releases. Wasp-managed hosting pricing and limits were not verified in this revision.
