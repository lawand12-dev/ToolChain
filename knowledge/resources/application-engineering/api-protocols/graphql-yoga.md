---
schema_version: "2.0.0"
id: "tech:graphql-yoga"
record_revision: 1
kind: "library"
name: "GraphQL Yoga"
aliases: ["GraphQL Yoga Server"]
summary: "Fully-featured GraphQL server built on GraphQL.js and WHATWG fetch APIs that runs across Node.js, Bun, Deno, and edge runtimes."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "typescript", "javascript", "graphql", "api-first", "serverless", "edge-compatible"]
maintainer: {name: "The Guild", type: "company", url: "https://www.the-guild.dev"}
external_ids: {npm_package: "graphql-yoga", purl: "pkg:npm/graphql-yoga", github_repo: "dotansimha/graphql-yoga"}
links: {official_site: "https://graphql-yoga.com", documentation: "https://www.the-guild.dev/graphql/yoga-server/docs", repository: "https://github.com/dotansimha/graphql-yoga", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "edge"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-11-14'
    - major: '1'
      status: eol
      released_at: '2018-01-05'
      snapshot_path: "knowledge/versions/tech-graphql-yoga/1.md"
      migration_url: "https://registry.npmjs.org/graphql-yoga"
    - major: '2'
      status: eol
      released_at: '2022-03-28'
      snapshot_path: "knowledge/versions/tech-graphql-yoga/2.md"
      migration_url: "https://registry.npmjs.org/graphql-yoga"
    - major: '3'
      status: eol
      released_at: '2022-11-15'
      snapshot_path: "knowledge/versions/tech-graphql-yoga/3.md"
      migration_url: "https://registry.npmjs.org/graphql-yoga"
    - major: '4'
      status: eol
      released_at: '2023-06-05'
      snapshot_path: "knowledge/versions/tech-graphql-yoga/4.md"
      migration_url: "https://registry.npmjs.org/graphql-yoga"
    - major: '5'
      status: unknown
      released_at: '2023-10-16'
    - major: '6'
      status: current
      released_at: '2026-10-22'
fit:
  use_when:
    - {statement: "You serve a GraphQL API and want a batteries-included server that runs on Node.js or edge runtimes.", evidence_ids: ["ev-002"]}
    - {statement: "You need subscriptions (SSE/WebSocket), file uploads, and a GraphiQL explorer out of the box.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You standardize on Apollo Server features/tooling already in your stack.", evidence_ids: ["ev-002"]}
    - {statement: "Your API is REST/gRPC rather than GraphQL.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Yoga bundles many production GraphQL features by default, at the cost of more server surface to configure/secure.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:graphql", relation: "works_with", status: "verified", conditions: "GraphQL Yoga serves GraphQL schemas defined by the GraphQL.js execution model.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:apollo-server", relation: "alternative_to", status: "conditional", conditions: "Apollo Server is the alternative batteries-included GraphQL server with its own plugin ecosystem.", evidence_ids: ["ev-002"]}
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Enable query depth/complexity limits, authorize resolvers, and gate the GraphQL explorer/introspection in production."
evidence:
  - {id: "ev-001", claim: "GraphQL Yoga is distributed under the MIT License in the dotansimha/graphql-yoga repository on GitHub.", source_url: "https://github.com/dotansimha/graphql-yoga/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GraphQL Yoga documentation (The Guild) covers creating schema/server, transports, and deployment runtimes.", source_url: "https://www.the-guild.dev/graphql/yoga-server/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms graphql-yoga latest stable version 6.2.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/graphql-yoga","source_tier":"tier2_registry_advisory","version_scope":"6.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:graphql-yoga: versions.tracked_majors (source: https://registry.npmjs.org/graphql-yoga).'
    source_url: https://registry.npmjs.org/graphql-yoga
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lru-cache for tech:graphql-yoga: npm registry dependencies of graphql-yoga@6.2.0: ^10.0.0 (source: https://registry.npmjs.org/graphql-yoga).'
    source_url: https://registry.npmjs.org/graphql-yoga
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:graphql-yoga: npm registry dependencies of graphql-yoga@6.2.0: ^2.8.1 (source: https://registry.npmjs.org/graphql-yoga).'
    source_url: https://registry.npmjs.org/graphql-yoga
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/graphql-yoga). npm time: major 0 last published 2018-01-05; major 2 first published 2021-11-18; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/graphql-yoga
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official GraphQL Yoga releases."
spec:
  package_ecosystem: "npm"
  package_name: "graphql-yoga"
  install_command: "npm install graphql-yoga graphql"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# GraphQL Yoga

## Overview
GraphQL Yoga is a fully-featured GraphQL server from The Guild, built on GraphQL.js and standard Fetch APIs. It runs across Node.js, Bun, Deno, and edge runtimes, and includes transports for queries/mutations/subscriptions plus a built-in explorer.

## When to use
- GraphQL APIs on Node.js or edge runtimes needing batteries included.
- Servers needing subscriptions, uploads, and plugins by default.

## When to avoid
- Apollo-standardized stacks.
- REST/gRPC APIs.

## Installation and setup
```bash
npm install graphql-yoga graphql
```

## Configuration and usage
A minimal Yoga server:

```typescript
import { createSchema, createYogaServer } from "graphql-yoga";

const schema = createSchema({
  typeDefs: `type Query { hello: String }`,
  resolvers: { Query: { hello: () => "Hello from GraphQL Yoga" } },
});

const server = createYogaServer({ schema });
server.listen(4000);
```

## Limitations and trade-offs
- Yoga bundles many production GraphQL features by default, at the cost of more server surface to configure/secure.
- Batteries-included surface must be deliberately configured for public APIs.
- Plugin/feature overlap with Apollo requires a choice per stack.

## Security and trust
- Enable query depth/complexity limits, authorize resolvers, and gate the GraphQL explorer/introspection in production.
- Set depth/complexity limits, per-field authorization, and disable explorer/introspection in production if exposed.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- GraphQL Yoga versions semantically; follow its migration notes between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | GraphQL Yoga is distributed under the MIT License in the dotansimha/graphql-yoga repository on GitHub. | https://github.com/dotansimha/graphql-yoga/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official GraphQL Yoga documentation (The Guild) covers creating schema/server, transports, and deployment runtimes. | https://www.the-guild.dev/graphql/yoga-server/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official GraphQL Yoga releases.
