---
schema_version: "2.0.0"
id: "tech:turborepo"
record_revision: 1
kind: "runtime_toolchain"
name: "Turborepo"
aliases:
  - "turbo"
summary: "High-performance Rust build system and task orchestrator for JavaScript and TypeScript monorepos with content-hashed local and remote caching."
primary_category: "foundations"
subcategory: "monorepo-task-runners"
tags:
  - "open-source"
  - "monorepo"
  - "caching"
  - "typescript"
  - "javascript"
  - "rust"
  - "cli-first"
maintainer:
  name: "Vercel"
  type: "company"
  url: "https://vercel.com"
external_ids:
  npm_package: "turbo"
  purl: "pkg:npm/turbo"
  github_repo: "vercel/turborepo"
  context7_id: "/vercel/turborepo"
links:
  official_site: "https://turborepo.dev"
  documentation: "https://turborepo.dev/docs"
  repository: "https://github.com/vercel/turborepo"
  changelog: "https://github.com/vercel/turborepo/releases"
  security_advisories: "https://github.com/vercel/turborepo/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI; local caching and self-hosted remote cache servers are free, with optional managed Vercel Remote Cache."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cross-platform"
languages:
  - "Rust"
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Maintained by Vercel with v2 turbo.json tasks schema, interactive TUI, watch mode, and pruned Docker builds."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.11.9"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2024-06-04"}]
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2024-06-04"}]
fit:
  use_when:
    - statement: "You operate a JavaScript/TypeScript monorepo with shared internal libraries and want topological task scheduling plus content-hashed build and test caching."
      evidence_ids:
        - "ev-002"
    - statement: "You want minimal configuration layered cleanly on top of native pnpm, npm, or Yarn workspaces without replacing underlying package scripts."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You manage a large polyglot C++/Java/Go/Python monorepo needing hermetic sandboxed compilation graphs (compare Bazel or Buck2)."
      evidence_ids:
        - "ev-002"
    - statement: "You have a single-package repository where native package manager scripts suffice without workspace graph orchestration."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Cache correctness depends on declaring all relevant environment variables and output paths accurately in turbo.json; omitted env vars cause stale cache hits."
      evidence_ids:
        - "ev-002"
    - statement: "Deliberately avoids code-generation plugins and heavy workspace abstractions compared to Nx, leaving conventions up to each package."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:pnpm"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: ">=9.0"
    conditions: "Turborepo parses pnpm-workspace.yaml and pnpm-lock.yaml for package graph pruning and dependency hashing."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: ">=14.0"
    conditions: "Caches .next build outputs (excluding .next/cache) and runs parallel workspace builds with shared UI packages."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: ">=5.0"
    conditions: "Orchestrates Vite app builds after upstream workspace libraries compile and caches dist outputs."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "filesystem_read_write"
    - "network_outbound"
  trust_notes: "Enable artifact signature verification (TURBO_REMOTE_CACHE_SIGNATURE_KEY) when using shared remote caches so tampered CI artifacts are rejected; never cache secret files in outputs."
evidence:
  - id: "ev-001"
    claim: "Turborepo is licensed under the MIT License in vercel/turborepo on GitHub."
    source_url: "https://github.com/vercel/turborepo/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Turborepo documentation details turbo.json task pipelines, strict environment variable hashing, remote caching, and turbo prune."
    source_url: "https://turborepo.dev/docs"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Turborepo officially supports pnpm, npm, Yarn, and Bun workspace layouts."
    source_url: "https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official changelog or releases page for Turborepo lists versioned releases and changes."
    source_url: "https://github.com/vercel/turborepo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/turbo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/turbo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - "Self-hosted remote cache server performance depends on the chosen third-party implementation and object storage backend."
spec:
  role: "task_runner"
  target_languages:
    - "TypeScript"
    - "JavaScript"
  install_methods:
    - "pnpm"
    - "npm"
    - "yarn"
    - "bun"
  lockfile_formats:
    - "pnpm-lock.yaml"
    - "package-lock.json"
    - "yarn.lock"
  supported_specs:
    - "turbo.json v2 schema"
    - "Turborepo Remote Cache HTTP API"
  native_targets:
    - "linux-x64"
    - "linux-arm64"
    - "darwin-arm64"
    - "darwin-x64"
    - "win-x64"
---

# Turborepo

## Overview
Turborepo is a Rust-implemented monorepo task runner and build caching system for JavaScript and TypeScript workspaces. It reads standard `package.json` scripts and workspace lockfiles to execute tasks in topological dependency order, replaying cached terminal logs and build artifacts whenever inputs have not changed.

## When to use
- Multi-app TypeScript monorepos sharing UI libraries, Zod schemas, or SDK packages across web, API, and CLI targets.
- CI pipelines where rebuilding unchanged packages wastes compute time and `turbo run test --affected` or `--filter` can scope work to modified subgraphs.
- Docker builds that use `turbo prune <app> --docker` to produce minimal single-app build contexts from a large monorepo.

## When to avoid
- Single-package repositories where running `pnpm build` directly has no dependency graph to schedule.
- Polyglot native repositories requiring hermetic C/C++/Rust/Java action sandboxing (use Bazel instead).

## Installation and setup
Install `turbo` as a root dev dependency in a workspace repository:

```bash
pnpm add -Dw turbo
npx turbo --version
```

Run tasks across all workspace packages or only packages affected since `origin/main`:

```bash
pnpm turbo run build test lint
pnpm turbo run test --affected
```

## Configuration and usage
Define task dependencies, declared environment variables, and cached outputs in `turbo.json`:

```json
{
  "$schema": "https://turborepo.dev/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "inputs": ["$TURBO_DEFAULT$", ".env*"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"],
      "env": ["NEXT_PUBLIC_API_URL"]
    },
    "typecheck": {
      "dependsOn": ["^build"]
    },
    "test": {
      "dependsOn": ["^build"],
      "outputs": ["coverage/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

Prune a monorepo for a lean multi-stage Docker build:

```bash
pnpm turbo prune @acme/web --docker
```

## Limitations and trade-offs
- **Non-hermetic execution:** Tasks run with standard local filesystem access; undeclared file reads outside a package directory can cause incorrect cache hits unless added to `inputs`.
- **Strict env mode:** Turborepo v2 strips undeclared environment variables during task execution by default, requiring explicit `env` or `passThroughEnv` configuration.
- **No built-in compiler:** Turborepo schedules and caches existing tools (TypeScript, Vite, Next.js, Vitest) rather than compiling code itself.

## Security and trust
- Treat remote build caches as build-integrity boundaries: enable cryptographic cache signing via `signature: true` in `turbo.json` and `TURBO_REMOTE_CACHE_SIGNATURE_KEY` in CI.
- Never include `.env`, private keys, or credential files in `outputs`, because cached artifacts are uploaded to shared remote cache storage.
- Track advisories at `https://github.com/vercel/turborepo/security/advisories`.

## Version notes
- Latest verified stable release is `2.11.9` (observed 2026-12-01).
- Turborepo v2 replaced the v1 `pipeline` key with `tasks` and enabled Strict Environment Mode by default.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | vercel/turborepo LICENSE | 2026-12-01 |
| `ev-002` | `turbo.json` tasks, caching, strict env, `prune` | turborepo.dev/docs | 2026-12-01 |
| `ev-003` | pnpm/npm/Yarn/Bun workspace support | Turborepo repo structure docs | 2026-12-01 |
| `ev-004` | Releases and changelog | GitHub releases | 2026-12-11 |

**Unknowns:** Self-hosted remote cache server performance depends on the chosen third-party implementation and object storage backend.
