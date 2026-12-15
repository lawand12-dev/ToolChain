---
schema_version: "2.0.0"
id: "tech:graphql"
record_revision: 2
kind: "engineering_resource"
name: "GraphQL"
aliases: ["GraphQL specification"]
summary: "Open query language and runtime specification letting clients request precisely the data shapes they need from a strongly typed API schema."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-standard", "graphql", "api-first", "typed"]
maintainer: {name: "GraphQL Foundation", type: "foundation", url: "https://graphql.org/foundation/"}
external_ids: {github_repo: "graphql/graphql-spec"}
links:
  official_site: "https://graphql.org"
  documentation: "https://spec.graphql.org/"
  repository: "https://github.com/graphql/graphql-spec"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Published open specification; implementations are typically free and open source."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["browser", "cloud", "cross-platform", "edge"]
languages: ["GraphQL SDL"]
software_status:
  state: "active"
  note: "GraphQL is maintained as an open specification by the GraphQL community/Foundation."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You expose an API consumed by multiple clients with different data needs and want one strongly typed schema with client-selected fields.", evidence_ids: ["ev-002"]}
    - {statement: "You need introspection-driven tooling, typed code generation, and a federation or gateway layer across services.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need simple resource-oriented CRUD with HTTP semantics, caching, and CDN behavior that REST provides directly.", evidence_ids: ["ev-002"]}
    - {statement: "Your traffic pattern is high-throughput binary streaming where HTTP/2 or gRPC framing fits better than text queries.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "GraphQL matches client data needs precisely, but query complexity, authorization per field, and caching must be engineered explicitly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "alternative_to", conditions: "GraphQL is a client query language over a schema; gRPC is a binary RPC framework over Protobuf.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:trpc", relation: "alternative_to", conditions: "GraphQL is language-agnostic and schema-first; tRPC shares TypeScript types inside one codebase.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postman", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Postman can send GraphQL queries to an endpoint implemented from the GraphQL specification.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Enforce depth/complexity limits, per-field authorization, and persisted queries for public APIs; introspection policy is a deployment decision."
evidence:
  - id: "ev-001"
    claim: "The GraphQL specification repository (graphql/graphql-spec) is the public source for the GraphQL language and execution specification."
    source_url: "https://github.com/graphql/graphql-spec"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The GraphQL specification at spec.graphql.org defines the schema definition language, type system, query execution, and introspection."
    source_url: "https://spec.graphql.org/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official graphql/graphql-spec LICENSE.md lists the specification source code under the MIT License."
    source_url: "https://raw.githubusercontent.com/graphql/graphql-spec/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact latest stable version was not verified in this revision; check official releases.", "Exact ratified GraphQL specification edition was not verified in this revision; check spec.graphql.org for the current edition."]
spec:
  resource_subtype: "open_standard"
  format: "Language specification (SDL, type system, and execution semantics)"
  intended_audience: "API designers and GraphQL server/client implementers"
  standard_body: "GraphQL Foundation / GraphQL community"
---

# GraphQL

## Overview
GraphQL is an open query language and execution runtime defined by a public specification. Clients send queries naming exactly the fields they need, servers resolve them against a strongly typed schema, and introspection lets tools discover the schema at runtime.

## When to use
- Multi-client APIs (web, mobile, partners) with varied data requirements over one schema.
- GraphQL federation/gateway architectures and typed client code generation.

## When to avoid
- Simple CRUD APIs where REST resource semantics and HTTP caching are sufficient.
- Public endpoints you cannot protect with query cost limits and field-level authorization.

## Installation and setup
GraphQL is a specification, not an installable package. Adopt it through a server implementation (for example Apollo Server) and a client library for your language:

```graphql
type Query { health: Health }
type Health { ok: Boolean! }
```

## Configuration and usage
A minimal schema definition in GraphQL SDL:

```graphql
type Query {
  health: Health
}

type Health {
  ok: Boolean!
}
```

## Limitations and trade-offs
- Naive resolvers cause N+1 queries; batch with DataLoader-style patterns.
- HTTP caching is not built in — response-cache design and persisted queries are required at scale.

## Security and trust
- Set query depth/complexity limits, authorize every field/resolver, and disable or gate introspection in production if appropriate.
- Validate variables server-side; never pass untrusted arguments directly into queries or ORM calls.

## Version notes
- The GraphQL spec evolves by RFC; pin client/server libraries to the spec edition they implement.
- Federation and client versions move independently of the core specification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GraphQL specification repository | https://github.com/graphql/graphql-spec | 2026-12-11 |
| `ev-002` | GraphQL specification (spec.graphql.org) | https://spec.graphql.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable version was not verified in this revision; check official releases. Exact ratified GraphQL specification edition was not verified in this revision; check spec.graphql.org for the current edition.
