---
schema_version: "2.0.0"
id: "tech:bun"
record_revision: 1
kind: "runtime_toolchain"
name: "Bun"
aliases: ["bun.sh"]
summary: "All-in-one JavaScript and TypeScript runtime built on JavaScriptCore and Zig, bundling a package manager, bundler, and test runner."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "typescript", "javascript", "bundler", "cli-first"]
maintainer:
  name: "Oven"
  type: "company"
  url: "https://bun.sh"
external_ids:
  context7_id: "/oven-sh/bun"
  github_repo: "oven-sh/bun"
  npm_package: "bun"
links:
  official_site: "https://bun.sh"
  documentation: "https://bun.sh/docs"
  repository: "https://github.com/oven-sh/bun"
  changelog: "https://github.com/oven-sh/bun/releases"
  security_advisories: "https://github.com/oven-sh/bun/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source runtime and toolchain."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively developed with frequent minor and patch releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.4.5"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: "2026-11-19"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want fast TypeScript execution, package installs, and bundled SQLite/HTTP APIs in a single binary."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your production deployment depends on obscure Node.js native N-API addons or strict Node.js LTS enterprise guarantees."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "JavaScriptCore startup and install speeds beat traditional Node setups, while edge-case Node API parity still requires testing."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:hono"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=4.0"
    conditions: "Hono runs natively on Bun.serve using Web Standards Request/Response."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bun runs TypeScript natively without a separate transpilation step."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:pnpm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bun and pnpm are alternative JavaScript package managers and script runners."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_runtime_execution"]
  trust_notes: "Review lifecycle scripts during package installation; Bun disables arbitrary postinstall scripts by default unless trusted."
evidence:
  - id: "ev-001"
    claim: "GitHub release bun-v1.4.5 published 2026-11-19 under MIT license."
    source_url: "https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5"
    source_tier: "tier1_official_primary"
    version_scope: "1.4.5"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Bun docs document JavaScriptCore runtime, native TypeScript, package manager, bundler, and Node compatibility."
    source_url: "https://bun.sh/docs"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Bun runtime documentation describes Bun JavaScript and TypeScript runtime APIs and Node.js compatibility."
    source_url: "https://bun.sh/docs/runtime"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Bun bundler documentation explains bundling TypeScript and JavaScript for browsers and runtimes."
    source_url: "https://bun.sh/docs/bundler"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Compatibility with every third-party Node.js native C++ addon should be verified per dependency."
spec:
  role: "runtime"
  target_languages: ["TypeScript", "JavaScript"]
  install_methods: ["curl", "homebrew", "npm", "docker"]
  lockfile_formats: ["bun.lock", "bun.lockb"]
  supported_specs: ["Web Fetch API", "Node.js API subset", "WebSockets"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Bun

## Overview
Bun is a fast all-in-one JavaScript and TypeScript runtime built on Apple's JavaScriptCore engine and Zig. It combines a runtime, npm-compatible package manager, bundler, and test runner in a single executable.

## When to use
- Fast local tooling, TypeScript scripts, API services using Web Standards frameworks such as Hono, and rapid CI installs.

## When to avoid
- Regulated production services requiring formal multi-year Node.js LTS timelines or untested native C++ addons.

## Installation and setup
```bash
curl -fsSL https://bun.sh/install | bash
```

## Configuration and usage
```bash
bun install
bun run src/index.ts
```

## Limitations and trade-offs
- Consolidates runtime, bundler, and package manager into one fast binary, at the cost of verifying Node.js parity on specialized libraries.

## Security and trust
- Blocks untrusted npm lifecycle scripts by default unless explicitly listed in `trustedDependencies`.

## Version notes
- `v1.4.5` released 2026-11-19.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `bun-v1.4.5` & MIT license | GitHub release | 2026-12-01 |
| `ev-002` | Runtime, bundler, package manager docs | bun.sh/docs | 2026-12-01 |
| `ev-003` | Runtime APIs and compatibility | Bun runtime docs | 2026-12-11 |
| `ev-004` | Bundling for browsers and runtimes | Bun bundler docs | 2026-12-11 |

**Unknowns:** Per-addon Node N-API parity must be tested for native dependencies.
