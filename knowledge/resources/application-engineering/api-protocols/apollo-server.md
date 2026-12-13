---
schema_version: "2.0.0"
id: "tech:apollo-server"
record_revision: 1
kind: "library"
name: "Apollo Server"
aliases: ["Apollo Server 4/5", "@apollo/server"]
summary: "Production-ready GraphQL server for Node.js providing schema/resolver execution, the Apollo Sandbox explorer, and plugin hooks."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "typescript", "javascript", "graphql", "api-first", "nodejs"]
maintainer: {name: "Apollo GraphQL", type: "company", url: "https://www.apollographql.com"}
external_ids: {context7_id: "/apollographql/apollo-server", npm_package: "@apollo/server", purl: "pkg:npm/%40apollo/server", github_repo: "apollographql/apollo-server"}
links:
  official_site: "https://www.apollographql.com/docs/apollo-server"
  documentation: "https://www.apollographql.com/docs/apollo-server/getting-started"
  repository: "https://github.com/apollographql/apollo-server"
  changelog: "https://github.com/apollographql/apollo-server/releases"
  security_advisories: "https://github.com/apollographql/apollo-server/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source server library; Apollo offers separate commercial platform products."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Apollo Server major versions change standalone-server and integration APIs; check the package major in official docs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.0.0"
  tracked_majors: [{"major": "4", "status": "eol", "released_at": "2022-10-10"}, {"major": "6", "status": "current", "released_at": "2026-12-10"}]
fit:
  use_when:
    - {statement: "You are implementing a GraphQL API in Node.js/TypeScript and want a maintained server with resolvers, context, plugins, and an explorer.", evidence_ids: ["ev-002"]}
    - {statement: "You need to integrate Apollo Server with Express, Fastify, Next.js, or a standalone HTTP server.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your API is REST, RPC, or non-GraphQL and does not need a GraphQL execution layer.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Node.js/TypeScript and a language-native GraphQL server fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Apollo Server is batteries-included for Node GraphQL (cache-control plugins, usage reporting hooks), but Apollo-specific conventions add framework coupling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", conditions: "Apollo Server is consumed from TypeScript Node.js code with typed schema/resolver definitions.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "requires", conditions: "@apollo/server runs on Node.js (or Node-compatible runtimes) as an HTTP GraphQL server.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:body-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cors
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Limit query complexity/depth, authorize resolvers, and gate the Sandbox/introspection in production; patch @apollo/server promptly."
evidence:
  - id: "ev-001"
    claim: "Apollo Server is distributed under the MIT License in the apollographql/apollo-server repository."
    source_url: "https://github.com/apollographql/apollo-server"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Apollo Server getting-started documentation covers defining a schema, resolvers, and starting a standalone server."
    source_url: "https://www.apollographql.com/docs/apollo-server/getting-started"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "npm registry confirms @apollo/server latest stable version 6.0.0 (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/@apollo%2fserver
    source_tier: tier2_registry_advisory
    version_scope: "6.0.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Tracked majors (4, 6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://www.apollographql.com/docs/apollo-server/previous-versions
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:body-parser for tech:apollo-server: npm registry dependencies of @apollo/server@6.0.0: ^2.2.2 (source: https://registry.npmjs.org/%40apollo%2Fserver).'
    source_url: https://registry.npmjs.org/%40apollo%2Fserver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cors for tech:apollo-server: npm registry dependencies of @apollo/server@6.0.0: ^2.8.5 (source: https://registry.npmjs.org/%40apollo%2Fserver).'
    source_url: https://registry.npmjs.org/%40apollo%2Fserver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:lru-cache for tech:apollo-server: npm registry dependencies of @apollo/server@6.0.0: ^11.1.0 (source: https://registry.npmjs.org/%40apollo%2Fserver).'
    source_url: https://registry.npmjs.org/%40apollo%2Fserver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["Exact latest @apollo/server major/patch was not verified in this revision; check npm/releases for the current major."]
spec:
  package_ecosystem: "npm"
  package_name: "@apollo/server"
  install_command: "npm install @apollo/server graphql"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Node.js >= 18 (check current major requirements)"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# Apollo Server

## Overview
Apollo Server is Apollo GraphQL's Node.js/TypeScript GraphQL server. It executes queries and mutations against a schema and resolver map, supports context creation and plugins, and can run standalone or mounted into Express, Fastify, Next.js, and other HTTP frameworks.

## When to use
- Node.js GraphQL APIs with typed schemas/resolvers and the Apollo Sandbox explorer.
- Teams integrating GraphQL into an existing Node HTTP stack via middleware.

## When to avoid
- Non-GraphQL APIs or non-Node stacks.
- Public GraphQL endpoints without query-cost and authorization controls.

## Installation and setup
Install Apollo Server and the GraphQL runtime peer:

```bash
npm install @apollo/server graphql
```

## Configuration and usage
Start a standalone server with a tiny schema:

```typescript
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const typeDefs = `#graphql
  type Query { health: Health }
  type Health { ok: Boolean! }
`;
const resolvers = { Query: { health: () => ({ ok: true }) } };

const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, { listen: { port: 4000 } });
console.log(`ready at ${url}`);
```

## Limitations and trade-offs
- Resolver-level authorization and DataLoader batching remain application responsibilities.
- Standalone server is for development/simple deployments; production usually mounts into your HTTP framework.

## Security and trust
- Add depth/cost limiting, per-resolver authorization, and persisted queries for public traffic.
- Disable production introspection/Sandbox exposure where your threat model requires it.

## Version notes
- Apollo Server majors have changed the standalone entrypoint and integration packages; pin the major your docs target.
- Review `@apollo/server` release notes before upgrading across majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/apollographql/apollo-server | 2026-12-11 |
| `ev-002` | Apollo Server getting-started docs | https://www.apollographql.com/docs/apollo-server/getting-started | 2026-12-11 |

**Unknowns:** Exact latest @apollo/server major/patch was not verified in this revision; check npm/releases for the current major.
