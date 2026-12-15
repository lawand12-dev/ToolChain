---
schema_version: "2.0.0"
id: "tech:swiftformat"
record_revision: 2
kind: "developer_tool"
name: "SwiftFormat"
aliases: []
summary: "SwiftFormat is an opinionated Swift code formatter that rewrites source to a consistent style from a CLI, editor integrations, and CI format checks."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "formatting", "cli-first", "ci-cd", "local-first"]
maintainer: {name: "Nick Lockwood", type: "individual", url: "https://github.com/nicklockwood"}
external_ids:
  github_repo: "nicklockwood/SwiftFormat"
links:
  official_site: null
  documentation: "https://github.com/nicklockwood/SwiftFormat/blob/HEAD/README.md"
  repository: "https://github.com/nicklockwood/SwiftFormat"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/nicklockwood/SwiftFormat/security/advisories"
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source Swift formatter distributed via Homebrew, Mint, SwiftPM, and release binaries.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos"]
languages: ["Swift"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rule-based formatter: named formatting rules (indent, wrap, imports, redundant syntax) applied to Swift source, configurable via CLI flags or a .swiftformat file."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.64.8"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-11-19"
fit:
  use_when:
    - statement: "Swift projects wanting automatic, deterministic formatting (indentation, wrapping, import organisation) enforced by a CI --lint check."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Codebases that need a linter's semantic/style diagnostics rather than formatting, or teams that want to preserve hand-tuned layout in every construct."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad rule coverage and editor/CI parity, at the cost of a large first-run rewrite and accepting SwiftFormat's choices where rules conflict with local habits."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:swift", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "SwiftFormat formats Swift source parsed against the Swift toolchain versions it targets.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:prettier", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare SwiftFormat's Swift-native rule formatter with Prettier's multi-language formatter if a monorepo wants one formatting tool.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:swiftlint", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "SwiftFormat formats Swift code while SwiftLint lints it, so teams pair or choose between them for style enforcement.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "SwiftFormat rewrites Swift files locally; review the first full-format diff like a code change, pin the version in CI, and treat .swiftformat as reviewed code."
evidence:
  - {id: "ev-001", claim: "SwiftFormat is released on GitHub under the MIT license.", source_url: "https://github.com/nicklockwood/SwiftFormat", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official SwiftFormat documentation describes its formatting rules, CLI options, and .swiftformat configuration file.", source_url: "https://github.com/nicklockwood/SwiftFormat", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official nicklockwood/SwiftFormat release 0.64.8 confirms latest stable version 0.64.8.","source_url":"https://github.com/nicklockwood/SwiftFormat/releases/tag/0.64.8","source_tier":"tier1_official_primary","version_scope":"0.64.8","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official nicklockwood/SwiftFormat releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/nicklockwood/SwiftFormat/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable SwiftFormat version was not pinned in this entry; check GitHub releases before pinning."
  - "Rule names and defaults evolve between releases; verify flags for the pinned version."
spec:
  interface: "cli"
  install_methods: ["homebrew", "mint", "swift_package_manager", "binary_release"]
  primary_workflows: ["swift_formatting", "ci_format_check"]
  config_files: [".swiftformat"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# SwiftFormat

## Overview
SwiftFormat is a code formatter for Swift. It parses source and applies a large catalogue of named rules covering indentation, line wrapping, spacing, import sorting/grouping, and redundant-syntax removal, driven from the CLI, editor integrations, Xcode build phases, and SwiftPM plugins. A `--lint` mode fails CI when files would change, and a `.swiftformat` file pins options per repository.

## When to use
- Swift projects wanting automatic, deterministic formatting (indentation, wrapping, import organisation) enforced by a CI --lint check.
- Swift apps/packages adopting automated formatting to end style churn in review, enforced identically on every machine.

## When to avoid
- Codebases that need a linter's semantic/style diagnostics rather than formatting, or teams that want to preserve hand-tuned layout in every construct.
- Teams needing diagnostic lint rules (unused code, complexity) — pair SwiftFormat with a linter instead of expecting format rules to report them.

## Installation and setup
Install SwiftFormat pinned and run a check before the first rewrite:

```bash
brew install swiftformat
swiftformat . --lint   # CI gate: non-zero exit if files would change
swiftformat .          # rewrite files in place
```

Land the first full-format pass as its own commit, then enable the `--lint` check in CI so unformatted code fails review.

## Configuration and usage
Pin the non-obvious choices in a `.swiftformat` file at the repo root:

```text
--indent 4
--wrap 120
--enable redundantSelf
# rule/option names per pinned SwiftFormat version; verify in its README
```

Exclude generated code explicitly rather than fighting individual rules; keep the file in review like any other config.

## Limitations and trade-offs
- Broad rule coverage and editor/CI parity, at the cost of a large first-run rewrite and accepting SwiftFormat's choices where rules conflict with local habits.
- Some constructs (long chains, multiline literals) cannot satisfy every rule simultaneously; SwiftFormat's rule ordering resolves most cases but edge layouts may need `// swiftformat:disable` used sparingly.

## Security and trust
- SwiftFormat rewrites Swift files locally; review the first full-format diff like a code change, pin the version in CI, and treat .swiftformat as reviewed code.
- SwiftFormat only parses and rewrites Swift source locally and executes no project code; pin versions because formatter upgrades produce repo-wide diffs.

## Version notes
- SwiftFormat tracks new Swift language features quickly; pin the version and diff a representative sample after upgrading, since new rules can restyle untouched files.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SwiftFormat is released on GitHub under the MIT license. | https://github.com/nicklockwood/SwiftFormat | 2026-12-11 |
| `ev-002` | Official SwiftFormat documentation describes its formatting rules, CLI options, and .swiftformat configuration file. | https://github.com/nicklockwood/SwiftFormat | 2026-12-11 |

**Unknowns:** Exact latest stable SwiftFormat version was not pinned in this entry; check GitHub releases before pinning. Rule names and defaults evolve between releases; verify flags for the pinned version.
