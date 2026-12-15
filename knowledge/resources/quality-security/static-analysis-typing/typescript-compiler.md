---
schema_version: "2.0.0"
id: "tech:typescript-compiler"
record_revision: 3
kind: "developer_tool"
name: "TypeScript Compiler (tsc)"
aliases: ["typescript-compiler-cli"]
summary: "tsc is the TypeScript compiler CLI that type-checks projects against tsconfig.json, emits JavaScript/declarations, and runs --noEmit type gates and project-reference builds in CI."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "typescript", "javascript", "typed", "compiler", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://www.typescriptlang.org"
external_ids:
  npm_package: "typescript"
links:
  official_site: "https://www.typescriptlang.org"
  documentation: "https://www.typescriptlang.org/docs/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source compiler shipped in the typescript npm package (repository is catalogued under tech:typescript)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with the typescript package; repository record lives at tech:typescript to keep one canonical repo entry. tsc --noEmit is the standard CI type gate when a bundler emits JS."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.0.2"
  lts: null
  tracked_majors: [{"major": "7", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A TypeScript project needs authoritative type checking, declaration emit, or project-reference builds via tsconfig.json in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Transpile-only pipelines where Vite/esbuild strip types faster and a separate tsc --noEmit gate is still required for safety."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Reference semantics for the language with full check/emit modes, balanced against slower full-program checks on very large codebases."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "tsc is the compiler/CLI shipped with the TypeScript language package."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:biome"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair tsc --noEmit type checking with Biome lint/format in the same CI gate."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:eslint"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ESLint with type-aware rules complements tsc type checking in the same lint and CI gate."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "workspace_write"]
  trust_notes: "tsc executes locally and may run compiler plugins/workspace scripts via build tooling; pin the typescript version and treat plugins as code."
evidence:
  - id: "ev-001"
    claim: "TypeScript (including the tsc compiler) is published by Microsoft under the Apache-2.0 license."
    source_url: "https://www.typescriptlang.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official TypeScript documentation describes the tsc CLI, tsconfig compiler options, --noEmit checking, declaration emit, and project references."
    source_url: "https://www.typescriptlang.org/docs/handbook/compiler-configuration.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official microsoft/TypeScript release v7.0.2 confirms TypeScript 7.0.2, the recorded latest stable version."
    source_url: "https://github.com/microsoft/TypeScript/releases/tag/v7.0.2"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.2"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable TypeScript version was not pinned here (see tech:typescript); pin the typescript package version per project."
  - "Native-port (tsgo/7.x) CLI flags versus classic tsc may differ; verify flags for the pinned major."
spec:
  interface: "cli"
  install_methods: ["npm"]
  primary_workflows: ["type_checking", "compilation", "ci_type_gate", "declaration_emit"]
  config_files: ["tsconfig.json", "tsconfig.base.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# TypeScript Compiler (tsc)

## Overview
`tsc` is the command-line compiler shipped in the `typescript` npm package. Driven by `tsconfig.json`, it type-checks a program, emits JavaScript and optionally `.d.ts` declarations, supports incremental/project-reference builds, and runs check-only via `--noEmit` — the mode most bundler-based projects use as their CI type gate while Vite/Next/esbuild handle transpilation.

## When to use
- CI `tsc --noEmit` gates for TypeScript apps/libraries, including monorepo project references.
- Library builds that must emit declarations and honour strict compiler options.

## When to avoid
- Hot-reload dev loops where transpile-only bundlers are faster (keep tsc as the CI gate, not the dev server).
- Runtime input validation; static types erase at emit and validate nothing at runtime.

## Installation and setup
Install the pinned `typescript` package and initialise config:

```bash
npm install --save-dev typescript
npx tsc --init
npx tsc --noEmit
```

## Configuration and usage
A strict check-only `tsconfig.json` for bundler-managed projects:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noEmit": true,
    "skipLibCheck": false,
    "types": []
  },
  "include": ["src", "tests"]
}
```

Libraries add `"declaration": true` and emit instead of `noEmit`; monorepos use `references` with `tsc -b` for incremental builds.

## Limitations and trade-offs
- Full-program checking is slower than transpile-only tools; scope `include` deliberately and cache incremental state in CI.
- `skipLibCheck`, wide `any` leakage, and relaxed `strict` flags silently weaken the gate if misused.

## Security and trust
- tsc runs locally; compiler plugins and pre/post build scripts execute Node code, so pin versions and review them.
- Types do not sanitise runtime input; pair strict flags with runtime validators at trust boundaries.

## Version notes
- TypeScript minors can tighten checks under the same major; treat bumps as gate changes and fix new errors deliberately.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TypeScript (including the tsc compiler) is published by Microsoft under the Apache-2.0 license. | https://www.typescriptlang.org/docs/ | 2026-12-11 |
| `ev-002` | Official TypeScript documentation describes the tsc CLI, tsconfig compiler options, --noEmit checking, declaration emit, and project references. | https://www.typescriptlang.org/docs/handbook/compiler-configuration.html | 2026-12-11 |

**Unknowns:** Exact latest stable TypeScript version was not pinned here (see tech:typescript); pin the typescript package version per project. Native-port (tsgo/7.x) CLI flags versus classic tsc may differ; verify flags for the pinned major.
