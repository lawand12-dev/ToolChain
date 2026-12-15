---
schema_version: "2.0.0"
id: "tech:actionlint"
record_revision: 2
kind: "developer_tool"
name: "actionlint"
aliases: ["actionlint-cli"]
summary: "actionlint is a Go-based linter for GitHub Actions workflow files that checks syntax, expressions, shell scripts (via shellcheck), and popular action metadata."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "yaml", "git", "ci-cd", "cli-first", "local-first", "go"]
maintainer:
  name: "rhysd"
  type: "individual"
  url: "https://rhysd.github.io/actionlint/"
external_ids:
  github_repo: "rhysd/actionlint"
links:
  official_site: "https://rhysd.github.io/actionlint/"
  documentation: "https://github.com/rhysd/actionlint/blob/HEAD/README.md"
  repository: "https://github.com/rhysd/actionlint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/rhysd/actionlint/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source linter for GitHub Actions workflows, distributed as a single binary."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Validates workflow YAML/expressions, shellcheck/scoped shell, and popular-actions metadata; popular-action checks can use network metadata unless disabled."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.7.12"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2021-06-16"
fit:
  use_when:
    - statement: "Pre-commit/CI gates on `.github/workflows/*.yaml` to catch expression and action-input typos before paid runner minutes burn."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "General YAML/schema validation outside GitHub Actions; dedicated YAML linters fit plain manifests better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Expression type checking is static and conservative; values only known at runtime can still fail jobs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "actionlint checks GitHub Actions workflow files before they run on GitHub-hosted runners."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:shellcheck"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "actionlint delegates shell-script checking in `run:` steps to ShellCheck when available."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:yamllint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "actionlint checks GitHub Actions workflow semantics beyond generic YAML linting."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "outbound_network"]
  trust_notes: "actionlint reads workflow YAML locally; popular-action metadata checks may use the network, disable them for offline CI if required."
evidence:
  - id: "ev-001"
    claim: "actionlint is released on GitHub under the MIT license."
    source_url: "https://github.com/rhysd/actionlint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official actionlint documentation describes workflow checks, shellcheck integration, configuration, and installation."
    source_url: "https://rhysd.github.io/actionlint/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official rhysd/actionlint release v1.7.12 publishes actionlint version 1.7.12."
    source_url: "https://github.com/rhysd/actionlint/releases/tag/v1.7.12"
    source_tier: "tier1_official_primary"
    version_scope: "1.7.12"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official rhysd/actionlint releases page publishes the actionlint release history used for tracked majors."
    source_url: "https://github.com/rhysd/actionlint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable actionlint version was not pinned in this entry; check GitHub releases before pinning."
  - "Popular-actions database freshness and affected-check behaviour vary by version; pin the binary used in CI."
spec:
  interface: "cli"
  install_methods: ["binary_release", "brew", "go_install", "docker"]
  primary_workflows: ["workflow_linting", "ci_lint_gate", "shell_script_checking"]
  config_files: [".github/actionlint.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# actionlint

## Overview
actionlint statically checks GitHub Actions workflow YAML: workflow/job/step structure, `${{ }}` expression syntax and types, `run:` shell scripts (delegated to ShellCheck where installed), action inputs/`uses:` references against a popular-actions database, and reusable-workflow inputs. It runs as a fast single binary locally or in CI.

## When to use
- Pre-commit/CI gates on `.github/workflows/*.yaml` to catch expression and action-input typos before paid runner minutes burn.
- Repos standardising reusable workflows where input/output contracts must be checked statically.

## When to avoid
- General YAML/schema validation outside GitHub Actions; dedicated YAML linters fit plain manifests better.
- Runtime debugging of failing jobs; actionlint is static only and cannot execute steps.

## Installation and setup
Install a pinned release binary (or via Homebrew/Go) and run it at the repo root:

```bash
brew install actionlint
# or download the pinned release binary from GitHub releases
actionlint --version
```

In CI, prefer a pinned release/action version over `latest` scripts so lint rules stay reproducible across runners.

## Configuration and usage
Lint all workflows and (optionally) ShellCheck `run:` scripts:

```bash
actionlint -verbose
# with ShellCheck available on PATH:
actionlint .github/workflows/ci.yaml
```

Configure ignored patterns/verbosity in `.github/actionlint.yaml`; disable the popular-actions check in air-gapped CI if network metadata fetching is not allowed.

## Limitations and trade-offs
- Expression type checking is static and conservative; values only known at runtime can still fail jobs.
- Popular-action metadata can lag upstream releases; pin action SHAs/versions in workflows regardless of lint results.

## Security and trust
- actionlint executes no workflow steps; keep the binary pinned and verify release checksums in CI.
- Workflow files often embed secrets references; lint output may echo workflow text, so scrub before sharing.

## Version notes
- actionlint releases track GitHub Actions features (new expression functions, inputs); pin the binary and refresh the popular-actions DB deliberately.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | actionlint is released on GitHub under the MIT license. | https://github.com/rhysd/actionlint | 2026-12-11 |
| `ev-002` | Official actionlint documentation describes workflow checks, shellcheck integration, configuration, and installation. | https://rhysd.github.io/actionlint/ | 2026-12-11 |

**Unknowns:** Exact latest stable actionlint version was not pinned in this entry; check GitHub releases before pinning. Popular-actions database freshness and affected-check behaviour vary by version; pin the binary used in CI.
