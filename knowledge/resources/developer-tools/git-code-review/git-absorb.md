---
schema_version: "2.0.0"
id: "tech:git-absorb"
record_revision: 2
kind: "developer_tool"
name: "git-absorb"
aliases: ["git absorb"]
summary: "CLI that automatically absorbs staged changes into the earlier commits they belong to, writing fixup! commits for a later autosquash rebase."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["git", "cli-first", "terminal", "local-first", "open-source"]
maintainer:
  name: "Stephen Jung (tummychow)"
  type: "individual"
  url: "https://github.com/tummychow"
external_ids:
  github_repo: "tummychow/git-absorb"
links:
  official_site: null
  documentation: "https://github.com/tummychow/git-absorb/blob/master/Documentation/git-absorb.adoc"
  repository: "https://github.com/tummychow/git-absorb"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause-licensed open-source project."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rust CLI that maps staged hunks to the commits they belong to and emits fixup! commits for git rebase --autosquash."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-02-14"
fit:
  use_when:
    - {statement: "You made small follow-up fixes across several recent commits and want staged hunks folded back into the commits they belong to.", evidence_ids: ["ev-002"]}
    - {statement: "You regularly use git commit --fixup plus interactive rebase and want the fixup target commits identified automatically.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your changes are brand-new feature work that belongs in a new commit rather than fixes to existing commits.", evidence_ids: ["ev-002"]}
    - {statement: "You need every staged hunk reviewed by a human before any commit is written; git-absorb acts on the whole index at once.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Automatic fixup generation saves manual commit archaeology, traded against trusting a commutation heuristic over a branch you may then rebase.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "git-absorb operates on the Git index of a local repository and writes fixup! commits that git rebase --autosquash folds into their target commits.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "git-absorb Cargo.toml declares rust-version 1.74.1."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "git-absorb README instructs cargo install git-absorb."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "git-absorb rewrites local commit history with your Git credentials; inspect the generated fixup! commits before autosquashing and use PRE_ABSORB_HEAD to recover the pre-absorption state."
evidence:
  - {id: "ev-001", claim: "The official tummychow/git-absorb repository publishes git-absorb under the BSD 3-Clause License.", source_url: "https://github.com/tummychow/git-absorb", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official git-absorb documentation describes automatically identifying safe-to-modify commits, mapping staged hunks to them, and writing fixup! commits for autosquash.", source_url: "https://github.com/tummychow/git-absorb/blob/master/Documentation/git-absorb.adoc", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official tummychow/git-absorb release 0.9.0 confirms version 0.9.0 exists as a published GitHub release.", source_url: "https://github.com/tummychow/git-absorb/releases/tag/0.9.0", source_tier: "tier1_official_primary", version_scope: "0.9.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tummychow/git-absorb releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/tummychow/git-absorb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official git-absorb Cargo.toml declares rust-version 1.74.1 for the git-absorb package."
    source_url: "https://raw.githubusercontent.com/tummychow/git-absorb/master/Cargo.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official git-absorb README instructs installing with cargo install git-absorb after installing Cargo."
    source_url: "https://raw.githubusercontent.com/tummychow/git-absorb/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the repository releases before citing one."
  - "Prebuilt binary availability per platform was not pinned here; verify the download route for your operating system before standardising installs."
spec:
  interface: "cli"
  install_methods: ["cargo_install", "binary_release"]
  primary_workflows: ["fixup_commit_generation", "staged_change_absorption", "autosquash_rebase_preparation"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# git-absorb

## Overview
git-absorb is a command-line tool that automatically absorbs staged changes into the earlier commits on your current branch that they belong to. For each
hunk in the Git index it checks which previous commits the hunk commutes with,
infers the owning commit, and writes a `fixup!` commit for it. You then fold
the fixups into place with `git rebase -i --autosquash`, replacing the manual
`git commit --fixup` plus commit-message archaeology workflow.

## When to use
- You made small follow-up fixes across several recent commits and want staged hunks folded back into the commits they belong to.
- You regularly use git commit --fixup plus interactive rebase and want the fixup target commits identified automatically.

## When to avoid
- Your changes are brand-new feature work that belongs in a new commit rather than fixes to existing commits.
- You need every staged hunk reviewed by a human before any commit is written; git-absorb acts on the whole index at once.

## Installation and setup
Install git-absorb from crates.io with Cargo, or use a prebuilt binary from
the repository releases, then confirm the subcommand is on your PATH:
```bash
cargo install git-absorb
git absorb --help | head -20
```

## Configuration and usage
Stage the changes you want absorbed, run git-absorb, inspect the fixup!
commits it creates, then autosquash them into their target commits:
```bash
git add -p
git absorb
git log --oneline -5
GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash
```

## Limitations and trade-offs
- Only content already in the Git index is considered; unstaged changes are ignored by design.
- The owning-commit inference is a commutation heuristic, so ambiguous or heavily overlapping history needs manual inspection of the fixup! commits.
- Absorbing rewrites local history; it is a pre-push workflow and not a substitute for reviewing the resulting commits.

## Security and trust
- git-absorb operates on your repository with your Git identity and writes commits locally; no credentials leave the machine.
- It records a `PRE_ABSORB_HEAD` ref before absorbing, so `git reset --soft PRE_ABSORB_HEAD` restores the pre-absorption state.
- Review `git log` and `git show` output before autosquashing, especially on shared branches.

## Version notes
- Exact latest stable release was not pinned for this record; check the releases of tummychow/git-absorb.
- git-absorb is BSD-3-Clause licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | git-absorb repository and BSD-3-Clause licence | github.com | 2026-12-11 |
| `ev-002` | Official git-absorb documentation on fixup! generation and autosquash | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the repository releases before citing one. Prebuilt binary availability per platform was not pinned here; verify the download route for your operating system before standardising installs.
