---
schema_version: "2.0.0"
id: "tech:prettier"
record_revision: 3
kind: "developer_tool"
name: "Prettier"
aliases: ["prettier"]
summary: "Prettier is an opinionated code formatter for JavaScript, TypeScript, JSON, CSS, HTML, Markdown, and YAML that enforces a consistent style automatically."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "formatting", "javascript", "typescript", "markdown", "cli-first"]
maintainer:
  name: "Prettier Team"
  type: "community"
  url: "https://prettier.io"
external_ids:
  github_repo: "prettier/prettier"
  purl: "pkg:npm/prettier"
  npm_package: "prettier"
  context7_id: "/prettier/prettier"
links:
  official_site: "https://prettier.io"
  documentation: "https://prettier.io/docs/"
  repository: "https://github.com/prettier/prettier"
  changelog: "https://github.com/prettier/prettier/releases"
  security_advisories: "https://github.com/prettier/prettier/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source formatter; no vendor fees for local or CI use."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with regular minor releases; 3.10.2 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.10.2"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want automatic, opinionated formatting across JS/TS/JSON/CSS/HTML/Markdown/YAML with editor and CI (pre-commit/`--check`) integration."
      evidence_ids: ["ev-002"]
    - statement: "Your team wants to end style debates by adopting defaults and formatting on save plus a CI check gate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need lint-rule diagnostics beyond formatting (correctness rules belong to ESLint and similar linters forwarding to Prettier for style)."
      evidence_ids: ["ev-002"]
    - statement: "Your language toolchain already ships a canonical formatter (for example Rustfmt, gofmt, Ruff format) and a second formatter creates churn."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Opinionated defaults eliminate configuration bikeshedding, at the cost of occasional whole-file reformats on version upgrades and less style control."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:biome"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Both format JS/TS/CSS/JSON chains; Prettier is the mature formatter-only tool, Biome additionally lints and organizes imports in one Rust binary."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: ">=5.0"
    conditions: "Prettier formats TypeScript source (including TSX) via its built-in TypeScript parser support in editors, hooks, and CI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:eslint"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prettier formatting pairs with ESLint linting in JavaScript and TypeScript projects, commonly via eslint-config-prettier."
    status: "verified"
    evidence_ids: ["ev-002", "ev-003"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 6
  permissions_required: ["workspace_read_write", "outbound_network"]
  trust_notes: "Prettier plugins execute arbitrary code at format time; install only trusted plugins and pin versions, especially in CI with repository write access."
evidence:
  - id: "ev-001"
    claim: "Prettier 3.10.2 is published by the Prettier project on GitHub under the MIT License."
    source_url: "https://github.com/prettier/prettier/releases/tag/3.10.2"
    source_tier: "tier1_official_primary"
    version_scope: "3.10.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Prettier documentation describes an opinionated code formatter supporting JavaScript, TypeScript, JSON, CSS, HTML, Markdown, and YAML."
    source_url: "https://prettier.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official ESLint site describes ESLint as a pluggable JavaScript linter for finding and fixing problems in code."
    source_url: "https://eslint.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Language-specific plugin coverage (for example TOML, SQL dialects) depends on third-party plugins whose maturity varies; verify per file type before gating CI on it."
spec:
  interface: "cli"
  install_methods:
    - "npm install -D prettier@3.10.2"
    - "npx prettier (ephemeral)"
    - "editor extensions calling the local install"
  primary_workflows:
    - "format_on_save"
    - "ci_check_gate"
    - "pre_commit_formatting"
  config_files:
    - ".prettierrc"
    - ".prettierrc.json"
    - "prettier.config.js"
    - ".prettierignore"
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Prettier

## Overview
Prettier is an opinionated, MIT-licensed code formatter. Instead of exposing dozens of style knobs, it parses your code and prints it back in a canonical style (line width, indentation, quotes, semicolons) for JavaScript, TypeScript, JSON, CSS/SCSS/Less, HTML, Vue/Angular templates, Markdown, and YAML. Teams run it on save, in pre-commit hooks, and as a CI `--check` gate.

## When to use
- JavaScript/TypeScript web projects that want zero style debates and consistent formatting across contributors and editors.
- Polyglot repos where one formatter covering JSON/Markdown/YAML alongside code reduces tool sprawl.

## When to avoid
- As a linter: Prettier checks style, not correctness; pair it with ESLint (or Biome) for rules and let Prettier own formatting only.
- Codebases in languages with canonical formatters (Rust, Go, Python) where a second formatter fights the native one.

## Installation and setup
```bash
npm install -D prettier@3.10.2
npx prettier --write .
```

## Configuration and usage
Minimal explicit config (defaults are otherwise opinionated):

```jsonc
// .prettierrc.json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2
}
```

CI gate:

```bash
npx prettier --check "**/*.{js,ts,tsx,json,md,yml}"
```

## Limitations and trade-offs
- Minor-version upgrades occasionally reformat whole files (new defaults or printer fixes); upgrade deliberately and land a dedicated formatting commit.
- Limited configurability is the point, but teams needing exotic styles (unusual line widths, quote policies per file) hit ceilings quickly.
- Markdown/YAML formatting can reflow content in ways that surprise docs authors; exclude generated files via `.prettierignore`.

## Security and trust
- Plugins run with full local privileges during formatting; audit plugins before enabling them in CI with write tokens.
- Formatting untrusted code is safe to run locally, but generated output should still go through your normal review/tests.

## Version notes
- `3.10.2` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-03).
- GitHub release tags have no `v` prefix for Prettier (`3.10.2`); npm pin is `prettier@3.10.2`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `3.10.2` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Opinionated formatting across JS/TS and data formats | prettier.io/docs | 2026-12-11 |

**Unknowns:** Third-party plugin coverage and quality for niche file types vary and are out of scope for this record.
