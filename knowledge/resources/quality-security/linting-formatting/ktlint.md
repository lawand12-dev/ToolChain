---
schema_version: "2.0.0"
id: "tech:ktlint"
record_revision: 2
kind: "developer_tool"
name: "ktlint"
aliases: ["pinterest-ktlint"]
summary: "ktlint is a Kotlin linter and formatter that enforces idiomatic style rules and can auto-correct violations from the command line or editor integration."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "formatting", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "Pinterest"
  type: "company"
  url: "https://ktlint.github.io/ktlint/"
external_ids:
  github_repo: "pinterest/ktlint"
links:
  official_site: "https://ktlint.github.io/ktlint/"
  documentation: "https://ktlint.github.io/ktlint/latest/"
  repository: "https://github.com/pinterest/ktlint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/pinterest/ktlint/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Kotlin linter/formatter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Kotlin", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Standard ruleset plus experimental rules; `.editorconfig` drives most settings and `ktlint -F` auto-formats."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-07-27'
    - major: '1'
      status: unknown
      released_at: '2023-09-05'
    - major: '2'
      status: current
      released_at: '2026-12-07'
fit:
  use_when:
    - statement: "A Kotlin codebase wants one tool for linting and formatting enforced identically in editor, CLI, and CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Kotlin codebases, or projects whose style is already fully owned by another formatter without migration budget."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Opinionated, fast feedback with auto-correct, balanced against ruleset churn across ktlint/Kotlin versions."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:eslint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ktlint Kotlin style enforcement with ESLint-style linting in other ecosystems."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gradle"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ktlint integrations page documents Gradle integration options including jlleitschuh/ktlint-gradle."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:maven"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ktlint integrations page includes a Maven integration section for running ktlint with Maven."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "ktlint can rewrite files with --format; review autofix diffs in version control before committing."
evidence:
  - id: "ev-001"
    claim: "ktlint is released on GitHub under the MIT license."
    source_url: "https://github.com/pinterest/ktlint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official ktlint documentation describes standard rules, configuration via .editorconfig, and the CLI flags."
    source_url: "https://ktlint.github.io/ktlint/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official ktlint/ktlint release 2.0.0 confirms latest stable version 2.0.0."
    source_url: "https://github.com/ktlint/ktlint/releases/tag/2.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official ktlint/ktlint releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/ktlint/ktlint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ktlint/ktlint releases page lists versioned releases."
    source_url: "https://github.com/ktlint/ktlint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ktlint integrations documentation lists a Gradle integration, including jlleitschuh/ktlint-gradle, for running ktlint in Gradle builds."
    source_url: "https://ktlint.github.io/ktlint/latest/install/integrations/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ktlint integrations documentation includes a Maven integration section for running ktlint with Maven."
    source_url: "https://ktlint.github.io/ktlint/latest/install/integrations/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable ktlint version was not pinned in this entry; check GitHub releases before pinning."
  - "Standard/experimental rule promotion between ktlint releases can break -D-style strict CI gates on upgrade."
spec:
  interface: "cli"
  install_methods: ["homebrew", "jar_release", "sdkman"]
  primary_workflows: ["linting", "formatting", "autofix", "ci_lint_gate"]
  config_files: [".editorconfig"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# ktlint

## Overview
ktlint is a linter for Kotlin (and Java) code that checks an opinionated standard ruleset covering indentation, import ordering, spacing, and filename/structure conventions. It runs as a CLI or editor/CI check and can automatically correct many violations.

## When to use
- Android/Kotlin services and libraries enforcing one style in local editor, pre-commit, and CI.
- Teams migrating from mixed formatters to a single `.editorconfig`-driven style.

## When to avoid
- Projects needing fully custom corporate style systems with many bespoke rules.
- Mixed-language repos where Kotlin is a tiny slice; scope ktlint to Kotlin paths only.

## Installation and setup
Install ktlint for your platform, for example with Homebrew:

```bash
brew install ktlint
ktlint --version
```

## Configuration and usage
Lint Kotlin sources, then auto-format fixable violations:

```
ktlint "src/**/*.kt"
ktlint -F "src/**/*.kt"
```

Configure style through `.editorconfig` (indentation, max line length) shared with editors.

## Limitations and trade-offs
- Experimental rules can churn between releases; enable them deliberately per project.
- Auto-format rewrites files; run it in a clean tree and review the diff like any refactor.

## Security and trust
- Native binary/JAR only parses source locally; download releases from official channels and pin versions in CI.
- Review ktlint's bulk rewrites before committing, especially on large formatting migrations.

## Version notes
- ktlint versions are tied to Kotlin releases and ruleset changes; check upgrade notes before bumping in CI.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ktlint is released on GitHub under the MIT license. | https://github.com/pinterest/ktlint | 2026-12-11 |
| `ev-002` | Official ktlint documentation describes standard rules, configuration via .editorconfig, and the CLI flags. | https://ktlint.github.io/ktlint/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable ktlint version was not pinned in this entry; check GitHub releases before pinning. Standard/experimental rule promotion between ktlint releases can break -D-style strict CI gates on upgrade.
