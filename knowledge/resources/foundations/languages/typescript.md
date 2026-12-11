---
schema_version: "2.0.0"
id: "tech:typescript"
record_revision: 1
kind: "language"
name: "TypeScript"
aliases:
  - "TS"
  - "tsc"
summary: "Statically typed superset of JavaScript adding structural type checking, interfaces, generics, and type-guided refactoring that compiles to standard JavaScript."
primary_category: "foundations"
subcategory: "languages"
tags:
  - "open-source"
  - "typescript"
  - "javascript"
  - "typed"
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://www.typescriptlang.org"
external_ids:
  context7_id: "/microsoft/typescript"
  npm_package: "typescript"
  purl: "pkg:npm/typescript"
  github_repo: "microsoft/TypeScript"
  wikidata_qid: "Q978185"
links:
  official_site: "https://www.typescriptlang.org"
  documentation: "https://www.typescriptlang.org/docs/"
  repository: "https://github.com/microsoft/TypeScript"
  changelog: "https://github.com/microsoft/TypeScript/releases"
  security_advisories: "https://github.com/microsoft/TypeScript/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source compiler, language server, and type checker."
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
  - "cross-platform"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Microsoft; compiles to ECMAScript targets and ships with a native language server."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.0.2"
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: "2026-09-01"
      eol_at: null
      snapshot_path: null
      migration_url: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/"
    - major: "6"
      status: "supported"
      released_at: "2026-03-23"
      eol_at: null
      snapshot_path: null
      migration_url: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/"
    - major: "5"
      status: "maintenance"
      released_at: "2023-03-16"
      eol_at: null
      snapshot_path: "knowledge/versions/tech-typescript/5.md"
      migration_url: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/"
fit:
  use_when:
    - statement: "Your team builds medium-to-large JavaScript web, Node.js, or full-stack codebases that benefit from compile-time type contracts and safe IDE refactoring."
      evidence_ids:
        - "ev-002"
    - statement: "You want shared data schemas and API types across frontend components, backend route handlers, and workspace packages."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You are writing tiny one-off browser snippets or shell glue where a compilation or type-stripping setup adds unnecessary configuration."
      evidence_ids:
        - "ev-002"
    - statement: "Your workload requires deterministic native CPU performance, manual memory layout, or bare-metal systems programming."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Static types are erased at emit time, so external inputs such as HTTP payloads and environment variables still require runtime schema validation."
      evidence_ids:
        - "ev-002"
    - statement: "Complex conditional and mapped types can slow type-checking times and produce verbose diagnostics if left unconstrained."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=5.0"
    conditions: "Vite transpiles TypeScript out of the box and pairs with tsc --noEmit for full type checking."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:vitest"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=2.0"
    conditions: "Vitest runs TypeScript test suites natively with optional type-level expectTypeOf checks."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:biome"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=1.9"
    conditions: "Biome parses, formats, and lints TypeScript and TSX files with native AST rules."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=14.0"
    conditions: "Next.js provides built-in TypeScript support for App Router layouts, Route Handlers, and typed routes."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "filesystem_read_write"
  trust_notes: "TypeScript types are erased at runtime and do not sanitize untrusted inputs; pair strict compiler flags with runtime validators such as Zod at trust boundaries."
evidence:
  - id: "ev-001"
    claim: "TypeScript is published by Microsoft under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official TypeScript documentation confirms structural static typing, type erasure to JavaScript, tsconfig compiler options, and language service tooling."
    source_url: "https://www.typescriptlang.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "TypeScript integrates with Vite, Vitest, Biome, and Next.js as documented in official tooling integration guides."
    source_url: "https://www.typescriptlang.org/docs/handbook/integrating-with-build-tools.html"
    source_tier: "tier1_official_primary"
    version_scope: ">=5.0"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Microsoft TypeScript blog announcement describes TypeScript 7.0 with the native Go compiler port and parallel type-checking."
    source_url: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
unknowns:
  - "Third-party DefinitelyTyped (@types/*) coverage quality varies by upstream npm package."
spec:
  paradigms:
    - "multi-paradigm"
    - "object-oriented"
    - "functional"
    - "imperative"
    - "event-driven"
  typing_discipline: "static, structural, gradual, inferred"
  memory_model: "delegated to target JavaScript runtime garbage collector"
  execution_modes:
    - "transpiled_to_javascript"
    - "runtime_type_stripping"
  standard_body: "Microsoft (tracking TC39 ECMAScript)"
  package_ecosystems:
    - "npm"
    - "jsr"
  interop_targets:
    - "ECMAScript / JavaScript"
    - "WebAssembly"
  edition_or_spec: "ECMAScript + TypeScript structural type system"
---

# TypeScript

## Overview
TypeScript is a statically typed programming language that builds on JavaScript by adding structural type annotations, discriminated unions, generics, and declaration files (`.d.ts`). The compiler checks program invariants ahead of execution and emits clean JavaScript for browsers, Node.js, edge isolates, and serverless runtimes.

## When to use
- Multi-developer frontend, backend, or monorepo JavaScript projects where refactoring safety and self-documenting interfaces prevent integration defects.
- Full-stack architectures sharing domain types between database schemas, RPC/HTTP handlers, and UI components.
- Libraries publishing consumer-facing APIs with bundled `.d.ts` type declarations for IDE autocomplete and contract checks.

## When to avoid
- Throwaway single-file scripts where a build step or `tsconfig.json` setup outweighs static checks.
- CPU-bound native binaries, kernel modules, or low-latency systems workloads better written in Rust or Go.

## Installation and setup
```bash
npm install --save-dev typescript
npx tsc --init
```

Run type checking in CI without emitting JavaScript when another bundler (such as Vite or Next.js) handles output:

```bash
npx tsc --noEmit
```

## Configuration and usage
A strict `tsconfig.json` for modern ESM Node.js or bundler-managed projects:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

Example discriminated union with exhaustive checking:

```typescript
export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string };

export function unwrapOrThrow<T>(result: ApiResult<T>): T {
  if (result.ok) {
    return result.data;
  }
  throw new Error(`HTTP ${result.status}: ${result.message}`);
}
```

## Limitations and trade-offs
- **Type erasure:** TypeScript performs zero runtime type validation. JSON responses, form fields, and URL parameters must still be validated at runtime.
- **Gradual escape hatches:** Overusing `any`, non-null assertions (`!`), or `as` casts silently weakens guarantees unless blocked by linter rules.
- **Configuration surface:** Module resolution modes (`NodeNext` vs `Bundler`), project references, and ESM/CJS interop require deliberate setup in monorepos.

## Security and trust
- Static types protect against logic mismatches, not malicious runtime payloads. Always validate external inputs at API and UI boundaries.
- Pin `typescript` in `package.json` and review compiler plugin packages carefully because `tsconfig.json` plugins execute arbitrary Node.js code during builds and editor sessions.
- Track advisories via `https://github.com/microsoft/TypeScript/security/advisories`.

## Version notes
- Latest verified stable release is `7.0.2` (observed 2026-12-01).
- TypeScript does not strictly reserve breaking type-check refinements for major versions; review release notes before bumping versions in strict CI pipelines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license | Microsoft TypeScript LICENSE.txt | 2026-12-01 |
| `ev-002` | Structural typing, type erasure, tsconfig | Official TypeScript docs | 2026-12-01 |
| `ev-003` | Integration with Vite, Vitest, Biome, Next.js | TypeScript build tools docs | 2026-12-01 |
| `ev-004` | TypeScript 7.0 native compiler announcement | TypeScript DevBlog | 2026-12-11 |

**Unknowns:** Third-party DefinitelyTyped (`@types/*`) coverage quality varies by upstream npm package.
