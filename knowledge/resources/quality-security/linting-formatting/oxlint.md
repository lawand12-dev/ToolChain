---
schema_version: "2.0.0"
id: "tech:oxlint"
record_revision: 2
kind: "developer_tool"
name: "Oxlint"
aliases: ["oxc-linter", "oxlint"]
summary: "Oxlint is the Oxc project's fast Rust-based JavaScript/TypeScript linter with ESLint-compatible rules and configuration, designed for large codebases and editor use."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "rust", "javascript", "typescript", "linting", "cli-first", "local-first"]
maintainer:
  name: "Oxc Contributors"
  type: "community"
  url: "https://oxc.rs"
external_ids:
  github_repo: "oxc-project/oxc"
links:
  official_site: "https://oxc.rs"
  documentation: "https://oxc.rs/docs/guide/usage/linter/quickstart"
  repository: https://github.com/oxc-project/oxc
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Rust linter (part of Oxc)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Part of the Oxc (JavaScript Oxidation Compiler) project alongside the parser/minifier; rules are ESLint-inspired."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.97.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "A JS/TS codebase wants very fast linting with ESLint-style rules and can adopt Oxlint alongside or instead of ESLint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need the full ESLint plugin ecosystem today, a formatter (Oxlint does not format), or TypeScript type-aware rules."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Orders-of-magnitude faster than ESLint on large repos, balanced against a smaller rule/plugin surface than mature ESLint setups."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:biome"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Oxlint's lint-only approach with Biome's combined formatter+linter."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Oxlint lints JavaScript and TypeScript sources."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:eslint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both lint JavaScript and TypeScript; Oxlint focuses on fast Rust-based linting while ESLint runs JavaScript with a plugin ecosystem."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Native Rust binary parses code without executing project plugins by default; review --fix diffs."
evidence:
  - id: "ev-001"
    claim: "Oxc, including Oxlint, is free open-source software licensed under the MIT License."
    source_url: "https://github.com/oxc-project/oxc/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Oxlint quickstart documents installing oxlint as a dev dependency and running it on a project."
    source_url: "https://oxc.rs/docs/guide/usage/linter/quickstart"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 1.97.0 confirmed via npm registry dist-tag latest for oxlint = 1.97.0 (official oxc-project/oxc GitHub release oxlint_v1.97.0 agrees). (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/oxlint/latest
    source_tier: tier1_official_primary
    version_scope: "1.97.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Latest stable version 1.97.0 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12)."
    source_url: https://www.npmjs.com/package/oxlint
    source_tier: tier1_official_primary
    version_scope: "1.97.0"
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official oxc-project/oxc release oxlint_v1.97.0 publishes Oxlint 1.97.0."
    source_url: "https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.97.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.97.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Oxlint version was not pinned in this entry; check oxc releases before pinning."
  - "Type-aware linting availability and rule parity with ESLint plugins change quickly and need per-version checks."
spec:
  interface: "cli"
  install_methods: ["npm", "pnpm", "yarn", "bun"]
  primary_workflows: ["linting", "autofix", "ci_lint_gate"]
  config_files: [".oxlintrc.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Oxlint

## Overview
Oxlint is the linter of the Oxc project, a Rust-based JavaScript toolchain. It aims for ESLint-compatible rules and configuration semantics at native speed, covering correctness rules for JS/TS/JSX without loading a Node plugin runtime.

## When to use
- Large JS/TS monorepos where ESLint runtime dominates editor/CI time and core rules suffice.
- Teams evaluating Oxc incrementally: Oxlint for linting while keeping existing formatters.

## When to avoid
- Workloads depending on arbitrary ESLint plugins or type-aware rules not yet implemented upstream.
- Formatting needs; pair Oxlint with Biome or Prettier for formatting.

## Installation and setup
Install Oxlint as a dev dependency:

```bash
npm install --save-dev oxlint
npx oxlint --version
```

## Configuration and usage
Configure categories/rules in `.oxlintrc.json` and run the linter:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "categories": { "correctness": "error" },
  "rules": { "eqeqeq": "error" }
}
```

```bash
npx oxlint .
```

## Limitations and trade-offs
- Rule coverage trails the full ESLint ecosystem; verify each required plugin rule has a native equivalent.
- No formatter is included, so expect a second tool unless you already have one.

## Security and trust
- Native binary analysis avoids executing JS lint plugins from the analysed repo.
- Review autofix changes (`--fix`) in diffs before committing.

## Version notes
- Not pinned here; Oxlint releases move quickly, so pin an exact version in package.json.
- Latest stable version is not pinned in this entry (`latest_stable: "1.97.0"`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Oxc, including Oxlint, is free open-source software licensed under the MIT License. | https://github.com/oxc-project/oxc/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Oxlint quickstart documents installing oxlint as a dev dependency and running it on a project. | https://oxc.rs/docs/guide/usage/linter/quickstart | 2026-12-11 |

**Unknowns:** Exact latest stable Oxlint version was not pinned in this entry; check oxc releases before pinning. Type-aware linting availability and rule parity with ESLint plugins change quickly and need per-version checks.
