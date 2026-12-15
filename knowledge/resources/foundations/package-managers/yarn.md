---
schema_version: 2.0.0
id: tech:yarn
record_revision: 3
kind: runtime_toolchain
name: Yarn (Berry)
aliases:
- yarnpkg
- '@yarnpkg/cli'
- yarn-classic-successor
summary: Yarn 2+ (Berry) JavaScript package manager with Plug'n'Play linking, zero-installs via committed cache, constraints enforcement, and a plugin-based resolver/linker architecture.
primary_category: foundations
subcategory: package-managers
tags:
- open-source
- package-manager
- javascript
- typescript
- monorepo
- cli-first
maintainer:
  name: Yarn Team
  type: community
  url: https://yarnpkg.com
external_ids:
  npm_package: '@yarnpkg/cli'
  purl: pkg:npm/%40yarnpkg/cli
  github_repo: yarnpkg/berry
  context7_id: /yarnpkg/berry
links:
  official_site: https://yarnpkg.com
  documentation: https://yarnpkg.com/getting-started
  repository: https://github.com/yarnpkg/berry
  changelog: https://github.com/yarnpkg/berry/releases
  security_advisories: https://github.com/yarnpkg/berry/security/advisories
license:
  spdx: BSD-2-Clause
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: BSD-2-Clause open-source package manager.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Yarn @yarnpkg/cli 4.19.0 verified on 2026-12-11 from GitHub releases/latest (tag @yarnpkg/cli/4.19.0); BSD-2-Clause confirmed via GitHub license endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 4.19.0
  lts: null
  tracked_majors:
  - major: '4'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You run a JS/TS monorepo and want Plug'n'Play or zero-install caching, workspace protocols, and constraints to enforce dependency hygiene.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your tooling assumes node_modules hoisting semantics and breaks under PnP (some legacy build tools still do).
    evidence_ids:
    - ev-002
  - statement: Your org has standardized on pnpm workspaces/store layout; switching managers is churn without a concrete pain point.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Deterministic, portable installs committed to git, traded against PnP compatibility surprises in legacy tooling and a plugin-based learning curve.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:pnpm
  relation: alternative_to
  source_version_range: '>=4.0'
  target_version_range: '>=10.0'
  conditions: JS package-manager alternative; pnpm uses a content-addressable store + symlinks while Yarn Berry offers PnP/zero-installs.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:turborepo
  relation: works_with
  source_version_range: '>=4.0'
  target_version_range: '>=2.0'
  conditions: Turborepo understands Yarn workspaces and yarn.lock for package-graph hashing.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:nodejs
  relation: works_with
  source_version_range: '>=4.0'
  target_version_range: '>=20.0'
  conditions: Runs on Node.js and is distributed via Corepack alongside Node.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 3.5
  permissions_required:
  - filesystem_read_write
  - network_outbound
  trust_notes: Yarn executes package postinstall scripts and plugins from dependencies; commit yarn.lock, enable checksum verification (default), and audit plugins before enabling them.
evidence:
- id: ev-001
  claim: The latest GitHub release of yarnpkg/berry is @yarnpkg/cli/4.19.0 (2026-11-21) and the repository is BSD-2-Clause licensed.
  source_url: https://github.com/yarnpkg/berry/releases
  source_tier: tier1_official_primary
  version_scope: 4.19.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Yarn docs describe Berry workspaces, Plug'n'Play, zero-installs, constraints, and Corepack/Corepack-managed installation.
  source_url: https://yarnpkg.com/getting-started
  source_tier: tier1_official_primary
  version_scope: 4.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official yarnpkg/berry LICENSE.md file at master presents the BSD-2-Clause terms governing the project codebase."
  source_url: "https://github.com/yarnpkg/berry/blob/master/LICENSE.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- PnP compatibility still varies across third-party build tools; validate your toolchain before migrating an existing node_modules layout.
spec:
  role: package_manager
  target_languages:
  - JavaScript
  - TypeScript
  install_methods:
  - corepack
  - npm
  - brew
  lockfile_formats:
  - yarn.lock
  supported_specs:
  - package.json workspaces
  - Yarn Berry zero-install cache (.yarn/cache)
  - Plug'n'Play (.pnp.cjs)
  native_targets:
  - linux-x64
  - linux-arm64
  - darwin-arm64
  - darwin-x64
  - win-x64
---

# Yarn (Berry)

## Overview
Yarn Berry (Yarn 2+) is the JavaScript package manager from the Yarn team, distributed as `@yarnpkg/cli`. It resolves dependencies with a deterministic solver, installs them via Plug'n'Play (`.pnp.cjs` maps imports without `node_modules`) or a committed zero-install cache, and adds workspace protocols, constraints (`yarn constraints`), and a plugin architecture for resolvers/linkers — all managed through Corepack with Node.js.

## When to use
- JS/TS monorepos wanting hermetic, reproducible installs reviewed in git (lockfile + optionally `.yarn/cache`).
- Teams enforcing dependency rules across workspaces with constraints (e.g. single React version).
- CI speed via zero-installs: clone and run, no install step.

## When to avoid
- Legacy tooling that assumes real `node_modules` directories and breaks under PnP (test first; `nodeLinker: node-modules` is the escape hatch).
- Orgs standardized on pnpm's store layout without a concrete Yarn-specific requirement.

## Installation and setup
```bash
corepack enable
corepack prepare yarn@4.19.0 --activate
yarn --version   # 4.19.0
yarn set version 4.19.0   # pin per-repo via .yarnrc.yml-manager
```

## Configuration and usage
Pin the linker and immutable installs in `.yarnrc.yml`:

```yaml
nodeLinker: pnp
enableGlobalCache: false
packageManager: yarn@4.19.0
```

```bash
yarn install --immutable   # CI: fail if lockfile/cache would change
yarn workspaces foreach run build test
yarn constraints           # enforce dependency hygiene rules
```

## Limitations and trade-offs
- PnP breaks tools that resolve through physical `node_modules` paths; keep `nodeLinker: node-modules` as fallback option.
- Zero-installs bloat git history with cache zips; choose deliberately (global cache vs committed cache).
- Berry is a rewrite: Yarn 1.x plugins/scripts do not all carry over.

## Security and trust
- Yarn verifies checksums in `yarn.lock` by default; use `--immutable` in CI to prevent lockfile drift.
- Postinstall scripts from dependencies execute locally — review new dependencies and enable `enableScripts` denylists where needed.

## Version notes
- `4.19.0` (`@yarnpkg/cli/4.19.0`) is the latest verified stable release (2026-11-21, observed 2026-12-11).
- Pin via Corepack/`packageManager` field so every contributor and CI gets the same Yarn.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `@yarnpkg/cli/4.19.0` and `BSD-2-Clause` license | GitHub yarnpkg/berry releases + license | 2026-12-11 |
| `ev-002` | Workspaces, PnP, zero-installs, constraints, Corepack | yarnpkg.com/getting-started | 2026-12-11 |

**Unknowns:** PnP compatibility varies by third-party tooling; validate before migrating existing layouts.
