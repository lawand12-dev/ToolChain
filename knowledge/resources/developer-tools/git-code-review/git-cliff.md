---
schema_version: "2.0.0"
id: "tech:git-cliff"
record_revision: 2
kind: "developer_tool"
name: "git-cliff"
aliases: ["git-cliff changelog"]
summary: "Command-line changelog generator written in Rust that builds release notes from conventional commits using template files, in local runs or CI."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "terminal", "cli-first", "rust", "ci-cd", "local-first"]
maintainer:
  name: "git-cliff contributors"
  type: "community"
  url: "https://github.com/orhun/git-cliff"
external_ids:
  github_repo: "orhun/git-cliff"
links:
  official_site: "https://git-cliff.org/"
  documentation: "https://git-cliff.org/docs/"
  repository: "https://github.com/orhun/git-cliff"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Actively developed Rust tool turning conventional-commit history into templated changelogs and release notes."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.14.2"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-08-12'
    - major: '1'
      status: unknown
      released_at: '2022-12-25'
    - major: '2'
      status: current
      released_at: '2024-02-19'
fit:
  use_when:
    - {statement: "Your commits follow Conventional Commits and you want release notes generated from history instead of hand-written.", evidence_ids: ["ev-002"]}
    - {statement: "You run CI releases and want changelog generation as one deterministic, templated step.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Commit messages are free-form prose; git-cliff output quality depends on disciplined conventional commits.", evidence_ids: ["ev-002"]}
    - {statement: "You need a hosted release-management platform; git-cliff is a CLI you wire into your own pipeline.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deterministic, template-driven changelogs from commit history, traded against strict commit-message discipline across contributors.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "git-cliff reads Git commit history and metadata locally to generate changelogs; Git remains the source of truth.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gh-cli", relation: "integrates_with", conditions: "git-cliff output commonly feeds GitHub Releases via gh or Actions steps that publish generated release notes.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "git-cliff Cargo.toml declares a Cargo workspace with git-cliff and git-cliff-core crate members."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "git-cliff templates are Jinja-like files rendered with repository data; treat cliff.toml and templates from untrusted repos as build scripts, and review generated notes before publishing."
evidence:
  - {id: "ev-001", claim: "The official orhun/git-cliff repository publishes git-cliff under the MIT licence as a changelog generator for Git repositories.", source_url: "https://github.com/orhun/git-cliff", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official git-cliff documentation documents git-cliff's official product/documentation surface.", source_url: "https://git-cliff.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official orhun/git-cliff release v2.14.2 confirms version 2.14.2 exists as a published GitHub release.", source_url: "https://github.com/orhun/git-cliff/releases/tag/v2.14.2", source_tier: "tier1_official_primary", version_scope: "2.14.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official orhun/git-cliff releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/orhun/git-cliff/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official orhun/git-cliff releases page lists versioned releases used to classify tracked majors."
    source_url: "https://github.com/orhun/git-cliff/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official git-cliff Cargo.toml declares a Cargo workspace with git-cliff and git-cliff-core crate members."
    source_url: "https://raw.githubusercontent.com/orhun/git-cliff/main/Cargo.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check git-cliff.org or GitHub releases before citing one."
  - "Output fidelity depends on Conventional Commits adoption; nonconforming commits land in fallback/uncategorised sections."
spec:
  interface: "cli"
  install_methods: ["cargo", "homebrew", "binary_release", "docker"]
  primary_workflows: ["changelog_generation", "release_notes_generation", "ci_release_automation"]
  config_files: ["cliff.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# git-cliff

## Overview
git-cliff generates changelogs and release notes from a Git repository's commit history. Presets parse Conventional Commits into grouped, templated sections (features, fixes, breaking changes), rendered through Tera templates configured in `cliff.toml`. It runs locally or as a single binary in CI, producing Markdown/JSON/text output you can insert into release drafts, `CHANGELOG.md`, or publishing steps.

## When to use
- Your commits follow Conventional Commits and you want release notes generated from history instead of hand-written.
- You run CI releases and want changelog generation as one deterministic, templated step.

## When to avoid
- Commit messages are free-form prose; git-cliff output quality depends on disciplined conventional commits.
- You need a hosted release-management platform; git-cliff is a CLI you wire into your own pipeline.

## Installation and setup
Install git-cliff with the package manager for your platform:
```bash
cargo install git-cliff
git-cliff --version
```

## Configuration and usage
All behaviour — parsing, grouping, templates, limits — is declared in `cliff.toml` at the repository root; generate a starter config and commit it:
```bash
git-cliff --init
git-cliff --tag v1.0.0 --output CHANGELOG.md && head -30 CHANGELOG.md
```

## Limitations and trade-offs
- Garbage in, gospel out: sloppy commit messages produce sloppy changelogs, with everything uncategorised.
- Template ownership is yours: pretty release notes need template maintenance in-repo.
- Monorepo and squash-merge histories may need grouping/limit tuning (path filters, merges handling).

## Security and trust
- Templates and config are code-adjacent; review cliff.toml from forks before running in CI with write tokens.
- Generated release notes are published text; scan for internal URLs or secrets that commit messages may contain.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of orhun/git-cliff for the current release.
- git-cliff is MIT-licensed; Conventional Commits is the recommended (not enforced) input convention.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | git-cliff repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official git-cliff documentation | git-cliff.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check git-cliff.org or GitHub releases before citing one. Output fidelity depends on Conventional Commits adoption; nonconforming commits land in fallback/uncategorised sections.
