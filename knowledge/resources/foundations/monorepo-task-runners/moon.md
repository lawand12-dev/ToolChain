---
schema_version: 2.0.0
id: tech:moon
record_revision: 2
kind: runtime_toolchain
name: Moon
aliases:
- moonrepo
- '@moonrepo/cli'
summary: Rust-based polyglot monorepo task runner and build orchestrator by moonrepo with project graph inference, caching, and deterministic toolchain management for web ecosystems.
primary_category: foundations
subcategory: monorepo-task-runners
tags:
- open-source
- monorepo
- caching
- rust
- cli-first
maintainer:
  name: moonrepo
  type: community
  url: https://moonrepo.dev
external_ids:
  npm_package: '@moonrepo/cli'
  purl: pkg:npm/%40moonrepo/cli
  github_repo: moonrepo/moon
  context7_id: /moonrepo/moon
links:
  official_site: https://moonrepo.dev
  documentation: https://moonrepo.dev/docs
  repository: https://github.com/moonrepo/moon
  changelog: https://github.com/moonrepo/moon/releases
  security_advisories: https://github.com/moonrepo/moon/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source CLI; local caching is free and cloud remote caching is a separate commercial offering.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Rust
- TypeScript
- JavaScript
- Python
- Go
software_status:
  state: active
  replaced_by: null
  note: moon v2.6.9 verified on 2026-12-11 from GitHub releases/latest; MIT license confirmed via GitHub license endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.6.9
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You run a polyglot monorepo (TypeScript plus Python/Go/Rust packages) and want one task runner with inferred project graphs, affected-project scoping, and content-hashed caching.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You have a single-package repository where moon's workspace, toolchain, and project-configuration model adds ceremony without scheduling benefit.
    evidence_ids:
    - ev-002
  - statement: Your stack is already standardized on Turborepo/Nx conventions and team familiarity outweighs moon's polyglot and toolchain-management advantages.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Strong deterministic caching and toolchain pinning, traded against a steeper moon.yml configuration model and a smaller plugin ecosystem than Nx.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:turborepo
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: '>=2.0'
  conditions: Polyglot monorepo task runner with caching; moon adds toolchain provisioning and deeper polyglot project inference.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:nx
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: '>=20.0'
  conditions: Monorepo task orchestration alternative with Rust-native caching and language-agnostic project graphs.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=2.0'
  target_version_range: '>=5.0'
  conditions: Runs TypeScript workspace tasks (build, test, typecheck) declared per project in moon.yml.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - filesystem_read_write
  - network_outbound
  trust_notes: Moon executes workspace task commands locally with your user privileges and can download pinned toolchains; audit moon.yml task commands from untrusted repositories before running them.
evidence:
- id: ev-001
  claim: Moon v2.6.9 is the latest GitHub release of moonrepo/moon (2026-12-09) and the repository is MIT-licensed.
  source_url: https://github.com/moonrepo/moon/releases
  source_tier: tier1_official_primary
  version_scope: 2.6.9
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official moon docs describe project graph inference, task pipelines in moon.yml, caching, affected-project scoping, and toolchain management.
  source_url: https://moonrepo.dev/docs
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official moonrepo/moon LICENSE file at master presents the MIT terms governing the project codebase."
  source_url: "https://github.com/moonrepo/moon/blob/master/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact cloud remote-cache pricing and retention terms should be checked on moonrepo.dev before adopting hosted caching.
spec:
  role: task_runner
  target_languages:
  - TypeScript
  - JavaScript
  - Python
  - Go
  - Rust
  install_methods:
  - curl_install_script
  - npm
  - brew
  lockfile_formats:
  - package-lock.json
  - pnpm-lock.yaml
  - yarn.lock
  - Cargo.lock
  - poetry.lock
  supported_specs:
  - moon.yml workspace and project configuration
  native_targets:
  - linux-x64
  - linux-arm64
  - darwin-arm64
  - darwin-x64
  - win-x64
---

# Moon

## Overview
Moon (`moon`) is a Rust-implemented monorepo task runner and build orchestrator from moonrepo. It infers a project graph from workspace files across TypeScript, Python, Go, and Rust packages, then runs declared tasks in dependency order with content-hashed local caching, affected-project scoping, and deterministic toolchain provisioning pinned in `moon.yml`.

## When to use
- Polyglot monorepos where one runner must schedule npm/pnpm workspaces alongside Python or Go packages.
- CI pipelines that want `moon run :test --affected` semantics with cache replay for unchanged projects.

## When to avoid
- Single-package repositories; native package-manager scripts are simpler.
- Teams already standardized on Turborepo or Nx whose conventions and plugins cover their needs.

## Installation and setup
```bash
curl -fsSL https://moonrepo.dev/install/moon.sh | bash
# or via npm in a JS workspace:
npm install -D @moonrepo/cli@2.6.9
moon --version
```

## Configuration and usage
Declare workspace projects and shared tasks in `moon.yml` at the repo root:

```yaml
projects:
  web: 'apps/web'
  api: 'apps/api'
  shared: 'packages/shared'
tasks:
  build:
    command: 'tsc -b'
    deps: ['^build']
    outputs: ['dist']
  test:
    command: 'vitest run'
    deps: ['build']
```

Run affected tasks only:

```bash
moon run :build --affected
moon run web:test
```

## Limitations and trade-offs
- Configuration surface (`moon.yml` workspace + per-project files) is larger than Turborepo's `turbo.json`-only model.
- Plugin ecosystem is smaller than Nx; custom generators usually mean shelling out to existing CLIs.

## Security and trust
- Moon runs arbitrary task commands from `moon.yml` with local privileges; review config diffs from untrusted branches.
- Toolchain downloads follow pinned versions in config; keep the install script source trusted.

## Version notes
- `2.6.9` is the latest verified stable release (GitHub release 2026-12-09, observed 2026-12-11).
- Moon 2.x keeps the `moon.yml` schema stable while refining cache and toolchain behavior.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.6.9` and `MIT` license | GitHub moonrepo/moon releases + license | 2026-12-11 |
| `ev-002` | Project graph, tasks, caching, affected scoping | moonrepo.dev/docs | 2026-12-11 |

**Unknowns:** Hosted remote-cache pricing and retention should be confirmed on moonrepo.dev before production adoption.
