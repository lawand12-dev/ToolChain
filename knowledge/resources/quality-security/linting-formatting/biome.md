---
schema_version: "2.0.0"
id: "tech:biome"
record_revision: 1
kind: "developer_tool"
name: "Biome"
aliases: ["@biomejs/biome"]
summary: "Fast Rust-based formatter and linter for JavaScript, TypeScript, JSX, JSON, and CSS replacing Prettier and ESLint in one binary."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "rust", "linting", "formatting", "typescript", "javascript", "cli-first", "local-first"]
maintainer:
  name: "Biome Core Team"
  type: "community"
  url: "https://biomejs.dev"
external_ids:
  purl: "pkg:npm/%40biomejs/biome"
  github_repo: "biomejs/biome"
links:
  official_site: "https://biomejs.dev"
  documentation: "https://biomejs.dev/guides/getting-started/"
  repository: "https://github.com/biomejs/biome"
  changelog: "https://github.com/biomejs/biome/releases"
  security_advisories: "https://github.com/biomejs/biome/security/advisories"
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Dual-licensed MIT and Apache-2.0."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "TypeScript", "JavaScript", "CSS", "JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Used directly by the ToolChain repository itself."
verification:
  status: "verified"
  last_verified_at: "2026-12-01"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.6.9"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: "2026-11-24"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want sub-100ms formatting and linting across TS/JS/JSON/CSS with a single biome.jsonc config instead of juggling ESLint + Prettier plugins."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your repo relies on specialized custom ESLint framework plugins with no Biome equivalent, or needs Markdown YAML-frontmatter formatting."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Dramatically faster CI and simpler config than ESLint+Prettier, with a smaller third-party plugin ecosystem; exclude frontmatter Markdown files from Biome formatting."
      evidence_ids: ["ev-002"]
relationships: []
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Single static Rust binary with zero arbitrary JS plugin execution during lint runs."
evidence:
  - id: "ev-001"
    claim: "GitHub release @biomejs/biome@2.6.9 published 2026-11-24 under MIT OR Apache-2.0."
    source_url: "https://github.com/biomejs/biome/releases/tag/%40biomejs/biome%402.6.9"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.9"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Biome docs document unified Rust formatter, linter, and import organizer."
    source_url: "https://biomejs.dev/guides/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
unknowns:
  - "Markdown YAML-frontmatter formatting support should remain excluded via biome.jsonc overrides until stabilized."
spec:
  interface: "cli"
  install_methods: ["npm", "pnpm", "homebrew", "cargo"]
  primary_workflows: ["formatting", "linting", "import_sorting"]
  config_files: ["biome.json", "biome.jsonc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Biome

## Overview
Biome is a fast Rust toolchain combining code formatting, linting, and import organization for JavaScript, TypeScript, JSX, JSON, and CSS in a single zero-runtime-dependency binary.

## When to use
- TypeScript monorepos wanting millisecond pre-commit and CI lint/format checks without ESLint+Prettier configuration drift.

## When to avoid
- Codebases requiring niche ESLint plugins that have no native Biome rule yet.

## Installation and setup
```bash
npm install -D @biomejs/biome
npx biome init
```

## Configuration and usage
```bash
npx biome check .
npx biome check --write .
```

## Limitations and trade-offs
- Disable Biome formatting on Markdown files containing YAML frontmatter via `overrides` in `biome.jsonc`.

## Security and trust
- Executes as a self-contained Rust binary without loading arbitrary third-party JS lint plugins.

## Version notes
- `v2.6.9` released 2026-11-24.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `2.6.9` & MIT/Apache-2.0 | GitHub release | 2026-12-01 |
| `ev-002` | Formatter, linter, import sorting | biomejs.dev | 2026-12-01 |

**Unknowns:** Future Markdown frontmatter formatting behavior in upcoming 2.x minors.
