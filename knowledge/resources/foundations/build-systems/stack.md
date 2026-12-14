---
schema_version: "2.0.0"
id: "tech:stack"
record_revision: 1
kind: "runtime_toolchain"
name: "Stack (Haskell)"
aliases: []
summary: "Haskell build tool managing GHC selection, dependencies, and reproducible snapshots via stack.yaml for building and running Haskell projects."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["compiler", "cli-first", "cross-platform", "open-source", "typed"]
maintainer: {name: "Commercial Haskell community", type: "community", url: "https://docs.haskellstack.org/"}
external_ids: {github_repo: "commercialhaskell/stack"}
links:
  official_site: "https://docs.haskellstack.org/"
  documentation: "https://docs.haskellstack.org/en/stable/"
  repository: "https://github.com/commercialhaskell/stack"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source build tool.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Haskell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Stack reads stack.yaml snapshots (LTS/Nightly) to select a GHC and a fixed dependency set, then builds and runs Haskell projects reproducibly."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.11.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-06-23"},{"major":"1","status":"eol","released_at":"2015-12-24","snapshot_path":"knowledge/versions/tech-stack/1.md","migration_url":"https://api.github.com/repos/commercialhaskell/stack/releases?per_page=100&page=1"},{"major":"2","status":"unknown","released_at":"2019-05-26"},{"major":"3","status":"current","released_at":"2024-07-28"}]}
fit:
  use_when:
    - statement: "You build Haskell projects and want reproducible GHC/dependency snapshots with one tool for build, test, REPL, and scripts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You already standardise on Cabal workflows, or need a polyglot build system; Cabal or Bazel fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Reproducible snapshot-driven Haskell builds versus Stack-specific workflow and snapshot lock-in."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:haskell", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Stack selects GHC versions and builds Haskell packages declared in stack.yaml and .cabal files.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cargo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Cargo is Rust's analogous all-in-one build tool managing toolchain selection, dependencies, and builds.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Stack downloads GHC and packages per your snapshot and runs build hooks with user privileges; pin snapshots and review extra-deps."}
evidence:
  - {id: "ev-001", claim: "The commercialhaskell/stack repository LICENSE states Stack is distributed under the BSD 3-Clause license.", source_url: "https://github.com/commercialhaskell/stack/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Stack documentation describes Stack as a cross-platform build tool for Haskell using stack.yaml snapshots to pin GHC and dependencies.", source_url: "https://docs.haskellstack.org/en/stable/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms commercialhaskell/stack latest stable version 3.11.1 (accessed 2026-12-12).","source_url":"https://github.com/commercialhaskell/stack/releases/tag/v3.11.1","source_tier":"tier2_registry_advisory","version_scope":"3.11.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:stack: versions.tracked_majors (source: https://github.com/commercialhaskell/stack/releases).'
    source_url: https://github.com/commercialhaskell/stack/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/commercialhaskell/stack/releases?per_page=100&page=1). github releases commercialhaskell/stack: major 0 last tag v0.1.10.1 published 2015-12-13…'
    source_url: https://api.github.com/repos/commercialhaskell/stack/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "The exact latest stable Stack minor was not recorded; check docs.haskellstack.org before pinning."
spec:
  role: "task_runner"
  target_languages: ["Haskell"]
  install_methods: ["ghcup_installer", "stack_installer", "system_package_manager"]
  supported_specs: ["stack.yaml snapshots (LTS/Nightly)", "Cabal packages"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Stack (Haskell)

## Overview
Haskell build tool managing GHC selection, dependencies, and reproducible snapshots via stack.yaml for building and running Haskell projects. Stack reads stack.yaml snapshots (LTS/Nightly) to select a GHC and a fixed dependency set, then builds and runs Haskell projects reproducibly.

## When to use
- You build Haskell projects and want reproducible GHC/dependency snapshots with one tool for build, test, REPL, and scripts.

## When to avoid
- You already standardise on Cabal workflows, or need a polyglot build system; Cabal or Bazel fit better there.

## Installation and setup
Install Stack via GHCup or the official installer, then verify stack:
```bash
curl -sSL https://get.haskellstack.org/ | sh
stack --version
stack new my-project simple
```

## Configuration and usage
Build and run the scaffolded project:
```bash
cd my-project
stack build
stack run
stack ghci
```

## Limitations and trade-offs
- Snapshot upgrades can force dependency/GHC bumps for the whole project; LTS lines lag latest releases.
- Nix integration and custom Cabal setups sometimes fight Stack's opinionated sandboxing.
- Reproducible snapshot-driven Haskell builds versus Stack-specific workflow and snapshot lock-in.

## Security and trust
- Stack downloads GHC and packages per your snapshot and runs build hooks with user privileges; pin snapshots and review extra-deps.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Stack follows semver; pin Stack plus the snapshot (lts-*/nightly-*) in stack.yaml for reproducible Haskell builds.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The commercialhaskell/stack repository LICENSE states Stack is distributed under the BSD 3-Clause license. | github.com/commercialhaskell/stack/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Stack documentation describes Stack as a cross-platform build tool for Haskell using stack.yaml snapshots to pin GHC and dependencies. | docs.haskellstack.org/en/stable | 2026-12-11 |

**Unknowns:** The exact latest stable Stack minor was not recorded; check docs.haskellstack.org before pinning.
