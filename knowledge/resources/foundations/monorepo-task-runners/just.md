---
schema_version: "2.0.0"
id: "tech:just"
record_revision: 2
kind: "runtime_toolchain"
name: "just"
aliases: []
summary: "Command runner defining project recipes in a justfile with a make-like syntax, dependencies, and parameterized tasks for local development workflows."
primary_category: "foundations"
subcategory: "monorepo-task-runners"
tags: ["cli-first", "cross-platform", "monorepo", "ci-cd", "open-source"]
maintainer: {name: "Casey Rodarmor", type: "individual", url: "https://github.com/casey/just"}
external_ids: {github_repo: "casey/just"}
links:
  official_site: "https://just.systems/"
  documentation: "https://just.systems/man/en/"
  repository: "https://github.com/casey/just"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "CC0-1.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "CC0-1.0 public-domain open-source command runner.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "just reads a justfile of recipes (a command runner, explicitly not a build system): recipes run shell commands but just tracks no file targets."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.59.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-11-24"}, {major: "1", status: "current", released_at: "2022-02-22"}]}
fit:
  use_when:
    - statement: "You want human-friendly project commands (build/test/lint/deploy) invocable as `just <recipe>` without Make's target/file semantics."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need incremental file-based builds with automatic rebuild detection; Make, Ninja, or Bazel fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Readable parameterized recipes for humans versus no dependency-graph/file-timestamp build intelligence."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:make", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "just is a human-oriented alternative to Make for running project commands, without Make's file-target build semantics.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Nx is a monorepo task orchestrator with caching/graph analysis where just's single-repo recipes are not enough.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:npm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "just README describes just as a more robust alternative to npm scripts for running project commands."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "justfile recipes execute shell commands with your privileges; review justfiles from untrusted repos before running them."}
evidence:
  - {id: "ev-001", claim: "The casey/just repository LICENSE states just is distributed under the CC0 1.0 public domain dedication.", source_url: "https://github.com/casey/just/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The just manual describes just as a handy way to save and run project-specific commands in a justfile, explicitly not a build system.", source_url: "https://just.systems/man/en/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official casey/just release 1.59.0 confirms latest stable version 1.59.0.", source_url: "https://github.com/casey/just/releases/tag/1.59.0", source_tier: "tier1_official_primary", version_scope: "1.59.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official casey/just releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/casey/just/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official just README describes just as a great more robust alternative to npm scripts."
    source_url: "https://github.com/casey/just/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable just minor was not recorded; check just.systems releases before pinning."
spec:
  role: "task_runner"
  target_languages: ["Shell commands"]
  install_methods: ["cargo_install", "homebrew", "system_package_manager"]
  supported_specs: ["justfile recipes"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# just

## Overview
Command runner defining project recipes in a justfile with a make-like syntax, dependencies, and parameterized tasks for local development workflows. just reads a justfile of recipes (a command runner, explicitly not a build system): recipes run shell commands but just tracks no file targets.

## When to use
- You want human-friendly project commands (build/test/lint/deploy) invocable as `just <recipe>` without Make's target/file semantics.

## When to avoid
- You need incremental file-based builds with automatic rebuild detection; Make, Ninja, or Bazel fit better there.

## Installation and setup
Install just via Cargo, Homebrew, or your package manager, then verify:
```bash
cargo install just
just --version
```

## Configuration and usage
A minimal justfile with parameterized recipes:
```make
default:
    @just --list

build target='dev':
    echo building {{target}}

test: build
    cargo test
```

## Limitations and trade-offs
- No file dependency tracking or caching: every recipe reruns, so heavy tasks stay your responsibility to guard.
- Recipes still depend on each developer's shell environment; CI parity needs pinned toolchains.
- Readable parameterized recipes for humans versus no dependency-graph/file-timestamp build intelligence.

## Security and trust
- justfile recipes execute shell commands with your privileges; review justfiles from untrusted repos before running them.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- just follows semver; pin just in devcontainer/CI images, since recipe syntax gains features between releases.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The casey/just repository LICENSE states just is distributed under the CC0 1.0 public domain dedication. | github.com/casey/just/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The just manual describes just as a handy way to save and run project-specific commands in a justfile, explicitly not a build system. | just.systems/man/en | 2026-12-11 |

**Unknowns:** The exact latest stable just minor was not recorded; check just.systems releases before pinning.
