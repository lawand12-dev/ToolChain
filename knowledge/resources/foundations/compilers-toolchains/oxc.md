---
schema_version: 2.0.0
id: tech:oxc
record_revision: 1
kind: runtime_toolchain
name: Oxc
aliases:
  - Oxidation Compiler
summary: Rust-based JavaScript and TypeScript compiler toolchain providing a high-speed parser, linter (oxlint), transformer, resolver, and minifier.
primary_category: foundations
subcategory: compilers-toolchains
tags:
  - open-source
  - compiler
  - rust
  - typescript
  - javascript
  - linting
  - cli-first
  - local-first
maintainer:
  name: VoidZero Inc. & Oxc Contributors
  type: company
  url: https://oxc.rs
external_ids:
  crates_crate: oxc
  github_repo: oxc-project/oxc
  npm_package: oxlint
  purl: pkg:npm/oxlint
  pypi_package: oxlint
  context7_id: /oxc-project/oxc
links:
  official_site: https://oxc.rs
  documentation: https://oxc.rs/docs/guide/introduction.html
  repository: https://github.com/oxc-project/oxc
  changelog: https://github.com/oxc-project/oxc/releases
  pricing: null
  security_advisories: https://github.com/oxc-project/oxc/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source compiler crates and npm CLI packages.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - wasm
languages:
  - Rust
  - JavaScript
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Powers Rolldown inside Vite and ships standalone oxlint and Rust parser crates.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 1.96.0
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2025-06-10"}]
fit:
  use_when:
    - statement: You want an ultra-fast ESLint-compatible linter (`oxlint`) or Rust JS/TS parser/transformer for large monorepos.
      evidence_ids:
        - ev-002
    - statement: You are building custom JS/TS static analysis or bundler infrastructure in Rust (such as Rolldown/Vite).
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need one unified formatter and linter across JSON, CSS, and TS today without extra tools (Biome covers formatting and linting together).
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Type-aware lint rules and custom JS plugin parity with legacy ESLint ecosystems remain narrower than full ESLint.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:vite
    relation: integrates_with
    source_version_range: null
    target_version_range: ">=8"
    conditions: Oxc parser and transformer underpin Rolldown in modern Vite.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:biome
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: oxlint focuses on fast JS/TS linting while Biome combines linting and formatting.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:typescript
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Oxc parsers and linters analyze TypeScript and JavaScript source files.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - filesystem_read
  trust_notes: Runs locally via native Rust binaries distributed through npm or Cargo.
evidence:
  - id: ev-001
    claim: Oxc is MIT licensed with oxlint v1.96.0 published on GitHub and npm.
    source_url: https://github.com/oxc-project/oxc/releases
    source_tier: tier1_official_primary
    version_scope: 1.96.0
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official Oxc documentation covers parser, linter (oxlint), transformer, resolver, and minifier crates.
    source_url: https://oxc.rs/docs/guide/introduction.html
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official site for Oxc describes the product, its features, and intended use.
    source_url: https://oxc.rs
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for Oxc contains source code, README, and project documentation.
    source_url: https://github.com/oxc-project/oxc
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/oxlint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Full formatter stabilization timelines across CSS and Markdown are still evolving upstream.
spec:
  role: compiler
  target_languages:
    - JavaScript
    - TypeScript
    - JSX
  install_methods:
    - npm install -D oxlint
    - cargo add oxc
  native_targets:
    - linux-x64
    - linux-arm64
    - darwin-arm64
    - win32-x64
---

# Oxc

## Overview
Oxc (Oxidation Compiler) is a modular suite of JavaScript and TypeScript compiler tools written in Rust, including a spec-compliant parser, `oxlint`, module resolver, AST transformer, and minifier.

## When to use
- Running sub-second lint checks across huge TypeScript monorepos in CI before slower type-checked steps.
- Embedding a fast JS/TS parser, resolver, or AST transformer inside Rust tooling.

## When to avoid
- Projects requiring niche legacy ESLint custom plugins with deep TypeScript type-checker hooks not yet ported to oxlint.

## Installation and setup
```bash
npm install -D oxlint
```

## Configuration and usage
```bash
npx oxlint --deny warnings src/
```

## Limitations and trade-offs
- Focuses on JS/TS toolchain primitives; pair with a dedicated formatter if you need unified JSON/CSS/Markdown formatting.

## Security and trust
- Local static analysis binary; does not execute user application code during parsing or linting.

## Version notes
- `oxlint 1.96.0` (verified 2026-12-01): active 1.x production release series.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `oxlint 1.96.0` | GitHub Releases | 2026-12-01 |
| `ev-002` | Oxc architecture and tool modules | Official Oxc docs | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Full formatter stabilization timelines across CSS and Markdown are still evolving upstream.
