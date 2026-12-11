---
schema_version: "2.0.0"
id: "tech:rollup"
record_revision: 1
kind: "runtime_toolchain"
name: "Rollup"
aliases: ["rollup.js", "@rollup/plugin-node-resolve"]
summary: "MIT-licensed JavaScript module bundler that compiles ES modules into a single output with tree-shaking, powering libraries and Vite's production builds."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "bundler", "javascript", "typescript", "cli-first"]
maintainer:
  name: "Rollup Contributors (JS Foundation)"
  type: "community"
  url: "https://rollupjs.org"
external_ids:
  purl: "pkg:npm/rollup"
  github_repo: "rollup/rollup"
  npm_package: "rollup"
  context7_id: "/rollup/rollup"
links:
  official_site: "https://rollupjs.org"
  documentation: "https://rollupjs.org/configuration-options/"
  repository: "https://github.com/rollup/rollup"
  changelog: "https://github.com/rollup/rollup/releases"
  security_advisories: "https://github.com/rollup/rollup/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source bundler; the LICENSE.md file in the repository states Rollup core is released under the MIT license."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; v4.70.2 is the latest stable 4.x verified on 2026-12-11 (v5.0.0 builds are prereleases)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.70.2"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are publishing a JavaScript/TypeScript library and want ES-module-native bundling with aggressive tree-shaking and multiple output formats (es, cjs, umd)."
      evidence_ids: ["ev-002"]
    - statement: "Your app build already runs on Vite, which uses Rollup for production bundling, and you need matching Rollup configuration/plugins."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a dev server with HMR and instant startup as the primary workflow (use Vite, which delegates production builds to Rollup)."
      evidence_ids: ["ev-002"]
    - statement: "Your bundle needs heavy Webpack-specific loaders/module federation without plugin migration effort."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Excellent tree-shaking and output-format control trade off against assembling transpilation/CSS/asset handling via community plugins."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=6.0"
    conditions: "Vite uses Rollup for production builds and shares its plugin API; Rollup config/plugins carry over between the two."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:esbuild"
    relation: "alternative_to"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "Both bundle JavaScript; Rollup is plugin-first and tree-shaking oriented, esbuild is speed-oriented with built-in transpilation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Rollup runs as a Node.js command-line tool and JavaScript library during bundling."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "outbound_network"]
  trust_notes: "Rollup plugins are arbitrary Node code executing at build time; pin plugin versions in the lockfile and audit plugins from untrusted registry packages."
evidence:
  - id: "ev-001"
    claim: "Rollup v4.70.2 is the latest stable release; the repository LICENSE.md states Rollup core is MIT licensed."
    source_url: "https://github.com/rollup/rollup/releases/tag/v4.70.2"
    source_tier: "tier1_official_primary"
    version_scope: "4.70.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Rollup documentation covers input/output configuration, tree-shaking, output formats, and the plugin API."
    source_url: "https://rollupjs.org/configuration-options/"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Rollup lists versioned releases and changes."
    source_url: "https://github.com/rollup/rollup/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Rollup describes the product, its features, and intended use."
    source_url: "https://rollupjs.org"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
unknowns:
  - "v5.0.0 prerelease builds (v5.0.0-7) exist in the release feed; only v4.70.2 is treated as latest stable here."
spec:
  role: "bundler"
  target_languages: ["JavaScript", "TypeScript"]
  install_methods: ["npm", "pnpm", "yarn", "bun"]
  lockfile_formats: []
  supported_specs: ["ESM"]
  native_targets: ["browser", "node"]
---

# Rollup

## Overview
Rollup is the MIT-licensed ES-module bundler behind most JavaScript library builds — and, since Vite adopted it, behind a large share of application production builds too. It follows native ESM semantics, statically analyzes the module graph, and tree-shakes dead code aggressively, emitting one or more outputs (ES, CommonJS, UMD, IIFE) from a single input. Around a small core sits a mature plugin ecosystem (`@rollup/plugin-node-resolve`, `commonjs`, `typescript`, `terser`, and more) that handles transpilation, bare-import resolution, and asset concerns.

## When to use
- Publishing npm libraries that must ship small, tree-shakeable ESM plus CJS builds.
- Tuning Vite production bundles (shared plugin API and config concepts).
- Builds where output format control and dead-code elimination matter more than raw speed.

## When to avoid
- Dev-server-first workflows; Vite already wraps Rollup with an ESM dev server and HMR.
- Bundles depending on Webpack-only loaders or module federation without migration work.

## Installation and setup
Install the pinned bundler and the plugins you need as dev dependencies:

```bash
npm install -D rollup@4.70.2 @rollup/plugin-node-resolve @rollup/plugin-commonjs
```

## Configuration and usage
Bundle a library entry to both ESM and CJS outputs in `rollup.config.js`:

```javascript
import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";

export default {
  input: "src/index.ts",
  plugins: [nodeResolve(), commonjs()],
  output: [
    { file: "dist/index.mjs", format: "es", sourcemap: true },
    { file: "dist/index.cjs", format: "cjs", sourcemap: true },
  ],
};
```

Add `@rollup/plugin-typescript` (or a pre-step emitting declarations) for TypeScript sources, and inspect output with `npx rollup -c --bundleConfigAsCjs` during migration from older configs.

## Limitations and trade-offs
- Transpilation, CSS, and assets are plugin territory — Rollup core stays intentionally minimal.
- CommonJS dependencies need `@rollup/plugin-commonjs`; interop edge cases are the most common migration pain.
- Very large application graphs build slower than esbuild/Rolldown-class tools, which is why Vite 6+ routes some workloads elsewhere.

## Security and trust
- Plugins run arbitrary Node.js at build time: pin versions, review new plugins, and prefer `@rollup/*` first-party plugins where possible.
- Generate and publish source maps deliberately — they disclose full source to anyone downloading the bundle.

## Version notes
- `v4.70.2` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest` — v5.0.0 builds such as `v5.0.0-7` are prereleases; repository `LICENSE.md` states MIT).
- GitHub's license endpoint reports NOASSERTION for this repo because the license lives in `LICENSE.md`; the file text itself is the MIT grant.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Stable release `v4.70.2` and MIT `LICENSE.md` | GitHub release + LICENSE.md | 2026-12-11 |
| `ev-002` | Config, tree-shaking, formats, plugin API | rollupjs.org | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** v5.0.0 remains prerelease; track its stable promotion separately.
