---
schema_version: "2.0.0"
id: "tech:pnpm"
record_revision: 2
kind: "runtime_toolchain"
name: "pnpm"
aliases:
  - "Performant npm"
summary: "Disk-efficient Node.js package manager using a global content-addressable store, hard links, strict non-flat node_modules isolation, and native monorepo workspaces."
primary_category: "foundations"
subcategory: "package-managers"
tags:
  - "open-source"
  - "package-manager"
  - "monorepo"
  - "javascript"
  - "typescript"
  - "cli-first"
maintainer:
  name: "Zoltan Kochan and pnpm Contributors"
  type: "community"
  url: "https://pnpm.io"
external_ids:
  npm_package: "pnpm"
  purl: "pkg:npm/pnpm"
  github_repo: "pnpm/pnpm"
  wikidata_qid: "Q109680970"
links:
  official_site: "https://pnpm.io"
  documentation: "https://pnpm.io/motivation"
  repository: "https://github.com/pnpm/pnpm"
  changelog: "https://github.com/pnpm/pnpm/releases"
  security_advisories: "https://github.com/pnpm/pnpm/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source package manager."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cross-platform"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Actively developed; supports catalogs, workspaces, patched dependencies, and strict lifecycle-script approval."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "12.23.0"
  tracked_majors: [{"major": "12", "status": "current", "released_at": "2026-08-26"}]
  lts: null
  tracked_majors: [{"major": "12", "status": "current", "released_at": "2026-08-26"}]
fit:
  use_when:
    - statement: "You maintain multi-package JavaScript/TypeScript monorepos or many local projects and want fast installs, shared disk storage, and strict dependency boundaries."
      evidence_ids:
        - "ev-002"
    - statement: "You want to prevent phantom dependencies by exposing only packages explicitly declared in each workspace package.json."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your legacy toolchain or bundler assumes a flat hoisted node_modules tree and breaks under symlinked layouts without hoisting overrides."
      evidence_ids:
        - "ev-002"
    - statement: "You already standardized on an all-in-one runtime such as Bun across local development and CI."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Strict symlinked node_modules catches undeclared imports early but occasionally requires shamefully-hoist or public-hoist-pattern workarounds for older plugins."
      evidence_ids:
        - "ev-002"
    - statement: "Hard linking requires the content-addressable store to reside on the same filesystem partition as project directories."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: ">=9.0"
    target_version_range: ">=20.0"
    conditions: "pnpm manages npm registry packages and workspace links for Node.js runtimes."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:turborepo"
    relation: "works_with"
    source_version_range: ">=9.0"
    target_version_range: ">=2.0"
    conditions: "Turborepo reads pnpm-workspace.yaml and pnpm-lock.yaml to compute workspace task graphs and cache hashes."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:bun"
    relation: "alternative_to"
    source_version_range: ">=9.0"
    target_version_range: ">=1.0"
    conditions: "pnpm focuses on strict Node.js dependency isolation and workspace catalogs; bun install integrates directly into the Bun runtime."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 7.7
  permissions_required:
    - "filesystem_read_write"
    - "network_outbound"
  trust_notes: "Keep lifecycle build scripts restricted via onlyBuiltDependencies, commit pnpm-lock.yaml, and enforce --frozen-lockfile in CI."
evidence:
  - id: "ev-001"
    claim: "pnpm is licensed under the MIT License in pnpm/pnpm on GitHub."
    source_url: "https://github.com/pnpm/pnpm/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official pnpm docs describe content-addressable storage, hard-linked strict node_modules, workspaces, and lifecycle script controls."
    source_url: "https://pnpm.io/motivation"
    source_tier: "tier1_official_primary"
    version_scope: ">=9.0"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "pnpm workspace manifest and lockfile formats are supported as first-class monorepo inputs by task runners such as Turborepo."
    source_url: "https://pnpm.io/workspaces"
    source_tier: "tier1_official_primary"
    version_scope: ">=9.0"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official changelog or releases page for pnpm lists versioned releases and changes."
    source_url: "https://github.com/pnpm/pnpm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (12) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/pnpm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (12) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/pnpm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - "Lockfile schema minor revisions across pnpm major releases require pinning packageManager in package.json for deterministic CI."
spec:
  role: "package_manager"
  target_languages:
    - "JavaScript"
    - "TypeScript"
  install_methods:
    - "standalone_script"
    - "corepack"
    - "homebrew"
    - "npm"
  lockfile_formats:
    - "pnpm-lock.yaml"
  supported_specs:
    - "npm registry protocol"
    - "package.json workspaces"
    - "pnpm-workspace.yaml catalogs"
  native_targets:
    - "linux-x64"
    - "linux-arm64"
    - "darwin-arm64"
    - "win-x64"
---

# pnpm

## Overview
pnpm is a fast, disk-space-efficient package manager for JavaScript and TypeScript projects. Instead of duplicating package files across every repository, pnpm stores one copy of each file in a content-addressable store and hard-links files into a strict, symlinked `node_modules` directory that blocks accidental imports of undeclared transitive dependencies.

## When to use
- TypeScript and Node.js monorepos managing multiple apps and shared internal packages with `workspace:*` protocols and dependency catalogs.
- CI pipelines and developer laptops working across dozens of repositories where disk savings and cached installs materially cut build times.
- Teams enforcing clean dependency graphs by preventing phantom imports.

## When to avoid
- Legacy repositories tied to tools that cannot traverse symlinks (such as some older mobile native-build plugins) unless configured with `node-linker=hoisted`.
- Teams already using Bun's built-in installer end to end with no Node.js compatibility constraints.

## Installation and setup
Install the standalone binary or activate a pinned version via `packageManager`:

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
pnpm --version
```

In CI, always install against the committed lockfile without mutating it:

```bash
pnpm install --frozen-lockfile
```

## Configuration and usage
Define a monorepo workspace and shared dependency catalog in `pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/*"
  - "packages/*"

catalog:
  typescript: ^7.0.2
  vitest: ^3.0.0

onlyBuiltDependencies:
  - esbuild
```

Reference internal workspace packages and catalog versions in `apps/web/package.json`:

```json
{
  "name": "@acme/web",
  "private": true,
  "dependencies": {
    "@acme/ui": "workspace:*"
  },
  "devDependencies": {
    "typescript": "catalog:"
  }
}
```

## Limitations and trade-offs
- **Symlink compatibility:** Certain older frameworks or bundler plugins expect flattened hoisting and require explicit `public-hoist-pattern` entries or `node-linker=hoisted`.
- **Same-volume store:** Hard links fail across mount points; in Docker or custom CI volumes, keep `store-dir` on the same filesystem as the workspace.
- **Lockfile upgrades:** Keep all contributors and CI pinned to the exact pnpm version in root `package.json` (`packageManager`) to avoid lockfile churn.

## Security and trust
- Modern pnpm blocks arbitrary dependency `postinstall` build scripts by default; explicitly allowlist only audited native packages in `onlyBuiltDependencies`.
- Use `pnpm audit` and `pnpm install --frozen-lockfile` in CI to verify lockfile integrity hashes before builds run.
- Configure `minimumReleaseAge` where supported to delay adopting newly published packages during supply-chain compromise windows.

## Version notes
- Latest verified stable release is `12.23.0` (observed 2026-12-01).
- Check pnpm major release notes before upgrading `packageManager` because lockfile formats and default build-script policies evolve across major versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | pnpm/pnpm LICENSE | 2026-12-01 |
| `ev-002` | Content-addressable store, strict node_modules, script safety | pnpm.io/motivation | 2026-12-01 |
| `ev-003` | Workspaces and monorepo conventions | pnpm.io/workspaces | 2026-12-01 |
| `ev-004` | Releases and changelog | GitHub releases | 2026-12-11 |

**Unknowns:** Lockfile schema minor revisions across pnpm major releases require pinning `packageManager` in `package.json` for deterministic CI.
