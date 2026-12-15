---
schema_version: "2.0.0"
id: "tech:bats"
record_revision: 2
kind: "developer_tool"
name: "Bats-core"
aliases: ["bats", "bash-automated-testing-system"]
summary: "Bats-core is a Bash automated testing system that runs shell functions as TAP-output tests with setup/teardown, giving shell scripts unit-test style verification in CI."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "cli-first", "local-first", "ci-cd"]
maintainer:
  name: "Bats-core contributors"
  type: "community"
  url: "https://bats-core.readthedocs.io"
external_ids:
  github_repo: "bats-core/bats-core"
links:
  official_site: "https://bats-core.readthedocs.io"
  documentation: "https://bats-core.readthedocs.io/en/latest/"
  repository: "https://github.com/bats-core/bats-core"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/bats-core/bats-core/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Bash test runner."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Bash", "Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Tests are .bats files run with the bats CLI; setup_file/setup and helpers (bats-support/assert/file) extend the core TAP runner."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.14.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2018-06-08"
fit:
  use_when:
    - statement: "Shell/Bash scripts and installers need regression tests with setup/teardown and TAP output in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-shell codebases, or static shell linting needs (ShellCheck) where no tests are executed."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Native Bash semantics with TAP reporting, balanced against Bash's inherent test-speed and portability quirks."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:shellcheck"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lint shell scripts with ShellCheck and execute behaviour tests with Bats."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:bash"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bats tests Bash functions and scripts under the system Bash."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bats documentation describes running Bats in Docker from the official Docker Hub image."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read", "shell_execution"]
  trust_notes: "Bats executes shell code from the repo; never run untrusted .bats suites outside isolated CI sandboxes."
evidence:
  - id: "ev-001"
    claim: "Bats-core is released on GitHub under the MIT license."
    source_url: "https://github.com/bats-core/bats-core"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Bats documentation describes .bats test files, setup/teardown hooks, helpers, and running tests with TAP output."
    source_url: "https://bats-core.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official bats-core/bats-core release v1.14.0 confirms latest stable version 1.14.0."
    source_url: "https://github.com/bats-core/bats-core/releases/tag/v1.14.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.14.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official bats-core/bats-core releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/bats-core/bats-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Bats installation documentation describes running Bats in Docker using the official bats Docker Hub image."
    source_url: "https://bats-core.readthedocs.io/en/latest/installation.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Bats version was not pinned in this entry; check GitHub releases before pinning."
  - "Helper libraries (bats-support, bats-assert, bats-file) are separate projects; verify their pinned versions."
spec:
  interface: "cli"
  install_methods: ["git_clone", "homebrew", "apt"]
  primary_workflows: ["shell_testing", "ci_testing"]
  config_files: ["test.bats"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Bats-core

## Overview
Bats-core is a testing framework for Bash. Each `@test` block runs as a test case in a subshell, functions from sourced scripts are exercised directly, and results are reported as TAP, with `setup`/`teardown` (and file-level variants) plus helper libraries for assertions and file checks.

## When to use
- CI regression tests for shell scripts, dotfiles installers, and container entrypoints.
- Refactoring shell utilities where executable behaviour tests replace manual smoke scripts.

## When to avoid
- Pure static analysis of shell code; ShellCheck finds bugs without running tests.
- Application testing in other languages, where a language-native runner fits better.

## Installation and setup
Install Bats from your package manager or a git checkout, then run a suite directory:

```bash
git clone https://github.com/bats-core/bats-core.git
cd bats-core && ./install.sh /usr/local
bats test/
```

## Configuration and usage
Source the script under test and assert on its behaviour:

```bash
#!/usr/bin/env bats
load helpers/test-helper

setup() { export MODE=test; }

@test "greeter prints name" {
  run greet_world
  [ "$status" -eq 0 ]
  [[ "$output" == *"hello world"* ]]
}
```

Use helper libraries (loaded via `load`) for readable assertions instead of raw `[[ ... ]]` checks.

## Limitations and trade-offs
- Bash subprocess semantics make isolation and exit-code capture fiddly in large suites.
- Tests run real shell code, so untrusted scripts are code execution by definition.

## Security and trust
- Run Bats only on trusted repositories or in ephemeral CI sandboxes.
- Keep helper libraries pinned/vendored deliberately; they execute in every test.

## Version notes
- Bats 1.x added file-level setup, parallel runs, and formatter options; pin the version in CI images.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Bats-core is released on GitHub under the MIT license. | https://github.com/bats-core/bats-core | 2026-12-11 |
| `ev-002` | Official Bats documentation describes .bats test files, setup/teardown hooks, helpers, and running tests with TAP output. | https://bats-core.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable Bats version was not pinned in this entry; check GitHub releases before pinning. Helper libraries (bats-support, bats-assert, bats-file) are separate projects; verify their pinned versions.
