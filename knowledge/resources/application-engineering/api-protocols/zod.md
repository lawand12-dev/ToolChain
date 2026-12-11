---
schema_version: "2.0.0"
id: "tech:zod"
record_revision: 1
kind: "library"
name: "Zod"
aliases:
  - "zod"
summary: "TypeScript-first schema declaration and validation library deriving static types from runtime schemas, now on the v4 line."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags:
  - "open-source"
  - "typescript"
  - "typed"
  - "javascript"
maintainer:
  name: "Colin McDonnell (ZodOpenSource)"
  type: "community"
  url: "https://github.com/colinhacks/zod"
external_ids:
  github_repo: "colinhacks/zod"
  npm_package: "zod"
  purl: "pkg:npm/zod"
  context7_id: "/colinhacks/zod"
links:
  official_site: "https://zod.dev"
  documentation: "https://zod.dev/v4"
  repository: "https://github.com/colinhacks/zod"
  changelog: "https://github.com/colinhacks/zod/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed npm library with no runtime dependencies; free for commercial use."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "browser"
  - "linux"
  - "macos"
  - "windows"
  - "edge"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "v4 is the current major line (tree-shakeable zod/mini submodule); pin exact 4.x versions in lockfiles."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.6.7"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://zod.dev"
fit:
  use_when:
    - statement: "You validate API inputs, env vars, or LLM outputs at runtime and want the static type inferred from one schema."
      evidence_ids:
        - "ev-002"
    - statement: "You need framework-agnostic parsing shared by Hono routes, tRPC procedures, and AI SDK structured outputs."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your stack is Python (use Pydantic) or you need database-level constraints (use SQL/ORM checks)."
      evidence_ids:
        - "ev-002"
    - statement: "You already standardised on ArkType or Valibot across the codebase and see no migration gain."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "v4 moved many string checks to top-level helpers (z.email(), z.uuid()); plan a mechanical migration from v3."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=5.5"
    conditions: "Bundled types infer static TS types from schemas via z.infer."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:hono"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "Hono validators commonly parse requests with Zod schemas (e.g. @hono/zod-validator)."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:vercel-ai-sdk"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "AI SDK structured outputs accept Zod schemas as the output schema definition."
    status: "verified"
    evidence_ids:
      - "ev-004"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate all untrusted boundaries with parse() (throws) or safeParse; never infer trust from TypeScript types alone."
evidence:
  - id: "ev-001"
    claim: "npm registry lists zod latest 4.6.7 under the MIT license."
    source_url: "https://www.npmjs.com/package/zod"
    source_tier: "tier1_official_primary"
    version_scope: "4.6.7"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Zod site documents schema declaration, parsing, error handling, and type inference for v4."
    source_url: "https://zod.dev"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "GitHub repository colinhacks/zod is the official Zod source with v4 release line."
    source_url: "https://github.com/colinhacks/zod"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page lists the 4.x release train culminating in the current 4.6.x line."
    source_url: "https://github.com/colinhacks/zod/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.6.7"
    observed_at: "2026-12-11"
unknowns:
  - "v3-to-v4 breaking renames (string checks to top-level helpers) need codemod review in large codebases."
spec:
  package_ecosystem: "npm"
  package_name: "zod"
  install_command: "npm install zod@4.6.7"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "Modern browsers and Node; TypeScript >=5.5 recommended for bundled v4 types"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: true
---

# Zod

## Overview
Zod is the dominant TypeScript-first schema library: declare a schema once (objects, primitives, unions, transforms), parse untrusted input at runtime, and infer the static TypeScript type with `z.infer`. The v4 line adds top-level string-format helpers (`z.email()`, `z.uuid()`), faster parsing, and a tree-shakeable `zod/mini` submodule, with zero runtime dependencies.

## When to use
- API boundary validation for Hono/Fastify/tRPC routes and environment-variable loading.
- Structured LLM outputs where the same Zod schema drives validation and the TS type.

## When to avoid
- Python services (Pydantic is the equivalent there) or database-enforced constraints.
- Codebases already standardised on another validator without a migration reason.

## Installation and setup
```bash
npm install zod@4.6.7
```

## Configuration and usage
```typescript
import { z } from "zod";

const User = z.object({
  id: z.uuid(),
  name: z.string().min(1),
  email: z.email(),
  role: z.enum(["admin", "member"]),
});

const user = User.parse({
  id: "8f6c2f3e-3d4a-4b5c-9a1b-2c3d4e5f6a7b",
  name: "Ada",
  email: "ada@example.com",
  role: "member",
});
type UserType = z.infer<typeof User>;
```

For untrusted input prefer `safeParse` and branch on `result.success`.

## Limitations and trade-offs
- v4 renames (`z.string().email()` to `z.email()`) break v3 code mechanically.
- Runtime parsing costs per-request CPU; keep schemas compiled once at module scope.
- Zod validates shape, not authorization; pair with auth checks.

## Security and trust
- Parse at every trust boundary (HTTP bodies, env, webhooks, LLM output) and reject on failure.
- Avoid `.passthrough()`-style leniency on security-sensitive payloads; default strips unknown keys.

## Version notes
- `4.6.7` is the latest verified stable release (verified 2026-12-11 via npm registry).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm latest 4.6.7, MIT | npm registry | 2026-12-11 |
| `ev-002` | Schema parsing and inference docs | zod.dev | 2026-12-11 |
| `ev-003` | Official source repository | GitHub colinhacks/zod | 2026-12-11 |
| `ev-004` | 4.x release train | GitHub releases | 2026-12-11 |

**Unknowns:** v3-to-v4 breaking renames (string checks to top-level helpers) need codemod review in large codebases.
