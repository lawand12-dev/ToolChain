---
schema_version: "2.0.0"
id: "tech:eslint"
record_revision: 2
kind: "developer_tool"
name: "ESLint"
aliases: ["ESLint linter", "eslint"]
summary: "MIT-licensed pluggable static analyzer and linter for JavaScript and TypeScript that finds problems with configurable rulesets and autofix, integrated into editors and CI pipelines."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "javascript", "typescript", "cli-first", "typed", "ci-cd"]
maintainer:
  name: "ESLint contributors (OpenJS Foundation)"
  type: "foundation"
  url: "https://eslint.org"
external_ids:
  github_repo: "eslint/eslint"
  npm_package: "eslint"
  purl: "pkg:npm/eslint"
  context7_id: "/eslint/eslint"
links:
  official_site: "https://eslint.org"
  documentation: "https://eslint.org/docs/latest"
  repository: "https://github.com/eslint/eslint"
  changelog: "https://github.com/eslint/eslint/releases"
  security_advisories: "https://github.com/eslint/eslint/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project under the OpenJS Foundation ecosystem; free for personal and commercial use."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with frequent releases; v10.16.0 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "10.16.0"
  lts: null
  tracked_majors:
    - major: "10"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "Your JavaScript/TypeScript codebase needs configurable correctness and style rules with editor and CI integration."
      evidence_ids: ["ev-002"]
    - statement: "You want a pluggable rule ecosystem (framework configs, type-aware rules via typescript-eslint) and autofix."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You want one native binary covering many languages; Biome or Ruff fit polyglot repos better."
      evidence_ids: ["ev-003"]
    - statement: "Formatting is your only need; pair ESLint with Prettier or a formatter-config preset instead of rules."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deepest JS/TS rule ecosystem via plugins, traded against Node-runtime startup cost and flat-config migration complexity."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:biome"
    relation: "alternative_to"
    source_version_range: ">=10.0"
    target_version_range: null
    conditions: "Both lint (and Biome also formats) JS/TS; ESLint is the plugin-maximal Node linter, Biome is a single Rust binary doing lint+format."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:prettier"
    relation: "works_with"
    source_version_range: ">=10.0"
    target_version_range: null
    conditions: "ESLint enforces correctness/style rules; Prettier owns formatting, with eslint-config-prettier disabling conflicting rules."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=10.0"
    target_version_range: ">=5.0"
    conditions: "typescript-eslint extends ESLint with type-aware rules over the TypeScript compiler API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: ">=10.0"
    target_version_range: null
    conditions: "The official VS Code ESLint extension surfaces diagnostics and autofixes in the editor, matching CI results."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:escape-string-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:espree
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 6.6
  permissions_required: ["filesystem_read", "filesystem_write"]
  trust_notes: "ESLint loads config and plugins as Node code; pin eslint and plugin versions in the lockfile and review config changes like code, since a rogue plugin runs in CI."
evidence:
  - id: "ev-001"
    claim: "ESLint v10.16.0 is published on GitHub under the MIT license."
    source_url: "https://github.com/eslint/eslint/releases/tag/v10.16.0"
    source_tier: "tier1_official_primary"
    version_scope: "10.16.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation covers using ESLint in projects: core rules, flat configuration, command-line options, formatters, and integrations."
    source_url: "https://eslint.org/docs/latest"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site describes ESLint as the pluggable linting utility for JavaScript and JSX that statically analyzes code and integrates with editors and CI."
    source_url: "https://eslint.org/"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for eslint/eslint lists the versioned release stream including v10.16.0."
    source_url: "https://github.com/eslint/eslint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:eslint: npm registry dependencies of eslint@10.17.0: ajv ^6.14.0 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:eslint: npm registry dependencies of eslint@10.17.0: cross-spawn ^7.0.6 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:eslint: npm registry dependencies of eslint@10.17.0: debug ^4.3.2 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:escape-string-regexp for tech:eslint: npm registry dependencies of eslint@10.17.0: escape-string-regexp ^4.0.0 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:espree for tech:eslint: npm registry dependencies of eslint@10.17.0: espree ^11.2.0 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for tech:eslint: npm registry dependencies of eslint@10.17.0: fast-deep-equal ^3.1.3 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:ignore for tech:eslint: npm registry dependencies of eslint@10.17.0: ignore ^5.2.0 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:eslint: npm registry dependencies of eslint@10.17.0: minimatch ^11.0.5 (source: https://registry.npmjs.org/eslint).'
    source_url: https://registry.npmjs.org/eslint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact migration steps from ESLint 9 flat config to v10 defaults for a given plugin set should be checked against the official v10 migration guide at upgrade time."
spec:
  interface: "cli"
  install_methods: ["npm", "npx", "pnpm", "yarn"]
  primary_workflows: ["code_linting", "autofix", "editor_diagnostics", "ci_quality_gates"]
  config_files: ["eslint.config.js", "eslint.config.mjs", "eslint.config.ts"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# ESLint

## Overview
ESLint is the MIT-licensed pluggable linter for JavaScript and TypeScript. It statically analyzes code against configurable rule sets — correctness, style, and framework-specific rules contributed by a large plugin ecosystem — with autofix for mechanical violations. Configuration uses the flat `eslint.config.*` format composing presets and per-file blocks; editors (VS Code) and CI run the same engine, and `typescript-eslint` adds type-aware rules powered by the TypeScript compiler.

## When to use
- JavaScript/TypeScript codebases standardizing on rule-based lint gates in editor and CI.
- Frameworks ecosystems (React, Vue, Node) whose official configs/plugins encode community best practices.
- Type-aware lint rules (floating promises, unsafe any flows) via typescript-eslint.

## When to avoid
- Polyglot monorepos wanting a single fast binary for many languages (Biome/Ruff territory).
- Formatting-only needs: delegate formatting to Prettier and keep ESLint to non-formatting rules.

## Installation and setup
Install the pinned release as a dev dependency:

```bash
npm install -D eslint@10.16.0
npx eslint --version
```

## Configuration and usage
Flat config in `eslint.config.mjs`:

```js
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    files: ["src/**/*.ts"],
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
    },
  },
];
```

```bash
npx eslint .                 # lint the project
npx eslint . --fix           # apply autofixes
npx eslint -f json .         # machine-readable CI output
```

## Limitations and trade-offs
- Node-plugin architecture is slower to cold-start than native binaries on huge repos.
- Plugin and config churn across majors (legacy `.eslintrc` → flat config → v10) requires deliberate migration.
- Type-aware rules need a typed project setup and increase lint latency.

## Security and trust
- ESLint config and plugins execute as Node code in CI; pin versions in the lockfile and review new plugins like dependencies with install scripts.
- `--fix` rewrites files; run it on clean trees and review diffs rather than blindly in automation.

## Version notes
- `v10.16.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT).
- Flat config is the supported configuration system; legacy eslintrc projects should migrate when adopting v10.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v10.16.0` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Rules, flat config, CLI, integrations | eslint.org/docs/latest | 2026-12-11 |
| `ev-003` | Pluggable linter positioning; editor/CI integration | eslint.org | 2026-12-11 |
| `ev-004` | Release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Exact migration steps from ESLint 9 flat config to v10 for a given plugin set should be checked against the official v10 migration guide at upgrade time.
