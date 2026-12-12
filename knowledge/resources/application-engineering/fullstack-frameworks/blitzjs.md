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
  tracked_majors: []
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
