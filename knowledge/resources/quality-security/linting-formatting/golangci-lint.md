---
schema_version: "2.0.0"
id: "tech:golangci-lint"
record_revision: 2
kind: "developer_tool"
name: "golangci-lint"
aliases: ["golangci"]
summary: "Fast Go linters aggregator that runs dozens of Go linters (vet, staticcheck, govet, stylecheck, and more) in parallel from a single .golangci.yml configuration."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "go", "linting", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "golangci-lint Contributors"
  type: "community"
  url: "https://golangci-lint.run"
external_ids:
  github_repo: "golangci/golangci-lint"
links:
  official_site: "https://golangci-lint.run"
  documentation: "https://golangci-lint.run/usage/configuration/"
  repository: "https://github.com/golangci/golangci-lint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/golangci/golangci-lint/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go linter aggregator."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Caches results and runs enabled linters concurrently; linter set is configured in .golangci.yml."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.16.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2018-05-29"
    - major: '2'
      status: current
      released_at: "2025-03-24"
fit:
  use_when:
    - statement: "A Go codebase wants one CI lint gate running staticcheck, govet, stylecheck, errcheck, and more from one config."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a formatter (use gofmt/goimports) or a type checker gate beyond lint rules."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One fast aggregated run replaces many tools, but the large linter surface needs deliberate curation to avoid noisy failures."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "golangci-lint aggregates Go linters and runs through the Go toolchain ecosystem."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "golangci-lint runs in GitHub Actions via the official GitHub Action with caching and annotations."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "golangci-lint can run from its published Docker image (Docker Hub golangci/golangci-lint) as shown by the README Docker badge."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Runs configured linter binaries locally; only enable vetted linters from trusted modules."
evidence:
  - id: "ev-001"
    claim: "golangci-lint is released on GitHub under the MIT license."
    source_url: "https://github.com/golangci/golangci-lint/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation explains installing golangci-lint, configuring linters in .golangci.yml, and running it in CI."
    source_url: "https://golangci-lint.run/usage/configuration/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official golangci/golangci-lint release v2.16.0 publishes version 2.16.0."
    source_url: "https://github.com/golangci/golangci-lint/releases/tag/v2.16.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.16.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official golangci/golangci-lint releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/golangci/golangci-lint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official golangci-lint CI installation documentation recommends using its GitHub Action for running golangci-lint in CI for GitHub projects."
    source_url: "https://golangci-lint.run/docs/welcome/install/ci/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official golangci-lint README shows a Docker badge linking the golangci/golangci-lint Docker Hub image."
    source_url: "https://github.com/golangci/golangci-lint/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable golangci-lint version was not pinned in this entry; check releases and linter compatibility per Go version."
  - "New linters enabled by default in a major upgrade can surface large warning backlogs."
spec:
  interface: "cli"
  install_methods: ["go install", "homebrew", "binary_release", "docker"]
  primary_workflows: ["linting", "ci_lint_gate", "autofix"]
  config_files: [".golangci.yml", ".golangci.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# golangci-lint

## Overview
golangci-lint is a fast aggregator that runs many Go linters in parallel behind a single CLI and config file. It wraps tools such as staticcheck, govet, errcheck, gosec, and stylecheck, with caching so repeat runs are quick.

## When to use
- Go repos wanting a single `golangci-lint run` CI gate instead of a dozen separate linter steps.
- Teams curating linter sets (correctness, security, style) in version-controlled .golangci.yml.

## When to avoid
- Formatting Go code; golangci-lint checks style lints but gofmt/goimports own formatting.
- Repos unwilling to triage an initial backlog when enabling many linters at once.

## Installation and setup
Install golangci-lint with go install (or Homebrew/binary releases):

```bash
go install github.com/golangci/golangci-lint/cmd/golangci-lint@latest
golangci-lint --version
```

## Configuration and usage
Run all enabled linters with a repository config:

```
# .golangci.yml (excerpt)
linters:
  enable:
    - govet
    - staticcheck
    - errcheck
    - gosec
linters-settings:
  govet:
    enable-all: false
```

```bash
golangci-lint run ./...
```

## Limitations and trade-offs
- Enabling every linter produces overwhelming noise; enable groups incrementally and set `issues.exclude` rules deliberately.
- Linter binaries must match supported Go versions; major upgrades can lag new Go releases.

## Security and trust
- Configured linters execute locally; pin the golangci-lint version in CI images/actions.
- gosec findings are security-relevant; triage rather than blanket-excluding them.

## Version notes
- Not pinned here; pin an exact golangci-lint version in CI and upgrade deliberately with your Go version.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | golangci-lint is released on GitHub under the MIT license. | https://github.com/golangci/golangci-lint/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation explains installing golangci-lint, configuring linters in .golangci.yml, and running it in CI. | https://golangci-lint.run/usage/configuration/ | 2026-12-11 |

**Unknowns:** Exact latest stable golangci-lint version was not pinned in this entry; check releases and linter compatibility per Go version. New linters enabled by default in a major upgrade can surface large warning backlogs.
