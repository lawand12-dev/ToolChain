---
schema_version: "2.0.0"
id: "tech:biome"
record_revision: 2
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
  context7_id: "/biomejs/biome"
  npm_package: "@biomejs/biome"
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
  last_verified_at: "2026-12-11"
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
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Biome formats and lints TypeScript and JavaScript codebases with one binary."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:oxc"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Biome and Oxc are both Rust-based JavaScript toolchain projects covering lint and format workflows."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Biome checks run as a CI step in GitHub Actions pull-request pipelines."
    status: "verified"
    evidence_ids:
      - "ev-002"

security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Single static Rust binary with zero arbitrary JS plugin execution during lint runs."
lock_in:
  level: "low"
  self_hostable: true
  self_host_complexity: "single_binary"
  local_dev_parity: "full"
ecosystem_health:
  maintainer_bus_factor: "small_team"
  governance_model: "community"
  release_cadence: "monthly"
capabilities:
  - slug: "unified-linter"
    name: "Rust JS/TS/JSX/CSS linter"
    docs_url: "https://biomejs.dev/linter/"
    can_replace:
      - "tech:eslint"
    summary: "Fast static linting for JS/TS without JS plugin chains."
    evidence_id: "ev-004"
  - slug: "unified-formatter"
    name: "Rust JS/TS/JSON/CSS formatter"
    docs_url: "https://biomejs.dev/formatter/"
    can_replace:
      - "tech:prettier"
    summary: "Prettier-compatible formatting in the same binary as linting."
    evidence_id: "ev-002"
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
  - id: "ev-003"
    claim: "Official Biome CLI reference documents biome commands and flags for check, format, lint, and init."
    source_url: "https://biomejs.dev/reference/cli/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Biome linter documentation describes lint rules and how Biome analyzes JavaScript and TypeScript code."
    source_url: "https://biomejs.dev/linter/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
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
| `ev-003` | CLI commands and flags reference | Biome CLI reference | 2026-12-11 |
| `ev-004` | Lint rules documentation | Biome linter docs | 2026-12-11 |

**Unknowns:** Future Markdown frontmatter formatting behavior in upcoming 2.x minors.
