---
schema_version: 2.0.0
id: tech:babel
record_revision: 1
kind: runtime_toolchain
name: Babel
aliases:
- '@babel/core'
- babeljs
summary: JavaScript compiler toolkit transforming modern syntax (and TypeScript/JSX) to broadly compatible output through configurable presets and plugins.
primary_category: foundations
subcategory: compilers-toolchains
tags:
- open-source
- compiler
- javascript
- typescript
- cli-first
maintainer:
  name: Babel Team
  type: community
  url: https://babeljs.io
external_ids:
  github_repo: babel/babel
  npm_package: '@babel/core'
  purl: pkg:npm/%40babel/core@8.1.6
links:
  official_site: https://babeljs.io
  documentation: https://babeljs.io/docs/
  repository: https://github.com/babel/babel
  changelog: https://github.com/babel/babel/releases
  security_advisories: https://github.com/babel/babel/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source compiler toolkit.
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
  note: v8.1.6 verified on GitHub (babel/babel — the JavaScript Babel, not Python Babel) on 2026-12-11 under MIT.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 8.1.6
  lts: null
  tracked_majors:
  - major: '8'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need spec-precise syntax transforms (latest proposals, legacy browsers via preset-env + browserslist) with the deepest plugin ecosystem.
    evidence_ids:
    - ev-002
  - statement: Your pipeline is Jest/other tooling that runs code through Babel transforms and you rely on shared babel.config.js behavior.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: 'Speed is the constraint and your syntax surface is standard: SWC/esbuild transpile the same code far faster with simpler setup.'
    evidence_ids:
    - ev-002
  - statement: Your bundler (Vite with esbuild, webpack with swc-loader) already strips types and modern syntax; duplicating Babel adds a second compiler to debug.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Correctness and plugin breadth across every JavaScript dialect, at the cost of raw speed and a config/monorepo surface that Rust-native compilers deliberately simplify.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:swc
  relation: alternative_to
  source_version_range: '>=8.0'
  target_version_range: null
  conditions: SWC is the Rust-based drop-in fast compiler; Babel remains the reference plugin ecosystem and spec-precise transform.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:esbuild
  relation: alternative_to
  source_version_range: '>=8.0'
  target_version_range: null
  conditions: esbuild bundles/transpiles an order of magnitude faster with a narrower transform surface; Babel offers the deepest plugin catalog.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=8.0'
  target_version_range: null
  conditions: 'Babel strips/types-checks separately: @babel/preset-typescript transpiles TS while tsc (or isolatedModules workflows) owns type checking.'
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  trust_notes: 'Babel plugins are arbitrary code run at build time, and .babelrc extends (browserslist) resolve from dependencies: pin the toolchain, commit babel.config.js, and review plugins like source code.'
evidence:
- id: ev-001
  claim: Babel v8.1.6 is published on GitHub (babel/babel, JavaScript) under MIT.
  source_url: https://github.com/babel/babel/releases
  source_tier: tier1_official_primary
  version_scope: 8.1.6
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Babel documentation covers @babel/core, presets, plugins, and the transform pipeline.
  source_url: https://babeljs.io/docs/
  source_tier: tier1_official_primary
  version_scope: 8.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Babel setup guides show installing @babel/core, @babel/cli, and @babel/preset-env.
  source_url: https://babeljs.io/setup/
  source_tier: tier1_official_primary
  version_scope: 8.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Babel configuration documentation explains babel.config.js, presets ordering, and targets.
  source_url: https://babeljs.io/docs/configuration
  source_tier: tier1_official_primary
  version_scope: 8.x
  observed_at: '2026-12-11'
unknowns:
- Babel 8 ecosystem migration (plugin compatibility across the monorepo) is ongoing; verify each plugin's v8 support in its own release notes before upgrading a large config.
spec:
  role: compiler
  target_languages:
  - JavaScript
  - TypeScript
  - JSX
  install_methods:
  - npm
  - npx
  - yarn
  - pnpm
  lockfile_formats: []
  supported_specs:
  - ECMAScript
  - JSX
  - TypeScript syntax
  - Flow (legacy)
  native_targets:
  - web
  - node
---

# Babel

## Overview
Babel is the reference JavaScript compiler: it parses modern ECMAScript (plus TypeScript and JSX syntax), applies plugin transforms through `@babel/core`, and prints output targeted by presets such as `@babel/preset-env` driven by your browserslist. Beyond syntax lowering, its plugin ecosystem handles React refresh, decorators, inlining, and test instrumentation, and its parser behavior tracks TC39 proposals closely — which is why Jest, Storybook, and countless library builds still run on Babel even where bundlers moved to faster native transpilers.

## When to use
- You need spec-precise syntax transforms (latest proposals, legacy browsers via preset-env + browserslist) with the deepest plugin ecosystem.
- Your pipeline is Jest/other tooling that runs code through Babel transforms and you rely on shared babel.config.js behavior.
- You maintain a library whose compatibility matrix demands fine-grained, per-environment transpilation Babel's presets express well.

## When to avoid
- Speed is the constraint and your syntax surface is standard: SWC/esbuild transpile the same code far faster with simpler setup.
- Your bundler (Vite with esbuild, webpack with swc-loader) already strips types and modern syntax; duplicating Babel adds a second compiler to debug.

## Installation and setup
Install the pinned core, CLI, and env preset:

```bash
npm install -D @babel/core@8.1.6 @babel/cli@8.1.6 @babel/preset-env@8.1.6
```

## Configuration and usage
Configure targets once; every tool that loads Babel picks this up (`babel.config.js`):

```javascript
module.exports = {
  presets: [['@babel/preset-env', { targets: { browsers: ['last 2 versions', 'not dead'] }, useBuiltIns: 'usage', corejs: 3 }]],
};
```

Compile a file or a directory tree:

```bash
npx babel src --out-dir lib --copy-files
```

## Limitations and trade-offs
- Pure-JavaScript speed: large monorepos feel Babel compile times that SWC/esbuild avoid by being native.
- TypeScript through Babel is transpile-only (types stripped, no checking); you still need tsc for type safety.
- Preset/plugin version lattices (core-js, browserslist data) need periodic, deliberate upgrades to stay correct.

## Security and trust
- Treat Babel config and plugins as build code: pin versions, review new plugins, and never load transforms from untrusted config files in CI.
- Regenerate `lib/` output in CI from locked dependencies rather than committing transpiled artifacts built on unknown machines.

## Version notes
`v8.1.6` (2026-12-08) is the latest verified monorepo release as of 2026-12-11.
Note `@babel/*` package versions track the monorepo release; pin `@babel/core`, CLI, and presets together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Babel v8.1.6 is published on GitHub (babel/babel, JavaScript) under MIT. | github.com | 2026-12-11 |
| `ev-002` | Official Babel documentation covers @babel/core, presets, plugins, and the transform pipeline. | babeljs.io | 2026-12-11 |
| `ev-003` | Official Babel setup guides show installing @babel/core, @babel/cli, and @babel/preset-env. | babeljs.io | 2026-12-11 |
| `ev-004` | Official Babel configuration documentation explains babel.config.js, presets ordering, and targets. | babeljs.io | 2026-12-11 |

**Unknowns:** Babel 8 ecosystem migration (plugin compatibility across the monorepo) is ongoing; verify each plugin's v8 support in its own release notes before upgrading a large config.
