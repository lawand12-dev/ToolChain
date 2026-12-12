---
schema_version: 2.0.0
id: tech:esbuild
record_revision: 2
kind: runtime_toolchain
name: esbuild
aliases:
  - ESBuild
summary: Go-based JavaScript and TypeScript bundler and minifier designed for millisecond cold builds, CLI/serverless bundling, and zero-config transpilation.
primary_category: foundations
subcategory: compilers-toolchains
tags:
  - open-source
  - compiler
  - bundler
  - typescript
  - javascript
  - go
  - cli-first
  - local-first
maintainer:
  name: Evan Wallace
  type: individual
  url: https://esbuild.github.io
external_ids:
  context7_id: /evanw/esbuild
  github_repo: evanw/esbuild
  npm_package: esbuild
  purl: pkg:npm/esbuild
links:
  official_site: https://esbuild.github.io
  documentation: https://esbuild.github.io/api/
  repository: https://github.com/evanw/esbuild
  changelog: https://github.com/evanw/esbuild/releases
  pricing: null
  security_advisories: https://github.com/evanw/esbuild/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source compiler and bundler.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - wasm
languages:
  - JavaScript
  - TypeScript
  - CSS
  - Go
software_status:
  state: active
  replaced_by: null
  note: Pre-1.0 semver series with stable production CLI and JS/Go APIs.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.28.2
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2017-11-26"}]
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2017-11-26"}]
fit:
  use_when:
    - statement: You need sub-second bundling for Node.js CLIs, MCP servers, serverless handlers, or npm library builds.
      evidence_ids:
        - ev-002
    - statement: You want a single static binary with both CLI flags and a concise JS/Go programmatic build API.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need full TypeScript type checking during compilation (esbuild strips types without running tsc).
      evidence_ids:
        - ev-002
    - statement: You need an opinionated frontend dev server with HMR, CSS asset graphs, and HTML entry orchestration (use Vite).
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Plugin ecosystem is intentionally minimal compared to Rollup or Vite; complex AST transforms are slower across the JS/Go bridge.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:vite
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Vite handles full frontend apps and HMR; esbuild excels at fast single-file server, CLI, and library bundles.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:typescript
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Pair esbuild transpilation with `tsc --noEmit` in CI for full type checking.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:nodejs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The esbuild JavaScript API runs inside Node.js build scripts.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 3.8
  permissions_required:
    - filesystem_read
    - filesystem_write
  trust_notes: Platform-specific native binaries install via optionalDependencies; keep lockfiles pinned in CI.
evidence:
  - id: ev-001
    claim: esbuild is MIT licensed with release v0.28.2 verified on GitHub and npm.
    source_url: https://github.com/evanw/esbuild/releases
    source_tier: tier1_official_primary
    version_scope: 0.28.2
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official API documentation details bundling, minification, Go/JS APIs, and type-stripping without type checking.
    source_url: https://esbuild.github.io/api/
    source_tier: tier1_official_primary
    version_scope: 0.28.x
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official site for esbuild describes the product, its features, and intended use.
    source_url: https://esbuild.github.io
    source_tier: tier1_official_primary
    version_scope: 0.28.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for esbuild contains source code, README, and project documentation.
    source_url: https://github.com/evanw/esbuild
    source_tier: tier1_official_primary
    version_scope: 0.28.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/esbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/esbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Long-term 1.0 stabilization timeline is not announced by the maintainer.
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
    - JSX
    - CSS
  install_methods:
    - npm install -D esbuild
  native_targets:
    - linux-x64
    - linux-arm64
    - darwin-arm64
    - win32-x64
    - wasm
---

# esbuild

## Overview
esbuild is an MIT-licensed JavaScript and TypeScript bundler, transpiler, and minifier written in Go. It parallelizes parsing, linking, and code generation across CPU cores to produce single-file CLI, server, and library bundles in milliseconds.

## When to use
- Bundling Node.js CLIs, serverless functions, and MCP servers into single-file CJS or ESM outputs.
- Transpiling and minifying TypeScript libraries when paired with `tsc --noEmit` for type verification.

## When to avoid
- Full browser applications needing HMR, SSR dev servers, and multi-asset HTML pipelines (use Vite).
- Workflows requiring decorator metadata emission or full semantic type checking inside the bundler itself.

## Installation and setup
```bash
npm install -D esbuild
```

## Configuration and usage
```bash
npx esbuild src/index.ts --bundle --platform=node --format=esm --target=node22 --minify --outfile=dist/index.mjs
```

## Limitations and trade-offs
- Strips TypeScript annotations without checking types; always run `tsc --noEmit` in CI.
- Code splitting in CommonJS format is unsupported; use `--format=esm` when chunking.

## Security and trust
- Executes locally as a native Go binary distributed via npm platform optionalDependencies.
- Review advisories at `https://github.com/evanw/esbuild/security/advisories`.

## Version notes
- `0.28.2` (verified 2026-12-01): active 0.x release stream with stable CLI flags and JS/Go APIs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `0.28.2` release | GitHub Releases | 2026-12-01 |
| `ev-002` | API, bundling, and TS type-stripping scope | Official esbuild docs | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Long-term 1.0 stabilization timeline is not announced by the maintainer.
