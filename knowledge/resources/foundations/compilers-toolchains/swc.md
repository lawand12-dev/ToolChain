---
schema_version: "2.0.0"
id: "tech:swc"
record_revision: 3
kind: "runtime_toolchain"
name: "SWC"
aliases: ["swc", "@swc/core"]
summary: "SWC is a Rust-based superfast JavaScript/TypeScript compiler and transpiler platform used for transpilation, minification, and bundling-adjacent transforms."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "rust", "javascript", "typescript", "compiler", "bundler"]
maintainer:
  name: "SWC Project"
  type: "community"
  url: "https://swc.rs"
external_ids:
  github_repo: "swc-project/swc"
  purl: "pkg:npm/%40swc/core"
  npm_package: "@swc/core"
  crates_crate: "swc"
  context7_id: "/swc-project/swc"
links:
  official_site: "https://swc.rs"
  documentation: "https://swc.rs/docs/installation"
  repository: "https://github.com/swc-project/swc"
  changelog: "https://github.com/swc-project/swc/releases"
  security_advisories: "https://github.com/swc-project/swc/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source compiler platform; no vendor fees for self-hosted use."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with very frequent patch releases; v1.16.30 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.16.30"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need fast JavaScript/TypeScript transpilation or minification inside a bundler, test runner, or custom build pipeline."
      evidence_ids: ["ev-002"]
    - statement: "You embed a Rust compiler core (via @swc/core or Rust crates) and need a performant, hackable transpilation platform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a full application bundler with plugin ecosystems and dev-server features, which Vite/esbuild-style tools provide directly."
      evidence_ids: ["ev-002"]
    - statement: "Your pipeline requires the widest legacy Babel plugin ecosystem and exact Babel transform semantics."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rust-native parsing/printing is extremely fast, at the cost of a still-evolving plugin API compared with mature Babel/esbuild ecosystems."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:esbuild"
    relation: "alternative_to"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Both provide fast JS/TS transpilation and minification; esbuild is a bundler-first Go tool, SWC is a Rust compiler platform embedded in other tools."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=5.0"
    conditions: "SWC strips TypeScript types and transpiles TS/TSX/JSX without type checking; pair it with tsc for type diagnostics."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "SWC is a Rust-based compiler platform for JavaScript and TypeScript transpilation and minification."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 6.9
  permissions_required: ["workspace_read_write", "native_binary_execution"]
  trust_notes: "SWC ships native binaries via npm (@swc/core platform packages); pin exact versions and audit postinstall native code like any build-time dependency."
evidence:
  - id: "ev-001"
    claim: "SWC v1.16.30 is published by the SWC Project on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/swc-project/swc/releases/tag/v1.16.30"
    source_tier: "tier1_official_primary"
    version_scope: "1.16.30"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official SWC site describes SWC as a Rust-based platform for the web used for transpilation and minification of JavaScript and TypeScript."
    source_url: "https://swc.rs/docs/installation"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official swc-project/swc LICENSE file states the Apache-2.0 license terms for the SWC source code."
    source_url: "https://github.com/swc-project/swc/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact @swc/core npm version-to-GitHub-tag correspondence per release should be confirmed in the npm registry when pinning; this record pins the GitHub v1.16.30 release."
spec:
  role: "compiler"
  target_languages:
    - "JavaScript"
    - "TypeScript"
    - "JSX"
    - "TSX"
  install_methods:
    - "npm install -D @swc/core@1.16.30"
    - "cargo crates (swc_core)"
    - "swc CLI binary"
  lockfile_formats: []
  supported_specs:
    - "ECMAScript modules"
    - "TypeScript type stripping"
    - ".swcrc configuration"
  native_targets:
    - "linux-x64"
    - "linux-arm64"
    - "darwin-arm64"
    - "win32-x64"
---

# SWC

## Overview
SWC is an Apache-2.0, Rust-based compiler platform for JavaScript and TypeScript. It parses, transforms, and prints JS/TS/JSX at native speed and powers transpilation inside bundlers, frameworks, and test runners. SWC strips TypeScript types without performing type checking, so it complements rather than replaces `tsc` for diagnostics.

## When to use
- Build pipelines needing very fast transpilation/minification, especially when embedded via `@swc/core` or Rust crates.
- Framework/tool authors building custom transforms on a hackable Rust compiler core.

## When to avoid
- Projects needing a complete bundler/dev-server; use Vite, esbuild, or Rollup and let them invoke SWC where appropriate.
- Pipelines locked to Babel-specific plugins with no SWC equivalents.

## Installation and setup
```bash
npm install -D @swc/core@1.16.30
```

Install the matching `@swc/cli` companion package for the SWC release you pin; the CLI is versioned separately from the core release train, so pin both in your lockfile.

## Configuration and usage
Configure transforms in `.swcrc`:

```json
{
  "$schema": "https://json.schemastore.org/swcrc",
  "jsc": {
    "parser": {
      "syntax": "typescript",
      "tsx": true,
      "decorators": true
    },
    "transform": {
      "react": { "runtime": "automatic" }
    },
    "target": "es2022"
  },
  "module": {
    "type": "es6"
  }
}
```

Transpile with `npx swc src --out-dir dist`.

## Limitations and trade-offs
- SWC does not type-check; broken types pass transpilation silently unless `tsc --noEmit` runs in CI.
- Plugin ecosystem is smaller and less stable than Babel's; some legacy transforms have no drop-in SWC equivalent.
- Extremely frequent patch releases require deliberate pinning and periodic, tested upgrades.

## Security and trust
- `@swc/core` installs platform-native binaries; treat SWC upgrades like any build supply-chain change: pin versions, review release notes, and prefer lockfile integrity checks.
- Only run SWC transforms/plugins from trusted sources, since transforms execute arbitrary code at build time.

## Version notes
- `v1.16.30` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-05).
- Release tags use a `v` prefix (`v1.16.30`); the npm package is `@swc/core`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.16.30` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | Rust-based JS/TS transpilation platform | swc.rs/docs | 2026-12-11 |

**Unknowns:** Confirm the exact `@swc/core` npm version mapped to GitHub tag `v1.16.30` in the registry at pin time.
