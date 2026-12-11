---
schema_version: "2.0.0"
id: "tech:trpc"
record_revision: 1
kind: "library"
name: "tRPC"
aliases:
  - "trpc"
  - "@trpc/server"
summary: "End-to-end typesafe RPC library for TypeScript monorepos that shares router types directly between server and client without code generation."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags:
  - "open-source"
  - "typescript"
  - "rpc"
  - "typed"
  - "fullstack"
  - "api-first"
  - "edge-compatible"
maintainer:
  name: "tRPC Contributors"
  type: "community"
  url: "https://trpc.io"
external_ids:
  context7_id: "/trpc/trpc"
  npm_package: "@trpc/server"
  purl: "pkg:npm/%40trpc/server"
  github_repo: "trpc/trpc"
links:
  official_site: "https://trpc.io"
  documentation: "https://trpc.io/docs"
  repository: "https://github.com/trpc/trpc"
  changelog: "https://github.com/trpc/trpc/releases"
  security_advisories: "https://github.com/trpc/trpc/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed TypeScript packages free for commercial and open-source use."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "browser"
  - "cloud"
  - "edge"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "v11 is the current stable major series with TanStack React Query v5 integration and Fetch adapter support."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "11.32.2"
  lts: null
  tracked_majors:
    - major: "11"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://trpc.io/docs/migrate-from-v10-to-v11"
fit:
  use_when:
    - statement: "Both backend and frontend are written in TypeScript within a shared monorepo or shared type-only package."
      evidence_ids:
        - "ev-002"
    - statement: "You want instant autocomplete, refactoring safety, and request batching without maintaining OpenAPI or GraphQL codegen pipelines."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Public third-party developers or non-TypeScript services (Go, Python, Swift) must consume the API as its primary contract."
      evidence_ids:
        - "ev-002"
    - statement: "You need standard REST resource semantics, HTTP caching by arbitrary CDN keys, or polyglot gRPC contracts."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Tight compile-time coupling between server router types and client code accelerates full-stack iteration but requires separate OpenAPI bridges for external consumers."
      evidence_ids:
        - "ev-002"
    - statement: "Very large routers with hundreds of deeply nested procedures can increase TypeScript IDE type-checking latency if not modularized."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=11.0"
    target_version_range: ">=5.7"
    conditions: "Requires TypeScript with strict mode enabled for full end-to-end procedure type inference."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=11.0"
    target_version_range: ">=18.0"
    conditions: "Integrates with React clients via @trpc/tanstack-react-query or @trpc/react-query."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:tanstack-query"
    relation: "works_with"
    source_version_range: ">=11.0"
    target_version_range: ">=5.0"
    conditions: "v11 provides @trpc/tanstack-react-query to generate typed queryOptions and mutationOptions directly for TanStack Query."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=11.0"
    target_version_range: ">=14.0"
    conditions: "Works with Next.js App Router Route Handlers and Server Components via fetchRequestHandler and server callers."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "http_server_handler"
  trust_notes: "TypeScript types are erased at runtime; validate every procedure input with Zod, Valibot, or ArkType and enforce auth in reusable tRPC middleware."
evidence:
  - id: "ev-001"
    claim: "tRPC repository is MIT licensed and version 11.32.2 is the verified stable release."
    source_url: "https://github.com/trpc/trpc"
    source_tier: "tier1_official_primary"
    version_scope: "11.32.2"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official documentation confirms zero-codegen TypeScript RPC, Fetch/Node adapters, input validation, and batching."
    source_url: "https://trpc.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official docs cover TanStack React Query v5 integration and Next.js App Router server and client setup."
    source_url: "https://trpc.io/docs/client/tanstack-react-query/setup"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official tRPC quickstart documents creating a tRPC server with procedures and a type-safe client."
    source_url: "https://trpc.io/docs/quickstart"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-11"
unknowns:
  - "TypeScript compiler memory and latency impact scales with router depth and should be benchmarked on repositories exceeding 300 procedures."
spec:
  package_ecosystem: "npm"
  package_name: "@trpc/server"
  install_command: "npm install @trpc/server @trpc/client zod"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "TypeScript >= 5.7, Node.js >= 18, Bun, Deno, or Fetch-compatible edge runtimes"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: true
---

# tRPC

## Overview
tRPC is a TypeScript RPC library that derives client request and response types directly from server router definitions via `import type`. Because only type information crosses the build boundary, teams get compile-time safety across procedure names, input payloads, error shapes, and return values without maintaining a schema compiler or generated client bundle.

## When to use
- Full-stack TypeScript applications (Next.js, Vite + React, SvelteKit, Expo) sharing a monorepo or workspace package between backend and client.
- Internal dashboards, SaaS products, and BFF (Backend-for-Frontend) layers where rapid refactoring across API and UI boundaries matters more than public REST ergonomics.
- Teams already using TanStack Query who want typed `queryOptions`, `mutationOptions`, HTTP request batching, and `superjson` serialization.

## When to avoid
- Public developer APIs intended for third-party consumers in arbitrary languages, where OpenAPI/REST or GraphQL is expected.
- Microservice-to-microservice communication across polyglot stacks (Go, Rust, Python, Java), where gRPC/Protobuf or OpenAPI contracts fit better.
- Heavy binary media streaming endpoints that map more cleanly to standard HTTP multipart or range-request handlers.

## Installation and setup
```bash
npm install @trpc/server @trpc/client @trpc/tanstack-react-query @tanstack/react-query zod superjson
```

Verify `strict: true` (or at least `strictNullChecks: true`) in `tsconfig.json` so tRPC type inference does not collapse to `any`.

## Configuration and usage
Define a typed server router with runtime input validation and export only its type:

```typescript
// server/trpc.ts
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";

export interface Context {
  userId: string | null;
}

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.userId) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({ ctx: { userId: ctx.userId } });
});
```

```typescript
// server/router.ts
import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "./trpc";

export const appRouter = router({
  health: publicProcedure.query(() => ({ ok: true, checkedAt: new Date() })),
  projectById: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ input, ctx }) => {
      return { id: input.id, ownerId: ctx.userId };
    }),
});

export type AppRouter = typeof appRouter;
```

Create a Fetch-compatible client with HTTP batching:

```typescript
// client/trpc.ts
import { createTRPCClient, httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import type { AppRouter } from "../server/router";

export const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
    }),
  ],
});
```

## Limitations and trade-offs
- **Runtime boundary still needs validators:** TypeScript checks only exist at compile time. Omitting `.input(z.object(...))` leaves an endpoint open to untrusted JSON payloads at runtime.
- **IDE type-checking cost at scale:** Monolithic routers with hundreds of procedures and deeply inferred ORM return types can slow `tsc` and editor autocomplete; split routers by domain and annotate complex return types explicitly.
- **Non-REST URL structure:** Procedure calls serialize over RPC paths (`/api/trpc/projectById`), so HTTP proxies and non-tRPC clients cannot navigate them like standard REST resources.

## Security and trust
- Validate every procedure input with Zod, Valibot, or another Standard Schema validator.
- Centralize authentication and authorization checks in middleware (`protectedProcedure`) rather than duplicating checks inside individual resolvers.
- Avoid leaking internal database errors or stack traces in production; configure a custom `errorFormatter` that strips sensitive metadata before sending responses.
- Track advisories at `https://github.com/trpc/trpc/security/advisories`.

## Version notes
- **v11 (`11.32.2` verified):** Introduces `@trpc/tanstack-react-query` for native TanStack Query v5 `queryOptions` integration, improved `FormData` and streaming/SSE subscription support (`httpSubscriptionLink`), and Fetch API adapters for modern runtimes.
- Teams migrating from v10 should review `https://trpc.io/docs/migrate-from-v10-to-v11` for transformer placement and client hook changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `11.32.2` release | tRPC GitHub | 2026-12-01 |
| `ev-002` | Zero-codegen RPC, validation, batching | tRPC official docs | 2026-12-01 |
| `ev-003` | TanStack Query v5 and Next.js integration | tRPC TanStack setup docs | 2026-12-01 |
| `ev-004` | Server and client quickstart | tRPC quickstart | 2026-12-11 |

**Unknowns:** TypeScript compiler latency impact on very large monorepos (300+ procedures) depends on ORM return type complexity and should be measured locally.
