---
schema_version: 2.0.0
id: tech:webpack
record_revision: 1
kind: runtime_toolchain
name: webpack
aliases:
- webpack-bundle
summary: Static module bundler for JavaScript applications that composes entry graphs through loaders and plugins into optimized output bundles.
primary_category: foundations
subcategory: build-systems
tags:
- open-source
- bundler
- javascript
- cli-first
maintainer:
  name: webpack Contributors
  type: community
  url: https://webpack.js.org
external_ids:
  github_repo: webpack/webpack
  npm_package: webpack
  purl: pkg:npm/webpack@5.113.0
links:
  official_site: https://webpack.js.org
  documentation: https://webpack.js.org/guides/getting-started/
  repository: https://github.com/webpack/webpack
  changelog: https://github.com/webpack/webpack/releases
  security_advisories: https://github.com/webpack/webpack/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source bundler.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- browser
languages:
- JavaScript
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: v5.113.0 verified on GitHub (webpack/webpack) on 2026-12-11 under MIT.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 5.113.0
  lts: null
  tracked_majors:
  - major: '5'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You maintain an existing webpack application whose loader/plugin configuration encodes real requirements (legacy CSS, workers, federation) that faster bundlers cannot yet express.
    evidence_ids:
    - ev-002
  - statement: You need mature code-splitting, Module Federation, or long-tail browser targets with a huge plugin ecosystem.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You are starting a Vite/React/Vue app where native ESM dev servers make webpack's cold builds feel slow for no benefit.
    evidence_ids:
    - ev-002
  - statement: You are bundling a pure ESM library and Rollup/esbuild's simpler output/tree-shaking model fits better.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Unmatched configurability and ecosystem for complex applications, at the cost of slower cold builds and config complexity compared with Vite/esbuild-native toolchains.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:vite
  relation: alternative_to
  source_version_range: '>=5.0'
  target_version_range: null
  conditions: Vite uses native ESM + esbuild in development for faster cold starts; webpack remains the heavily-configurable production bundler.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:rollup
  relation: alternative_to
  source_version_range: '>=5.0'
  target_version_range: null
  conditions: Rollup focuses on library bundling with pure ESM output; webpack focuses on application bundles with loaders/code-splitting.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=5.0'
  target_version_range: null
  conditions: TypeScript apps bundle via ts-loader/swc-loader/Babel within webpack's loader pipeline.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  trust_notes: 'webpack config and loaders are build-time code execution: pin loader/plugin versions, audit postinstall scripts, and treat third-party loaders like dependencies — they run on every build.'
evidence:
- id: ev-001
  claim: webpack v5.113.0 is published on GitHub (webpack/webpack) under MIT.
  source_url: https://github.com/webpack/webpack/releases
  source_tier: tier1_official_primary
  version_scope: 5.113.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official webpack getting-started guide covers installation, entry/output, and running webpack via CLI/npx.
  source_url: https://webpack.js.org/guides/getting-started/
  source_tier: tier1_official_primary
  version_scope: 5.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official webpack concepts documentation explains entry points, output, loaders, and plugins.
  source_url: https://webpack.js.org/concepts/
  source_tier: tier1_official_primary
  version_scope: 5.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official webpack configuration reference documents mode, devtool, optimization, and module rules.
  source_url: https://webpack.js.org/configuration/
  source_tier: tier1_official_primary
  version_scope: 5.x
  observed_at: '2026-12-11'
unknowns:
- Rspack compatibility and Turbopack momentum are evolving; teams choosing webpack in 2026 should re-check migration effort for their config surface.
spec:
  role: bundler
  target_languages:
  - JavaScript
  - TypeScript
  install_methods:
  - npm
  - npx
  - yarn
  - pnpm
  lockfile_formats: []
  supported_specs:
  - CommonJS
  - ES Modules
  - AMD
  - WASM
  native_targets:
  - web
  - node
  - electron
---

# webpack

## Overview
webpack is the original industrial JavaScript bundler: it builds a dependency graph from entry points, transforms modules through loaders (transpile, style, asset), applies plugins across the compilation lifecycle, and emits code-split bundles with runtime chunk loading. Version 5 made persistent caching, agendas, and asset modules standard while keeping the same config model. Much of the world's frontend infrastructure still builds on webpack 5 configurations, and its plugin surface is the reference against which faster Rust-based bundlers measure compatibility.

## When to use
- You maintain an existing webpack application whose loader/plugin configuration encodes real requirements (legacy CSS, workers, federation) that faster bundlers cannot yet express.
- You need mature code-splitting, Module Federation, or long-tail browser targets with a huge plugin ecosystem.
- Your build is application-shaped (multiple entries, assets, env injection) rather than a single library bundle.

## When to avoid
- You are starting a Vite/React/Vue app where native ESM dev servers make webpack's cold builds feel slow for no benefit.
- You are bundling a pure ESM library and Rollup/esbuild's simpler output/tree-shaking model fits better.

## Installation and setup
Install the pinned webpack and CLI as dev dependencies:

```bash
npm install -D webpack@5.113.0 webpack-cli@6.0.1
```

## Configuration and usage
A production-oriented configuration with mode, entry/output, and a loader rule becomes the whole build:

```javascript
const path = require('path');
module.exports = {
  mode: 'production',
  entry: './src/index.js',
  output: { path: path.resolve(__dirname, 'dist'), filename: 'bundle.[contenthash].js', clean: true },
  module: { rules: [{ test: /\.m?js$/, exclude: /node_modules/, use: { loader: 'swc-loader' } }] },
};
```

Run it (and the dev server in development):

```bash
npx webpack --config webpack.config.js
npx webpack serve --mode development
```

## Limitations and trade-offs
- Cold builds on large graphs lag Vite/esbuild-native pipelines; persistent caching helps but first builds and config changes still cost.
- Configuration surface is large: loader implementations differ subtly (css-loader/style-loader/mini-css-extract) and migrations are manual.
- Dev-server HMR and DX trail Vite for greenfield apps, which carries switching pressure on new projects.

## Security and trust
- Pin webpack, loaders, and plugins exactly and commit the lockfile; build plugins execute with your credentials on every CI run.
- Avoid `eval`-style devtool in production builds and audit bundle output for accidentally inlined secrets (`DefinePlugin` values ship to the client).

## Version notes
`v5.113.0` (2026-11-19) is the latest verified stable release as of 2026-12-11.
webpack-cli versions move independently (6.x line); pin both webpack and webpack-cli for reproducible builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | webpack v5.113.0 is published on GitHub (webpack/webpack) under MIT. | github.com | 2026-12-11 |
| `ev-002` | Official webpack getting-started guide covers installation, entry/output, and running webpack via CLI/npx. | webpack.js.org | 2026-12-11 |
| `ev-003` | Official webpack concepts documentation explains entry points, output, loaders, and plugins. | webpack.js.org | 2026-12-11 |
| `ev-004` | Official webpack configuration reference documents mode, devtool, optimization, and module rules. | webpack.js.org | 2026-12-11 |

**Unknowns:** Rspack compatibility and Turbopack momentum are evolving; teams choosing webpack in 2026 should re-check migration effort for their config surface.
