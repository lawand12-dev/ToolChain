---
schema_version: "2.0.0"
id: "tech:revive"
record_revision: 2
kind: "developer_tool"
name: "revive (Go linter)"
aliases: []
summary: "revive is a fast, configurable Go linter that checks Go source against selectable rules (naming, errors, exports) standalone or through golangci-lint."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "go", "linting", "cli-first", "ci-cd", "local-first", "code-review"]
maintainer: {name: "revive contributors", type: "community", url: "https://github.com/mgechev/revive"}
external_ids:
  github_repo: "mgechev/revive"
links:
  official_site: "https://revive.run/"
  documentation: "https://revive.run/r"
  repository: "https://github.com/mgechev/revive"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/mgechev/revive/security/advisories"
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source Go linter installed via the Go toolchain or release binaries.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Configurable rule set (revive.toml) with formatters and a formatter/exclusion model; also runs as a golangci-lint component."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.17.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2019-12-28"
fit:
  use_when:
    - statement: "Go codebases that want a configurable, fast linter gate in CI or golangci-lint without adopting a large default rule suite blindly."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Security auditing (pair it with gosec-class tools instead) and non-Go languages; revive reports style/correctness rules, not vulnerabilities."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fine-grained rule selection and speed, at the cost of curating which rules matter per repo; defaults alone leave many style choices unenforced."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:golangci-lint", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "golangci-lint can run revive as one of its configured Go linters for a unified CI gate.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:go", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "revive parses Go source for the Go toolchain/language version the module targets.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:staticcheck"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "revive and Staticcheck both lint Go source; revive focuses on configurable style rules while Staticcheck focuses on correctness and bug-finding checks."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "revive statically analyses Go source locally without executing it; pin the version in CI and review revive.toml so real findings are not waived by broad exclusions."
evidence:
  - {id: "ev-001", claim: "revive is released on GitHub under the MIT license.", source_url: "https://github.com/mgechev/revive", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official revive documentation describes its rules, revive.toml configuration, formatters, and CLI usage.", source_url: "https://revive.run/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official revive-lint/revive release v1.17.1 confirms version 1.17.1 in this record.", source_url: "https://github.com/revive-lint/revive/releases/tag/v1.17.1", source_tier: "tier1_official_primary", version_scope: "1.17.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official revive-lint/revive releases page publishes the revive release history used for tracked majors."
    source_url: "https://github.com/revive-lint/revive/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Staticcheck site describes Staticcheck as a linter for Go source code."
    source_url: "https://staticcheck.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable revive version was not pinned in this entry; check GitHub releases before pinning."
  - "Rule names/defaults evolve; verify rule keys and formatter names for the pinned version."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release", "homebrew"]
  primary_workflows: ["go_linting", "ci_lint_gate"]
  config_files: ["revive.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# revive (Go linter)

## Overview
revive is a Go linter built for speed and configurability. It applies selectable rules — exported-comment and naming conventions, error-handling idioms, receiver naming, argument limits, and dozens more — driven by a `revive.toml` config with per-rule arguments, path exclusions, and output formatters. It runs standalone as a CLI or as a component inside golangci-lint, and its JSON formatter feeds editor/CI annotations.

## When to use
- Go codebases that want a configurable, fast linter gate in CI or golangci-lint without adopting a large default rule suite blindly.
- Go services/libraries enabling a specific lint profile in CI, and teams migrating from golint-era rulesets to a maintained successor.

## When to avoid
- Security auditing (pair it with gosec-class tools instead) and non-Go languages; revive reports style/correctness rules, not vulnerabilities.
- Security scanning and type-aware bug finding beyond its rule set; pair revive with vet/staticcheck/gosec-class tools for those gates.

## Installation and setup
Install revive pinned with the Go toolchain:

```bash
go install github.com/mgechev/revive@latest
revive -config revive.toml ./...   # replace latest with a pinned release in CI
```

Commit `revive.toml` with explicit `enableAllRules`/selected rules so local and CI findings match; fix or exclude per path, not globally.

## Configuration and usage
Enable only the rules the team will enforce (syntax per pinned revive docs):

```text
ignoreGeneratedHeader = false
[rule.unexported-return]
[rule.var-naming]
  arguments = ["ID", "API"]
[formatter.stylish]
```

Use file/path exclusions with reasons for generated code; broad `ignore` patterns silently re-open the classes revive exists to catch.

## Limitations and trade-offs
- Fine-grained rule selection and speed, at the cost of curating which rules matter per repo; defaults alone leave many style choices unenforced.
- Rule coverage is broad but not a type checker: revive cannot prove nil-safety or concurrency correctness, so keep `go vet` and tests in the gate.

## Security and trust
- revive statically analyses Go source locally without executing it; pin the version in CI and review revive.toml so real findings are not waived by broad exclusions.
- revive parses Go source locally; the main trust work is keeping the binary version pinned and config/exclusions reviewed like code.

## Version notes
- revive releases add/rename rules periodically; pin the version and diff new findings on upgrade before enabling newly added rules by default.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | revive is released on GitHub under the MIT license. | https://github.com/mgechev/revive | 2026-12-11 |
| `ev-002` | Official revive documentation describes its rules, revive.toml configuration, formatters, and CLI usage. | https://revive.run/ | 2026-12-11 |

**Unknowns:** Exact latest stable revive version was not pinned in this entry; check GitHub releases before pinning. Rule names/defaults evolve; verify rule keys and formatter names for the pinned version.
