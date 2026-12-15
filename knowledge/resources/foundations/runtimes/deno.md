---
schema_version: 2.0.0
id: tech:deno
record_revision: 3
kind: runtime_toolchain
name: Deno
aliases:
- denoland
- deno-runtime
summary: Secure-by-default JavaScript/TypeScript/WebAssembly runtime by the Node.js creator, built on V8, Rust, and Tokio with native TypeScript, npm compatibility, and permission-gated APIs.
primary_category: foundations
subcategory: runtimes
tags:
- open-source
- runtime
- typescript
- javascript
- webassembly
- cli-first
- security
maintainer:
  name: Deno Team (denoland)
  type: community
  url: https://deno.com
external_ids:
  purl: pkg:docker/denoland/deno
  github_repo: denoland/deno
  npm_package: deno
  crates_crate: deno
  context7_id: /denoland/deno
links:
  official_site: https://deno.com
  documentation: https://docs.deno.com
  repository: https://github.com/denoland/deno
  changelog: https://github.com/denoland/deno/releases
  security_advisories: https://github.com/denoland/deno/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source runtime; Deno Deploy hosting is a separate commercial service.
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
  note: Deno v2.9.9 verified on 2026-12-11 from GitHub releases/latest; MIT confirmed via GitHub license endpoint (LICENSE.md).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.9.9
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
  - statement: You want a single-binary TS/JS runtime with native TypeScript, package.json/npm support, and permission flags that gate filesystem/network/env access by default.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your production platform/registry requires Node-specific native addons or APIs Deno does not emulate identically.
    evidence_ids:
    - ev-002
  - statement: Your team mandates Node.js LTS support contracts rather than a fast-moving runtime.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Security defaults and integrated tooling (fmt, lint, test, tasks) with no build step, traded against smaller ecosystem maturity than Node.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:nodejs
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: '>=22.0'
  conditions: 'JS runtime alternative: Deno is permission-gated and TS-native; Node.js has the larger ecosystem and LTS cadence.'
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:bun
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: '>=1.0'
  conditions: Fast JS runtime alternative emphasizing Node compatibility and bundler/package-manager integration.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=2.0'
  target_version_range: '>=5.0'
  conditions: TypeScript runs natively (no compile step) with `deno check` for type checking.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 6.1
  permissions_required:
  - filesystem_read_write
  - network_outbound
  - env_access
  trust_notes: 'Deny-by-default permissions are the point: grant --allow-read/--allow-net narrowly per path/host. Audit npm dependencies and JSR imports like any supply chain; pin deno.lock.'
evidence:
- id: ev-001
  claim: Deno v2.9.9 is the latest GitHub release of denoland/deno (2026-12-09) and the repository is MIT-licensed (LICENSE.md).
  source_url: https://github.com/denoland/deno/releases
  source_tier: tier1_official_primary
  version_scope: 2.9.9
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Deno docs describe the permission model, native TypeScript, deno.json config, tasks, npm/JSR compatibility, and built-in tooling.
  source_url: https://docs.deno.com
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official denoland/deno release v2.9.9 confirms Deno version 2.9.9."
  source_url: "https://github.com/denoland/deno/releases/tag/v2.9.9"
  source_tier: "tier1_official_primary"
  version_scope: "2.9.9"
  observed_at: "2026-12-15"
unknowns:
- Node-API/native-addon compatibility varies per package; test critical dependencies against the pinned Deno minor.
spec:
  role: runtime
  target_languages:
  - TypeScript
  - JavaScript
  install_methods:
  - curl_install_script
  - brew
  - npm
  - docker
  lockfile_formats:
  - deno.lock
  supported_specs:
  - package.json (npm compatibility)
  - deno.json configuration
  - JSR
  - WebAssembly
  native_targets:
  - linux-x64
  - linux-arm64
  - darwin-arm64
  - darwin-x64
  - win-x64
---

# Deno

## Overview
Deno is a secure-by-default runtime for JavaScript, TypeScript, and WebAssembly, built on V8, Rust, and Tokio by Ryan Dahl (creator of Node.js). It runs TypeScript natively with no build step, accepts `package.json`/npm dependencies alongside JSR modules, and gates APIs behind explicit permission flags (`--allow-read`, `--allow-net`, `--allow-env`). The `deno` binary bundles fmt, lint, test, check, task runner, and REPL.

## When to use
- New TypeScript services/scripts where zero-config TS execution and least-privilege permissions simplify deployment.
- CLIs and automation needing a single static binary with built-in tooling.
- Edge-style code developed locally that later deploys to Deno Deploy or containers.

## When to avoid
- Workloads dependent on Node-only native addons or exact Node API quirks (Node.js remains the safer target).
- Orgs requiring long LTS support windows over a fast-moving runtime.

## Installation and setup
```bash
curl -fsSL https://deno.land/install.sh | sh
export PATH="$HOME/.deno/bin:$PATH"
deno --version   # 2.9.9
```

Or pin via Docker: `docker run denoland/deno:v2.9.9 --version`.

## Configuration and usage
Project config in `deno.json`:

```json
{
  "tasks": {
    "dev": "deno run --watch --allow-net --allow-read=./src --allow-env=PORT main.ts",
    "check": "deno check main.ts",
    "test": "deno test --allow-read"
  },
  "compilerOptions": { "strict": true }
}
```

```bash
deno task dev
deno run --allow-net=api.example.com fetch ./client.ts
```

## Limitations and trade-offs
- Ecosystem is smaller than Node; some npm packages rely on Node internals Deno only partially emulates.
- Permission flags must be threaded through every entrypoint (tasks in deno.json help).
- Faster major churn than Node LTS; pin minor versions in CI.

## Security and trust
- Keep permissions deny-by-default: scope `--allow-read`/`--allow-net` to exact paths/hosts.
- Commit `deno.lock` for reproducible module resolution; audit npm/JSR deps like any supply chain.

## Version notes
- `2.9.9` is the latest verified stable release (2026-12-09, observed 2026-12-11).
- Deno 2.x keeps npm/`package.json` compatibility first-class while refining JSR and workspace support.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.9.9` and `MIT` license | GitHub denoland/deno releases + LICENSE.md | 2026-12-11 |
| `ev-002` | Permission model, native TS, deno.json, tooling | docs.deno.com | 2026-12-11 |

**Unknowns:** Per-package Node-API compatibility should be validated against the pinned Deno minor.
