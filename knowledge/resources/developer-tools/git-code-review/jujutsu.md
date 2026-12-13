---
schema_version: 2.0.0
id: tech:jujutsu
record_revision: 2
kind: developer_tool
name: Jujutsu (jj)
aliases:
  - jj
  - jj-vcs
summary: Git-compatible next-generation version control system written in Rust featuring automatic working-copy snapshots, first-class conflicts, stacked diffs, and full operation undo.
primary_category: developer-tools
subcategory: git-code-review
tags:
  - open-source
  - cli-first
  - git
  - rust
  - code-review
  - local-first
maintainer:
  name: Jujutsu Contributors
  type: community
  url: https://jj-vcs.github.io/jj/
external_ids:
  crates_crate: jj-cli
  github_repo: jj-vcs/jj
  purl: pkg:cargo/jj-cli
  context7_id: /jj-vcs/jj
links:
  official_site: https://jj-vcs.github.io/jj/
  documentation: https://jj-vcs.github.io/jj/latest/
  repository: https://github.com/jj-vcs/jj
  changelog: https://github.com/jj-vcs/jj/releases
  pricing: null
  security_advisories: https://github.com/jj-vcs/jj/security
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: 100% free and open-source under Apache-2.0.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - Rust
software_status:
  state: active
  replaced_by: null
  note: Pre-1.0 (v0.47.1) Git-compatible VCS gaining rapid adoption for stacked PRs and safe rebase workflows.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 0.47.1
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-07-16"
fit:
  use_when:
    - statement: You work heavily with stacked pull requests, frequent rebases, or parallel experiments and want instant `jj undo` and conflict-tolerant rebases on top of existing Git remotes.
      evidence_ids:
        - ev-001
    - statement: You want automatic working-copy snapshotting without managing a staging area (`git add`) or detached HEAD anxiety.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your repository relies heavily on Git LFS smudge filters, complex Git submodules, or hooks requiring strict 1.0 CLI stability.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Pre-1.0 CLI syntax and revset defaults still evolve across minor releases, and teammates still expect standard Git branches/bookmarks on remotes.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:gh-cli
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: jj colocated repos push bookmarks to GitHub where gh CLI manages PR reviews.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:rust
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Jujutsu is implemented in Rust and distributed as the jj-cli Cargo crate.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: jj colocated repos push bookmarks to GitHub where GitHub Actions runs CI on the pushed refs.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: crates.io
  openssf_scorecard: 7.4
  permissions_required:
    - filesystem_read
    - filesystem_write
    - network_access
  trust_notes: Configure commit signing (SSH or GPG) in jj config when contributing to repositories enforcing signed commits.
evidence:
  - id: ev-001
    claim: Jujutsu v0.47.1 is an Apache-2.0 Git-compatible VCS written in Rust with operation logs, automatic working-copy commits, and first-class conflicts.
    source_url: https://github.com/jj-vcs/jj/releases
    source_tier: tier1_official_primary
    version_scope: 0.47.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official documentation for Jujutsu (jj) describes setup, features, and usage workflows.
    source_url: https://jj-vcs.github.io/jj/latest/
    source_tier: tier1_official_primary
    version_scope: 0.47.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official site for Jujutsu (jj) describes the product, its features, and intended use.
    source_url: https://jj-vcs.github.io/jj/
    source_tier: tier1_official_primary
    version_scope: 0.47.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for Jujutsu (jj) contains source code, README, and project documentation.
    source_url: https://github.com/jj-vcs/jj
    source_tier: tier1_official_primary
    version_scope: 0.47.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:jujutsu: versions.tracked_majors (source: https://crates.io/api/v1/crates/jj-cli/versions).'
    source_url: https://crates.io/api/v1/crates/jj-cli/versions
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact timeline to 1.0 stability and full Git submodule/LFS feature parity remains under active development.
spec:
  interface: cli
  install_methods:
    - brew install jj
    - cargo install --locked jj-cli
  primary_workflows:
    - stacked-diffs
    - conflict-tolerant-rebase
    - operation-undo
    - git-colocated-vcs
  config_files:
    - ~/.config/jj/config.toml
---

# Jujutsu (jj)

## Overview
Jujutsu (`jj`) is a Git-compatible version control system written in Rust that simplifies branching, rebasing, and stacked pull requests. Because `jj` can colocate directly inside an existing `.git` repository, individual developers can adopt its automatic working-copy commits, first-class merge conflicts, and universal `jj undo` operation log without requiring teammates to switch from Git.

## When to use
- Managing stacked PRs where editing an earlier commit automatically rebases all descendant commits without halting on intermediate conflicts.
- Recovering cleanly from complex history rewrites via `jj op log` and `jj undo`.

## When to avoid
- Repositories depending heavily on nested Git submodules, custom Git LFS filters, or frozen pre-commit tooling that assumes raw Git index staging.

## Installation and setup
```bash
brew install jj
jj git init --colocate
```

## Configuration and usage
```bash
jj new main -m "feat: add pagination"
jj status
jj squash
jj bookmark set feat/pagination -r @-
jj git push --bookmark feat/pagination
```

## Limitations and trade-offs
- Pre-1.0 releases occasionally refine subcommands or config keys; check release notes when upgrading.
- Automatic snapshotting commits all non-gitignored files on every `jj` command, so keeping `.gitignore` clean (and secrets out of working trees) is essential.

## Security and trust
- Ensure `.env` and credential files are listed in `.gitignore` before running `jj status` so temporary secrets are never snapshotted into local commits.

## Version notes
- `v0.47.1` (verified 2026-12-01 via GitHub Releases on `jj-vcs/jj`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 Rust Git-compatible VCS (`v0.47.1`) | GitHub Releases / jj docs | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Exact timeline to 1.0 stability and full Git submodule/LFS feature parity remains under active development.
