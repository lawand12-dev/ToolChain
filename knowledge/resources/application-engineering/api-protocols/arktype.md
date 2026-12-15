---
schema_version: "2.0.0"
id: "tech:arktype"
record_revision: 2
kind: "library"
name: "ArkType"
aliases: ["arktype"]
summary: "TypeScript schema validator that parses runtime data with concise type-scope syntax and narrows TypeScript types by construction."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "typescript", "javascript", "typed"]
maintainer: {name: "ArkType contributors", type: "community", url: "https://arktype.io"}
external_ids: {npm_package: "arktype", purl: "pkg:npm/arktype", github_repo: "arktypeio/arktype"}
links: {official_site: "https://arktype.io", documentation: "https://arktype.io/docs/intro", repository: "https://github.com/arktypeio/arktype", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows", "edge"]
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
  latest_stable: "3.0.6"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-12-02"}]
fit:
  use_when:
    - {statement: "You validate untrusted data in TypeScript and want runtime schemas that narrow static types via type() scopes.", evidence_ids: ["ev-002"]}
    - {statement: "You need concise compositional schemas (string syntax, morphisms, aliases) beyond object-shape validators.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is not TypeScript/JavaScript (use a language-native validator such as Pydantic in Python).", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers fluent builder APIs (Zod-style) over ArkType's type-string syntax.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ArkType's scope/string syntax is exceptionally concise and fast, but its mental model differs from Zod's chained builders and needs team alignment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "ArkType schemas are TypeScript types constructed at runtime and narrowed statically.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zod", relation: "alternative_to", status: "conditional", conditions: "Zod uses chained schema builders; ArkType uses composable type strings/scopes with built-in narrowing.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:hapi", relation: "works_with", status: "conditional", conditions: "ArkType schemas can back validation layers in TypeScript APIs, including route/query/body contracts.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "ArkType validates at runtime; parse at every trust boundary and reject on failure rather than trusting narrowed types blindly."
evidence:
  - {id: "ev-001", claim: "ArkType is distributed under the MIT License in the arktypeio/arktype repository on GitHub.", source_url: "https://github.com/arktypeio/arktype/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official ArkType documentation introduces type(), scopes, runtime parsing, and TypeScript type inference for ArkType schemas.", source_url: "https://arktype.io/docs/intro", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official arktypeio/arktype release arktype@3.0.6 confirms ArkType version 3.0.6.", source_url: "https://github.com/arktypeio/arktype/releases/tag/arktype@3.0.6", source_tier: "tier1_official_primary", version_scope: "3.0.6", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official arktypeio/arktype releases page lists versioned releases with publication dates, supporting the tracked-major release dates (3.x).", source_url: "https://github.com/arktypeio/arktype/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official ArkType releases."
  - "Interop details with specific frameworks (Hono/Fastify/tRPC) were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "arktype"
  install_command: "npm install arktype"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# ArkType

## Overview
ArkType is a TypeScript schema validator described by its authors as TypeScript's smallest, fastest validator. Schemas are built with type() and scopes using concise string syntax for primitives, objects, unions, and morphisms, then parse runtime data while narrowing TypeScript types.

## When to use
- TypeScript API/env validation where schema-as-type narrowing is the main prize.
- Codebases that prefer composing types from strings/scopes over builder chains.

## When to avoid
- Non-TypeScript stacks, or teams standardised on Zod builders without migration gains.
- Database-level constraints, which belong in SQL/ORM checks regardless of validator.

## Installation and setup
Install ArkType from npm:
```bash
npm install arktype
```

## Configuration and usage
Define a schema, parse untrusted input, and use the narrowed type:
```typescript
import { type } from "arktype";

const User = type({
  name: "string",
  "age?": "number",
  role: "'admin' | 'member'",
});

const user = User({ name: "Ada", role: "admin" });
if (user instanceof type.errors) {
  throw new Error(user.summary);
}
const role: "admin" | "member" = user.role;
```

## Limitations and trade-offs
- Type-string syntax is concise but a new mental model for builder-API teams.
- Runtime validation still costs per-parse CPU; compile schemas once at module scope.
- Validator choice is ecosystem-wide: mixing Zod and ArkType styles adds cognitive load.

## Security and trust
- ArkType validates at runtime; parse at every trust boundary and reject on failure rather than trusting narrowed types blindly.
- Parse at HTTP, env, webhook, and LLM-output boundaries and branch on errors explicitly.
- License claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- ArkType versions semantically on the 2.x line; pin a minor and review scope-API changes before majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | ArkType is distributed under the MIT License in the arktypeio/arktype repository on GitHub. | https://github.com/arktypeio/arktype/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official ArkType documentation introduces type(), scopes, runtime parsing, and TypeScript type inference for ArkType schemas. | https://arktype.io/docs/intro | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official ArkType releases. Interop details with specific frameworks (Hono/Fastify/tRPC) were not pinned in this revision.
