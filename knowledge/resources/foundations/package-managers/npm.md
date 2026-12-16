---
schema_version: 2.0.0
id: tech:npm
record_revision: 5
kind: runtime_toolchain
name: npm
aliases:
  - npm-cli
  - node-package-manager
summary: 'Default package manager for Node.js: CLI and registry client that installs, versions, and publishes JavaScript packages with lockfile-backed reproducible installs.'
primary_category: foundations
subcategory: package-managers
tags:
  - open-source
  - package-manager
  - javascript
  - cli-first
  - terminal
maintainer:
  name: npm, Inc. (GitHub)
  type: company
  url: https://www.npmjs.com
external_ids:
  github_repo: npm/cli
  npm_package: npm
  purl: pkg:npm/npm@11.21.3
links:
  official_site: https://docs.npmjs.com/about-npm
  documentation: https://docs.npmjs.com/cli/v11/commands/npm-install
  repository: https://github.com/npm/cli
  changelog: https://github.com/npm/cli/releases
  security_advisories: https://github.com/npm/cli/security/advisories
license:
  spdx: Artistic-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Artistic-2.0 open-source CLI (raw LICENSE verified; GitHub API reports NOASSERTION). The npm registry operated by GitHub has free public and paid private tiers.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - JavaScript
software_status:
  state: active
  replaced_by: null
  note: v11.21.3 verified via GitHub releases filtered to ^v tags (monorepo also publishes libnpm* tags) on 2026-12-11; raw LICENSE is Artistic-2.0.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 12.2.3
  lts: null
  tracked_majors:
    - major: '12'
      status: current
      released_at: '2026-11-18'
      eol_at: null
      snapshot_path: knowledge/versions/tech-npm/12.md
      migration_url: https://github.com/npm/cli/releases/tag/v12.2.3
    - major: '11'
      status: maintenance
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: You work in the default Node.js toolchain and need the reference client for the npm registry, lockfiles, scripts, and workspaces.
      evidence_ids:
        - ev-002
    - statement: 'CI reproducibility matters: `npm ci` installs exactly from package-lock.json on every run.'
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You prefer strict, non-hoisted installs and disk-efficient sharing across a monorepo; pnpm's layout avoids phantom-dependency bugs npm permits.
      evidence_ids:
        - ev-002
    - statement: You need Yarn Berry features (PnP, portability) or its resolution semantics; that is a deliberate ecosystem choice beyond the default.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: The universal default with registry-native everything, at the cost of hoisted node_modules quirks and a large dependency surface npm itself manages conservatively.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:nodejs
    relation: works_with
    source_version_range: '>=11.0'
    target_version_range: null
    conditions: npm ships bundled with Node.js; the CLI major tracks the Node release train it accompanies.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:pnpm
    relation: alternative_to
    source_version_range: '>=11.0'
    target_version_range: null
    conditions: pnpm replaces npm's flat (hoisted) node_modules layout with a content-addressable strict layout; both consume the same registry.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:yarn
    relation: alternative_to
    source_version_range: '>=11.0'
    target_version_range: null
    conditions: Yarn is the alternate cross-platform package manager over the same registry with its own resolution/lockfile semantics.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 6.9
  permissions_required:
    - workspace_read_write
    - registry_network_access
  trust_notes: 'npm lifecycle scripts (preinstall/install/postinstall) execute arbitrary code from every dependency: commit package-lock.json, install with --ignore-scripts only when you understand the tradeoff, and audit new dependencies.'
evidence:
  - id: ev-001
    claim: Official npm/cli releases page publishes npm CLI releases, including v12.2.3 at tag v12.2.3.
    source_url: https://github.com/npm/cli/releases
    source_tier: tier1_official_primary
    version_scope: 12.2.3
    observed_at: '2026-12-15'
  - id: ev-002
    claim: 'Official npm documentation explains what npm is: the Node.js package manager and registry client.'
    source_url: https://docs.npmjs.com/about-npm
    source_tier: tier2_registry_advisory
    version_scope: 11.x
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official npm install command documentation covers installing, updating, and ci semantics with lockfiles.
    source_url: https://docs.npmjs.com/cli/v11/commands/npm-install
    source_tier: tier2_registry_advisory
    version_scope: 11.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official npm ci documentation covers clean, lockfile-exact installs for CI.
    source_url: https://docs.npmjs.com/cli/v11/commands/npm-ci
    source_tier: tier2_registry_advisory
    version_scope: 11.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: Official npm/cli release v12.2.3 confirms npm latest stable version 12.2.3.
    source_url: https://github.com/npm/cli/releases/tag/v12.2.3
    source_tier: tier1_official_primary
    version_scope: 12.2.3
    observed_at: '2026-12-15'
unknowns:
  - npm registry (registry.npmjs.org) operational terms are separate from the CLI license; private registry mirroring terms should be checked with the vendor.
spec:
  role: package_manager
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - node_bundle
    - npm_install_g
    - corepack
  lockfile_formats:
    - package-lock.json
  supported_specs:
    - npm registry protocol
    - package.json
  native_targets:
    - linux-x64
    - darwin-arm64
    - windows-x64
---

# npm

## Overview
npm is the package manager bundled with Node.js and the client for the npm registry: it resolves semver ranges in `package.json`, records exact trees in `package-lock.json`, runs lifecycle scripts, and publishes packages. npm 7+ brought workspaces and a new Arborist resolver that auto-installs peer dependencies; npm 11 (current verified line) continues that model. Every alternate Node package manager interoperates with the registry npm defines, which makes npm the reference implementation even when a team chooses pnpm or Yarn day-to-day.

## When to use
- You work in the default Node.js toolchain and need the reference client for the npm registry, lockfiles, scripts, and workspaces.
- CI reproducibility matters: `npm ci` installs exactly from package-lock.json on every run.
- You publish or consume JavaScript packages and want the canonical implementation other package managers interoperate with.

## When to avoid
- You prefer strict, non-hoisted installs and disk-efficient sharing across a monorepo; pnpm's layout avoids phantom-dependency bugs npm permits.
- You need Yarn Berry features (PnP, portability) or its resolution semantics; that is a deliberate ecosystem choice beyond the default.

## Installation and setup
npm ships with Node.js; pin/upgrade the CLI itself explicitly when you need a fixed version:

```bash
npm install -g npm@11.21.3
node --version && npm --version
```

## Configuration and usage
Declare dependencies and scripts in `package.json`; commit the lockfile (`package-lock.json`) for exact installs:

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "scripts": { "build": "tsc -b", "test": "vitest run" },
  "dependencies": { "express": "^4.21.0" },
  "engines": { "node": ">=20" }
}
```

Install in development, reproduce exactly in CI:

```bash
npm install
npm ci
```

## Limitations and trade-offs
- Hoisted installs can mask phantom dependencies (code importing undeclared packages) that strict managers reject.
- Lifecycle scripts from dependencies run with full user rights during install — the central npm supply-chain risk to manage.
- Large node_modules trees are disk-heavy; monorepos feel this more than with pnpm's store.

## Security and trust
- Always commit `package-lock.json` and use `npm ci` in CI; run `npm audit` and review new transitive dependencies like code.
- Prefer npm provenance/trusted publishing for releases, and treat `--ignore-scripts` failures as a signal to audit the package, not just bypass it.

## Version notes
`v12.2.3` (2026-11-18, npm registry) is the latest verified `^v`-tagged CLI release as of 2026-12-11; sibling `libnpmpack-*` tags in the same monorepo are library releases, not the CLI.
The npm version bundled with your Node LTS may lag the latest CLI; pin the CLI in CI images explicitly for reproducible behavior.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm CLI v11.21.3 is released on GitHub (npm/cli, ^v tag) and its raw LICENSE is Artistic-2.0 (API reports NOASSERTION). | github.com | 2026-12-11 |
| `ev-002` | Official npm documentation explains what npm is: the Node.js package manager and registry client. | docs.npmjs.com | 2026-12-11 |
| `ev-003` | Official npm install command documentation covers installing, updating, and ci semantics with lockfiles. | docs.npmjs.com | 2026-12-11 |
| `ev-004` | Official npm ci documentation covers clean, lockfile-exact installs for CI. | docs.npmjs.com | 2026-12-11 |

**Unknowns:** npm registry (registry.npmjs.org) operational terms are separate from the CLI license; private registry mirroring terms should be checked with the vendor.
