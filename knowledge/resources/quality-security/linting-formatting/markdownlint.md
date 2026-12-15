---
schema_version: "2.0.0"
id: "tech:markdownlint"
record_revision: 2
kind: "developer_tool"
name: "markdownlint-cli2"
aliases: ["markdownlint-cli"]
summary: "markdownlint-cli2 is a CLI wrapper around the markdownlint ruleset that lints Markdown files with project configuration and glob-based file selection."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "javascript", "markdown", "linting", "cli-first", "local-first", "ci-cd"]
maintainer:
  name: "David Anson"
  type: "individual"
external_ids:
  github_repo: "DavidAnson/markdownlint-cli2"
links:
  official_site: null
  documentation: "https://github.com/DavidAnson/markdownlint-cli2/blob/HEAD/README.md"
  repository: "https://github.com/DavidAnson/markdownlint-cli2"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/DavidAnson/markdownlint-cli2/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Node.js CLI."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Config via `.markdownlint-cli2.jsonc`/YAML or `.markdownlint.jsonc`; globs control which files are linted."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.24.2"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "A docs-heavy repo wants consistent Markdown style (headings, lists, line length) enforced in CI with one config file."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a Markdown formatter/renderer (use Prettier/Markdown tooling), or docs are generated and should not be linted."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Configurable rules and globs keep docs repos clean, balanced against rule-tuning noise in large legacy doc trees."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:prettier"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare markdownlint checks with Prettier formatting for Markdown files."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:eslint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are configurable linters for CI; markdownlint checks Markdown files while ESLint checks JavaScript and TypeScript."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "markdownlint-cli2 runs as a Node.js CLI installed through npm."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "markdownlint-cli2 reads Markdown and config locally; custom rules/config code you load executes locally."
evidence:
  - id: "ev-001"
    claim: "markdownlint-cli2 is released on GitHub under the MIT license."
    source_url: "https://github.com/DavidAnson/markdownlint-cli2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The markdownlint-cli2 repository documentation describes config files, globs, and running markdownlint-cli2 over Markdown."
    source_url: "https://github.com/DavidAnson/markdownlint-cli2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 0.24.2 confirmed via npm registry markdownlint-cli2 latest = 0.24.2 (DavidAnson/markdownlint-cli2 packaging channel). (accessed 2026-12-12)."
    source_url: https://www.npmjs.com/package/markdownlint-cli2
    source_tier: tier1_official_primary
    version_scope: "0.24.2"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable markdownlint-cli2 version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Exact rule defaults change between markdownlint releases; pin the tool and review new-rule failures on upgrade."
spec:
  interface: "cli"
  install_methods: ["npm", "npx", "docker"]
  primary_workflows: ["markdown_linting", "ci_lint_gate"]
  config_files: [".markdownlint-cli2.jsonc", ".markdownlint-cli2.yaml", ".markdownlint.jsonc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# markdownlint-cli2

## Overview
markdownlint-cli2 wraps the markdownlint rule engine (MD001-MD0xx style/structure rules) in a CLI that resolves config files (`.markdownlint-cli2.jsonc`, YAML, or `.markdownlint.jsonc`), expands globs, reports violations with locations, and exits non-zero for CI gating.

## When to use
- Documentation repositories gating heading/list/code-fence consistency in pull requests.
- Teams standardising Markdown across many repos with a shared config fragment.

## When to avoid
- Generated Markdown (API docs, changelogs) where lint noise outweighs value; exclude globs instead.
- Needing prose quality/grammar checking; markdownlint checks structure and style, not writing quality.

## Installation and setup
Install markdownlint-cli2 as a project dev dependency:

```bash
npm install --save-dev markdownlint-cli2
npx markdownlint-cli2 --version
```

## Configuration and usage
Lint all Markdown files matched by a glob:

```
npx markdownlint-cli2 "**/*.md" "!node_modules"
```

Configure rules in `.markdownlint-cli2.jsonc`, for example `{ "config": { "default": true, "MD013": false } }`.

## Limitations and trade-offs
- First runs on legacy doc trees surface many findings; scope globs and relax rules per directory.
- Some fixes are manual: markdownlint reports structure problems it cannot safely auto-correct.

## Security and trust
- Linting is read-only over Markdown/config; the risk surface is loaded custom rules and project scripts.
- Keep the CLI version pinned in devDependencies so rule changes arrive via reviewed upgrades.

## Version notes
- markdownlint rules evolve between releases; pin markdownlint-cli2 and re-baseline when upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | markdownlint-cli2 is released on GitHub under the MIT license. | https://github.com/DavidAnson/markdownlint-cli2 | 2026-12-11 |
| `ev-002` | The markdownlint-cli2 repository documentation describes config files, globs, and running markdownlint-cli2 over Markdown. | https://github.com/DavidAnson/markdownlint-cli2 | 2026-12-11 |

**Unknowns:** Exact latest stable markdownlint-cli2 version was not pinned in this entry; check npm/GitHub releases before pinning. Exact rule defaults change between markdownlint releases; pin the tool and review new-rule failures on upgrade.
