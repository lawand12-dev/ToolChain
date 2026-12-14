---
schema_version: "2.0.0"
id: "tech:blitzjs"
record_revision: 1
kind: "framework"
name: "Blitz.js"
aliases: ["Blitz"]
summary: "Full-stack React framework adding authentication, a data layer, and routing conventions on top of Next.js-style server rendering for database-backed apps."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "react", "fullstack", "ssr", "auth", "routing"]
maintainer: {name: "Blitz.js contributors", type: "community", url: "https://blitzjs.com"}
external_ids: {npm_package: "blitz", purl: "pkg:npm/blitz", github_repo: "blitz-js/blitz"}
links: {official_site: "https://blitzjs.com", documentation: "https://blitzjs.com/docs", repository: "https://github.com/blitz-js/blitz", changelog: null, pricing: null, security_advisories: null}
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
  note: "Blitz.js is in maintenance mode; evaluate actively developed full-stack React frameworks for new projects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-04-24'
    - major: '2'
      status: unknown
      released_at: '2024-01-04'
    - major: '3'
      status: current
      released_at: '2025-02-21'
fit:
  use_when:
    - {statement: "You maintain an existing Blitz.js application using its auth, sessions, and Prisma-oriented data-layer conventions.", evidence_ids: ["ev-002"]}
    - {statement: "You need full-stack React pages with server rendering, authentication, and typed queries or mutations in one framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new full-stack React project and should evaluate actively developed frameworks such as Next.js.", evidence_ids: ["ev-002"]}
    - {statement: "You expect rapid framework evolution; Blitz.js is in maintenance mode.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Blitz bundles auth and data conventions that speed MVP work, but maintenance status raises long-term risk.", evidence_ids: ["ev-002"]}
    - {statement: "Its Next.js-era conventions differ from current React Server Component frameworks, complicating migration.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "alternative_to", status: "conditional", conditions: "Next.js is the actively developed React full-stack framework; Blitz.js adds auth and data-layer conventions in maintenance mode.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Blitz.js applications render React pages and components.", evidence_ids: ["ev-002"]}
  - target_id: tech:arg
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:boxen
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:dotenv-expand
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:esbuild
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:globby
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:got
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:node-fetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:prompts
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:recast
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:rimraf
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:supports-color
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:ts-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Blitz auth and sessions handle credentials; configure secure cookies and CSRF protections and keep blitz and Next.js patched."
evidence:
  - {id: "ev-001", claim: "Blitz.js is distributed under the MIT License in the blitz-js/blitz repository on GitHub.", source_url: "https://github.com/blitz-js/blitz/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Blitz.js documentation describes full-stack React pages, routing, authentication, and the data layer.", source_url: "https://blitzjs.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms blitz latest stable version 3.0.2 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/blitz","source_tier":"tier2_registry_advisory","version_scope":"3.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:arg for tech:blitzjs: npm registry dependencies of blitz@3.0.2: arg 5.0.1 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:boxen for tech:blitzjs: npm registry dependencies of blitz@3.0.2: boxen 7.0.0 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:blitzjs: npm registry dependencies of blitz@3.0.2: chalk ^4.1.0 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:blitzjs: npm registry dependencies of blitz@3.0.2: chokidar 3.5.3 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:blitzjs: npm registry dependencies of blitz@3.0.2: cross-spawn 7.0.3 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:blitzjs: npm registry dependencies of blitz@3.0.2: debug 4.3.3 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:dotenv for tech:blitzjs: npm registry dependencies of blitz@3.0.2: dotenv 16.0.0 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:dotenv-expand for tech:blitzjs: npm registry dependencies of blitz@3.0.2: dotenv-expand 8.0.3 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:esbuild for tech:blitzjs: npm registry dependencies of blitz@3.0.2: esbuild 0.14.34 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:blitzjs: npm registry dependencies of blitz@3.0.2: fs-extra 10.0.1 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:globby for tech:blitzjs: npm registry dependencies of blitz@3.0.2: globby 13.1.2 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:got for tech:blitzjs: npm registry dependencies of blitz@3.0.2: got ^11.8.1 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:node-fetch for tech:blitzjs: npm registry dependencies of blitz@3.0.2: node-fetch 3.2.3 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:ora for tech:blitzjs: npm registry dependencies of blitz@3.0.2: ora 5.3.0 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:prompts for tech:blitzjs: npm registry dependencies of blitz@3.0.2: prompts 2.4.2 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:recast for tech:blitzjs: npm registry dependencies of blitz@3.0.2: recast 0.20.5 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:rimraf for tech:blitzjs: npm registry dependencies of blitz@3.0.2: rimraf 3.0.2 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:blitzjs: npm registry dependencies of blitz@3.0.2: semver 7.3.8 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:supports-color for tech:blitzjs: npm registry dependencies of blitz@3.0.2: supports-color 8.1.1 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:ts-node for tech:blitzjs: npm registry dependencies of blitz@3.0.2: ts-node 10.9.1 (source: https://registry.npmjs.org/blitz).'
    source_url: https://registry.npmjs.org/blitz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: registry draft applied to tech:blitzjs: versions.tracked_majors (source: https://github.com/blitz-js/blitz/releases).'
    source_url: https://github.com/blitz-js/blitz/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/blitz-js/blitz/releases?per_page=100&page=1). github releases blitz-js/blitz: major 0 last tag v0.45.5 published 2022-07-15; major 2 first tag…'
    source_url: https://api.github.com/repos/blitz-js/blitz/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Blitz.js releases."
  - "The maintenance support horizon and migration path from Blitz.js were not pinned in this revision."
spec:
  domain: "fullstack_web"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "React server rendering with Blitz auth, sessions, and data-layer queries"
  install_command: "npm install blitz"
  routing_model: "file_system_routing"
  deployment_targets: ["node", "vercel", "docker"]
  built_in_capabilities: ["authentication", "sessions", "data_queries_mutations", "routing", "ssr"]
---

# Blitz.js

## Overview
Blitz.js is a full-stack React framework built for database-backed applications. It layers authentication, sessions, a typed data layer for queries and mutations, and file routing conventions on React server rendering, so pages, APIs, and auth share one codebase.

## When to use
- Maintaining existing Blitz.js applications that depend on its auth and data-layer conventions.
- Database-backed React MVPs where bundled sessions and queries outweigh framework risk.

## When to avoid
- New full-stack React projects; Blitz.js is in maintenance mode and Next.js is actively developed.
- Applications needing React Server Components or current App Router patterns throughout.

## Installation and setup
```bash
npm install blitz
```

Follow the official documentation to scaffold or convert an application with Blitz's conventions.

## Configuration and usage
A Blitz page calls a typed query from the data layer:

```tsx
import { useQuery } from "@blitzjs/rpc";
import getTasks from "app/tasks/queries/getTasks";

export default function TasksPage() {
  const [tasks] = useQuery(getTasks, {});
  return <ul>{tasks.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
}
```

Queries and mutations run on the server and are imported by pages like client functions.

## Limitations and trade-offs
- Maintenance-mode status means slower fixes and fewer ecosystem updates for new projects.
- Blitz conventions differ from modern Next.js App Router and Server Components patterns.
- Migrating away requires replacing auth, RPC data layer, and routing conventions together.

## Security and trust
- Configure Blitz auth cookies, session storage, and CSRF protections exactly as documented.
- Authorise every query and mutation server-side; client-side hiding is not access control.
- Keep blitz and its Next.js dependencies patched; license claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Blitz majors track underlying framework changes; read upgrade guides before crossing majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Blitz.js is distributed under the MIT License in the blitz-js/blitz repository on GitHub. | https://github.com/blitz-js/blitz/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Blitz.js documentation describes full-stack React pages, routing, authentication, and the data layer. | https://blitzjs.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Blitz.js releases. The maintenance support horizon and migration path from Blitz.js were not pinned in this revision.
