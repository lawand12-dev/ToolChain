---
schema_version: "2.0.0"
id: "tech:redwoodjs"
record_revision: 1
kind: "framework"
name: "RedwoodJS"
aliases: ["Redwood"]
summary: "Full-stack React and GraphQL framework that scaffolds cells, services, and Prisma-backed CRUD applications for relational web products."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "fullstack", "graphql", "api-first", "react"]
maintainer: {name: "RedwoodJS community", type: "community", url: "https://redwoodjs.com"}
external_ids: {github_repo: "redwoodjs/redwood"}
links: {official_site: "https://redwoodjs.com", documentation: "https://redwoodjs.com/docs/quick-start", repository: "https://github.com/redwoodjs/redwood", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Original RedwoodJS framework is winding down after the 2025 split into RedwoodSDK and the renamed GraphQL-framework line; evaluate successors carefully for new apps."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-04-23'
    - major: '1'
      status: eol
      released_at: '2022-04-04'
      snapshot_path: "knowledge/versions/tech-redwoodjs/1.md"
      migration_url: "https://api.github.com/repos/redwoodjs/redwood/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2022-06-17'
      snapshot_path: "knowledge/versions/tech-redwoodjs/2.md"
      migration_url: "https://api.github.com/repos/redwoodjs/redwood/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2022-09-14'
      snapshot_path: "knowledge/versions/tech-redwoodjs/3.md"
      migration_url: "https://api.github.com/repos/redwoodjs/redwood/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2023-01-30'
      snapshot_path: "knowledge/versions/tech-redwoodjs/4.md"
      migration_url: "https://api.github.com/repos/redwoodjs/redwood/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2023-04-27'
      snapshot_path: "knowledge/versions/tech-redwoodjs/5.md"
      migration_url: "https://api.github.com/repos/redwoodjs/redwood/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2023-07-28'
    - major: '7'
      status: unknown
      released_at: '2024-02-20'
    - major: '8'
      status: current
      released_at: '2024-09-04'
fit:
  use_when:
    - {statement: "You maintain an existing RedwoodJS app built on cells/services/GraphQL and Prisma.", evidence_ids: ["ev-002"]}
    - {statement: "Your relational CRUD product fits Redwood conventions and you accept maintenance-mode upstream.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new full-stack app; prefer an actively developed framework or the Redwood successors after evaluation.", evidence_ids: ["ev-002"]}
    - {statement: "You need RSC-first React architecture rather than GraphQL cells.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Redwood conventions scaffold CRUD fast, but maintenance-mode status makes new adoption a strategic risk.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "alternative_to", status: "conditional", conditions: "Next.js is an actively developed React/RSC framework; original RedwoodJS centers GraphQL cells/services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:graphql", relation: "works_with", status: "verified", conditions: "RedwoodJS exposes its API layer as GraphQL services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "RedwoodJS frontends are React applications using cells and routes.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Redwood GraphQL services are the trust boundary: authorize resolvers/services and validate inputs; keep Prisma/Redwood patched."
evidence:
  - {id: "ev-001", claim: "RedwoodJS is distributed under the MIT License in the redwoodjs/redwood repository on GitHub.", source_url: "https://github.com/redwoodjs/redwood/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official RedwoodJS quick-start documentation covers creating apps, cells, services, and GraphQL APIs.", source_url: "https://redwoodjs.com/docs/quick-start", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms redwoodjs/redwood latest stable version 8.9.0 (accessed 2026-12-12).","source_url":"https://github.com/redwoodjs/redwood/releases/tag/v8.9.0","source_tier":"tier2_registry_advisory","version_scope":"8.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:redwoodjs: versions.tracked_majors (source: https://github.com/redwoodjs/redwood/releases).'
    source_url: https://github.com/redwoodjs/redwood/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/redwoodjs/redwood/releases?per_page=100&page=1). github releases redwoodjs/redwood: major 0 last tag v0.50.0 published 2022-03-23; major 5 firs…'
    source_url: https://api.github.com/repos/redwoodjs/redwood/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official RedwoodJS releases."
  - "The maintained successor path (RedwoodSDK versus renamed GraphQL line) needs project-specific verification before new adoption."
spec:
  domain: "fullstack_web"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "React frontend with GraphQL services API and Prisma data layer"
  install_command: "yarn create redwood-app ./my-app"
  routing_model: "file_and_pages_router"
  deployment_targets: ["nodejs", "serverless", "docker"]
  built_in_capabilities: ["graphql_services", "cells", "prisma_schema", "auth_scaffolding"]
  starter_cli: "yarn create redwood-app"
---

# RedwoodJS

## Overview
RedwoodJS is a full-stack framework combining React pages/cells, GraphQL services, and Prisma data access. The original framework entered a winding-down phase after the 2025 split into RedwoodSDK and a renamed GraphQL-framework line, so new adoption should evaluate successors first.

## When to use
- Existing RedwoodJS applications maintained on cells/services conventions.
- Relational CRUD products already invested in Redwood patterns.

## When to avoid
- New applications without a successor-framework evaluation.
- RSC-first architectures.

## Installation and setup
Scaffold a Redwood app:

```bash
yarn create redwood-app ./my-app
cd my-app
yarn redwood dev
```

## Configuration and usage
A Redwood service function:

```typescript
export const health = () => {
  return { ok: true };
};
```

## Limitations and trade-offs
- Redwood conventions scaffold CRUD fast, but maintenance-mode status makes new adoption a strategic risk.
- Maintenance-mode upstream is the central trade-off for new projects.
- GraphQL-first API may not fit REST/mobile clients.

## Security and trust
- Redwood GraphQL services are the trust boundary: authorize resolvers/services and validate inputs; keep Prisma/Redwood patched.
- Authorize in services/resolvers, validate GraphQL inputs, and track successor migration guidance.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Original RedwoodJS is winding down following the 2025 RedwoodSDK split; verify the successor path before adopting.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | RedwoodJS is distributed under the MIT License in the redwoodjs/redwood repository on GitHub. | https://github.com/redwoodjs/redwood/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official RedwoodJS quick-start documentation covers creating apps, cells, services, and GraphQL APIs. | https://redwoodjs.com/docs/quick-start | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official RedwoodJS releases. The maintained successor path (RedwoodSDK versus renamed GraphQL line) needs project-specific verification before new adoption.
