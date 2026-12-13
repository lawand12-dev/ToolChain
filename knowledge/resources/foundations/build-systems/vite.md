---
schema_version: "2.0.0"
id: "tech:vite"
record_revision: 2
kind: "runtime_toolchain"
name: "Vite"
aliases: ["vitejs"]
summary: "Frontend build tool and dev server offering instant native ESM Hot Module Replacement and optimized production bundling."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "bundler", "vite", "typescript", "javascript", "cli-first"]
maintainer:
  name: "VoidZero and Vite Contributors"
  type: "community"
  url: "https://vite.dev"
external_ids:
  context7_id: "/vitejs/vite"
  npm_package: "vite"
  purl: "pkg:npm/vite"
  github_repo: "vitejs/vite"
links:
  official_site: "https://vite.dev"
  documentation: "https://vite.dev/guide/"
  repository: "https://github.com/vitejs/vite"
  changelog: "https://github.com/vitejs/vite/releases"
  security_advisories: "https://github.com/vitejs/vite/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source build tool."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "De facto standard bundler foundation for Vue, Svelte, Astro, Solid, and Vitest."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "8.4.0"
  lts: null
  tracked_majors:
    - major: "8"
      status: "current"
      released_at: "2026-11-26"
      eol_at: null
      snapshot_path: null
      migration_url: "https://vite.dev/guide/migration"
fit:
  use_when:
    - statement: "You are building a React, Vue, Svelte, or TypeScript web app and want sub-second dev server startup and HMR."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need an opinionated full-stack React Server Components runtime out of the box without assembling routing/SSR plugins."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast dev-to-prod ergonomics with a rich plugin ecosystem, while SSR/routing conventions are delegated to meta-frameworks."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vitest"
    relation: "integrates_with"
    source_version_range: ">=6"
    target_version_range: ">=3"
    conditions: "Vitest reuses Vite's config, aliases, and transform pipeline."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:astro-starlight"
    relation: "works_with"
    source_version_range: ">=6"
    target_version_range: null
    conditions: "Astro and Starlight run on Vite under the hood."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vite provides the official React plugin and templates for React development."
    status: "verified"
    evidence_ids:
      - "ev-004"
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:postcss
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:rolldown
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 6.8
  permissions_required: ["local_dev_server"]
  trust_notes: "Keep Vite patched for dev-server fs.allow / CORS advisories and never expose the dev server to untrusted networks."
evidence:
  - id: "ev-001"
    claim: "GitHub release v8.4.0 published 2026-11-26 under MIT license."
    source_url: "https://github.com/vitejs/vite/releases/tag/v8.4.0"
    source_tier: "tier1_official_primary"
    version_scope: "8.4.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Vite guide confirms native ESM dev server, HMR, and Rollup/Rolldown production bundling."
    source_url: "https://vite.dev/guide/"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Vite configuration reference documents config file options, plugins, and environment variables."
    source_url: "https://vite.dev/config/"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Vite features guide documents the dev server, HMR, CSS handling, and production build features."
    source_url: "https://vite.dev/guide/features.html"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:vite: npm registry dependencies of vite@8.4.2: picomatch ^4.0.7 (source: https://registry.npmjs.org/vite).'
    source_url: https://registry.npmjs.org/vite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:vite: npm registry dependencies of vite@8.4.2: postcss ^8.5.34 (source: https://registry.npmjs.org/vite).'
    source_url: https://registry.npmjs.org/vite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:rolldown for tech:vite: npm registry dependencies of vite@8.4.2: rolldown ~1.4.0 (source: https://registry.npmjs.org/vite).'
    source_url: https://registry.npmjs.org/vite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Plugin compatibility with legacy Webpack-only loaders requires migration."
spec:
  role: "bundler"
  target_languages: ["TypeScript", "JavaScript", "CSS"]
  install_methods: ["npm", "pnpm", "yarn", "bun"]
  lockfile_formats: []
  supported_specs: ["ESM", "CSS Modules", "WebAssembly"]
  native_targets: ["browser", "node"]
---

# Vite

## Overview
Vite is a modern frontend build toolchain combining an instant native-ESM development server with optimized production bundling and a shared plugin API used across modern JS frameworks.

## When to use
- Single-page applications, component libraries, and Vite-based frameworks requiring fast feedback loops and clean TypeScript/CSS defaults.

## When to avoid
- Projects locked into legacy Webpack module federation or custom Webpack loaders without migration budget.

## Installation and setup
```bash
npm create vite@latest my-app -- --template react-ts
```

## Configuration and usage
```bash
npm run dev
npm run build
```

## Limitations and trade-offs
- Dev server serves unbundled ESM while production bundles assets; rare subtle differences can surface if dependencies rely on CommonJS edge cases.

## Security and trust
- Bind the dev server strictly to `127.0.0.1` and monitor GitHub Security Advisories for `server.fs` patches.

## Version notes
- `v8.4.0` released 2026-11-26.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v8.4.0` & MIT license | GitHub release | 2026-12-01 |
| `ev-002` | Native ESM dev server & bundling | vite.dev/guide | 2026-12-01 |
| `ev-003` | Configuration reference | Vite config docs | 2026-12-11 |
| `ev-004` | Dev server and build features | Vite features guide | 2026-12-11 |

**Unknowns:** Legacy Webpack plugin migration effort varies by project.
