---
schema_version: "2.0.0"
id: "tech:swiftlint"
record_revision: 2
kind: "developer_tool"
name: "SwiftLint"
aliases: []
summary: "SwiftLint is a Swift linter that enforces configurable style and convention rules over Swift source in editors and CI, failing builds on violations before review."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "cli-first", "ci-cd", "local-first"]
maintainer: {name: "SwiftLint contributors", type: "community", url: "https://github.com/realm/SwiftLint"}
external_ids:
  github_repo: "realm/SwiftLint"
links:
  official_site: "https://realm.github.io/SwiftLint/"
  documentation: "https://realm.github.io/SwiftLint/rules/"
  repository: "https://github.com/realm/SwiftLint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/realm/SwiftLint/security/advisories"
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source Swift linter distributed via Homebrew, Mint, SwiftPM, and Docker.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos"]
languages: ["Swift"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rule-based linter with included rules, opt-in rules, and custom regex rules configured in .swiftlint.yml; --strict promotes warnings to errors in CI."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.65.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2015-05-18"
fit:
  use_when:
    - statement: "Swift and SwiftUI codebases that want style/convention violations as failing CI/editor diagnostics instead of review comments."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Projects whose main need is mechanical formatting (use a formatter) or non-Swift languages; SwiftLint does not format code or parse other languages."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Hundreds of configurable rules and baseline support, at the cost of tuning rule severities per target and absorbing large first-run findings on legacy code."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:swift", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "SwiftLint lints Swift source for the Swift toolchain and Apple-platform targets it is configured over.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:swiftui", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "SwiftUI codebases lint SwiftUI view code with SwiftLint rules alongside compiler diagnostics in Xcode/CI.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:swiftformat"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "SwiftLint enforces Swift style and convention rules while SwiftFormat primarily reformats Swift code; both operate on Swift source in lint/format pipelines."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "SwiftLint statically analyses Swift source locally without executing project code; review .swiftlint.yml and any custom-rule regexes, and pin the version in CI."
evidence:
  - {id: "ev-001", claim: "SwiftLint is released on GitHub under the MIT license.", source_url: "https://github.com/realm/SwiftLint", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official SwiftLint documentation describes its rules, .swiftlint.yml configuration, and CI/editor usage.", source_url: "https://realm.github.io/SwiftLint/rules/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official realm/SwiftLint GitHub release 0.65.1 confirms latest stable version 0.65.1.", source_url: "https://github.com/realm/SwiftLint/releases/tag/0.65.1", source_tier: "tier1_official_primary", version_scope: "0.65.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official realm/SwiftLint GitHub releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/realm/SwiftLint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SwiftFormat repository describes SwiftFormat as a code library and command-line tool for reformatting Swift code on macOS, Linux or Windows."
    source_url: "https://github.com/nicklockwood/SwiftFormat"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable SwiftLint version was not pinned in this entry; check GitHub releases before pinning."
  - "Rule set and severities change between releases; diff findings on upgrade and keep the config in review."
spec:
  interface: "cli"
  install_methods: ["homebrew", "mint", "swift_package_manager", "docker"]
  primary_workflows: ["swift_linting", "ci_lint_gate"]
  config_files: [".swiftlint.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# SwiftLint

## Overview
SwiftLint is a static analysis tool for Swift source. It applies a large set of built-in style and convention rules (naming, nesting, cyclomatic complexity, force unwraps, unused imports, and more), plus opt-in and custom regex rules, configured per project in `.swiftlint.yml`. It runs as a CLI in CI, as an Xcode build-phase script, and in editors, with a `--strict` mode that fails on warnings and a baseline mechanism for legacy code.

## When to use
- Swift and SwiftUI codebases that want style/convention violations as failing CI/editor diagnostics instead of review comments.
- Swift/SwiftUI teams standardising style across apps and packages, and CI pipelines gating pull requests on lint findings.

## When to avoid
- Projects whose main need is mechanical formatting (use a formatter) or non-Swift languages; SwiftLint does not format code or parse other languages.
- Repositories needing code rewriting/formatting rather than violation reporting, and mixed-language monorepos where one tool must cover every language.

## Installation and setup
Install SwiftLint pinned (Homebrew on macOS/Linux, or Mint for version-pinned installs):

```bash
brew install swiftlint
swiftlint lint --strict   # CI gate: exit non-zero on any violation
```

Commit `.swiftlint.yml` with the repo so local, Xcode, and CI runs use identical rules; adopt a baseline file for legacy code instead of disabling rules wholesale.

## Configuration and usage
Start from included rules and opt in deliberately (per official config docs):

```text
included:
  - opt_in_rules  # example keys per pinned SwiftLint version; verify in docs
line_length:
  warning: 140
  ignores_comments: true
```

Keep `included`/`excluded` paths explicit per target, and review upgraded findings like compiler warnings after each SwiftLint bump.

## Limitations and trade-offs
- Hundreds of configurable rules and baseline support, at the cost of tuning rule severities per target and absorbing large first-run findings on legacy code.
- Rule behaviour tracks Swift compiler/language evolution, so findings can shift when both Swift and SwiftLint are upgraded together.

## Security and trust
- SwiftLint statically analyses Swift source locally without executing project code; review .swiftlint.yml and any custom-rule regexes, and pin the version in CI.
- SwiftLint only reads Swift source and config locally; the trust surface is the config and any shell build-phase scripts that invoke it.

## Version notes
- SwiftLint releases frequently alongside Swift evolution; pin the version (Mintfile, CI image, or mise) and re-run with --strict on upgrade to surface new rules before merging.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SwiftLint is released on GitHub under the MIT license. | https://github.com/realm/SwiftLint | 2026-12-11 |
| `ev-002` | Official SwiftLint documentation describes its rules, .swiftlint.yml configuration, and CI/editor usage. | https://realm.github.io/SwiftLint/rules/ | 2026-12-11 |

**Unknowns:** Exact latest stable SwiftLint version was not pinned in this entry; check GitHub releases before pinning. Rule set and severities change between releases; diff findings on upgrade and keep the config in review.
