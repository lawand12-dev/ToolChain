---
schema_version: "2.0.0"
id: "tech:mage-build"
record_revision: 2
kind: "developer_tool"
name: "Mage (Go build tool)"
aliases: []
summary: "Go build tool (distinct from Magento) running Magefiles written as ordinary Go functions with //go:build mage tags, replacing Makefiles and shell scripts with a type-checked, debuggable task syntax."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "go", "cli-first", "ci-cd", "workflows"]
maintainer:
  name: "Mage"
  type: "community"
  url: "https://magefile.org"
external_ids:
  github_repo: "magefile/mage"
links:
  official_site: "https://magefile.org"
  documentation: "https://magefile.org/magefiles/"
  repository: "https://github.com/magefile/mage"
  changelog: "https://github.com/magefile/mage/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source build tool free to use; Go toolchain and CI compute are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream (magefile/mage); Mage releases independently of Go versions it targets. Not affiliated with Magento (PHP e-commerce)."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.17.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2017-10-13"
fit:
  use_when:
    - statement: "Your Go project wants build/test/release automation written in real Go (functions, imports, debugging, types) instead of Makefiles, bash, or YAML task syntax."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are not a Go shop, need language-agnostic tasks for polyglot repos (Task/Just-style YAML), or must support contributors without a Go toolchain."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Type-checked, debuggable Go build scripts with zero shell dialect issues, traded against requiring Go everywhere and a compile step for your own build tooling."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Magefiles are Go source compiled/run by Mage, so a Go toolchain is required on every dev/CI machine that invokes mage targets."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:make"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Go-native build-task alternative to GNU Make for Go projects wanting typed/debuggable Magefile functions over Makefile recipes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Mage targets can run as steps in GitHub Actions CI for Go projects."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "shell_commands", "outbound_network"]
  trust_notes: "Magefiles execute arbitrary Go/shell with your local/CI credentials: review magefile.go changes like production code and pin Mage/Go versions in CI."
evidence:
  - id: "ev-001"
    claim: "The magefile/mage repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/magefile/mage/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Mage documentation covers installing Mage, writing magefile.go targets (//go:build mage), running `mage <target>`, aliases, and environment variables."
    source_url: "https://magefile.org"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official magefile/mage release v1.17.2 confirms latest stable version 1.17.2."
    source_url: https://github.com/magefile/mage/releases/tag/v1.17.2
    source_tier: tier1_official_primary
    version_scope: "1.17.2"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Official magefile/mage releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/magefile/mage/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Mage release and supported Go-version matrix are not pinned here; check magefile/mage releases/docs. Mage (Go) is unrelated to Magento (PHP)."
spec:
  interface: "cli"
  install_methods: ["Go install (go install github.com/magefile/mage@latest)", "binary releases per official docs"]
  primary_workflows: ["write build targets as Go functions in magefile.go", "run targets with `mage <target>` locally and in CI", "compose helpers via normal Go imports", "pass args/env through Mage conventions and os.Args"]
  config_files: ["magefile.go (//go:build mage)", "go.mod / module files", "CI configuration invoking mage"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Mage (Go build tool)

## Overview
Mage is the Apache-2.0 Go build tool named for Magefiles: a `magefile.go` file (build-tagged `//go:build mage`) exports ordinary Go functions as tasks, compiled and run by the `mage` CLI. It is entirely distinct from Magento (the PHP e-commerce platform) — same syllable, different universe. For Go shops it replaces Makefile/shell glue with typed, debuggable, cross-platform code.

## When to use
- Your Go project wants build/test/release automation written in real Go (functions, imports, debugging, types) instead of Makefiles, bash, or YAML task syntax.

## When to avoid
- You are not a Go shop, need language-agnostic tasks for polyglot repos (Task/Just-style YAML), or must support contributors without a Go toolchain.

## Installation and setup
Install Mage with your Go toolchain per official docs, add a magefile.go, then list/run targets:

```bash
go install github.com/magefile/mage@latest # example; verify current install in official Mage docs
mage -l # lists targets from magefile.go; verify flags in docs
```

## Configuration and usage
Write targets as exported Go functions; helpers/imports are just Go, so build logic gets tests and refactoring like app code:

```
// magefile.go (example shape only; verify conventions in official docs)
//go:build mage

package main

import "fmt"

func Build() { fmt.Println("building…") } // mage build
```

## Limitations and trade-offs
- Go-only gravity: every contributor/CI image needs the Go toolchain, and non-Go chores (npm, terraform) become os/exec calls inside Go functions.
- Mage compiles your build file on invocation; exotic Go/module setups can make first-run slow or confusing for newcomers.

## Security and trust
- A magefile.go is code execution with dev/CI credentials: PR-review it and its imports like any Go program, and pin Mage/Go versions.
- Keep secrets in CI env/secret stores passed at runtime; never hardcode tokens in Mage targets or helper shell-outs.

## Version notes
- Mage follows semver against Go versions; the exact latest stable release is not pinned — check GitHub releases/docs. Unrelated to Magento releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The magefile/mage repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Mage documentation covers installing Mage, writing magefile.go targets (//go:build mage), running `mage <target>`, aliases, and environment variables. | magefile.org | 2026-12-11 |

**Unknowns:** Latest stable Mage release and supported Go-version matrix are not pinned here; check magefile/mage releases/docs. Mage (Go) is unrelated to Magento (PHP).
