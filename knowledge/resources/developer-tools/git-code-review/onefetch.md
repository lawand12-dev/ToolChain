---
schema_version: "2.0.0"
id: "tech:onefetch"
record_revision: 2
kind: "developer_tool"
name: "onefetch"
aliases: ["onefetch git info"]
summary: "Command-line Git information tool written in Rust that prints a repository summary — languages, contributors, pending changes, licence — as a terminal report."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "terminal", "cli-first", "rust", "local-first"]
maintainer:
  name: "onefetch contributors"
  type: "community"
  url: "https://github.com/o2sh/onefetch"
external_ids:
  github_repo: "o2sh/onefetch"
links:
  official_site: null
  documentation: "https://github.com/o2sh/onefetch/blob/HEAD/README.md"
  repository: "https://github.com/o2sh/onefetch"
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
  note: "Actively developed Rust CLI (in the neofetch family) scoped to a single Git repository's informational summary."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.0"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2018-11-02'
    - major: '2'
      status: unknown
      released_at: '2019-11-05'
    - major: '3'
      status: current
      released_at: '2026-10-06'
fit:
  use_when:
    - {statement: "You open a clone and want an instant at-a-glance summary: dominant language, contributors, licence, pending changes, size.", evidence_ids: ["ev-002"]}
    - {statement: "You capture repository snapshots for READMEs or demos and want a tidy, formatted report.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need machine-readable metrics for CI dashboards; onefetch aims at human-readable terminal output despite format options.", evidence_ids: ["ev-002"]}
    - {statement: "You need to modify the repository; onefetch only reports — use git/gitui for action.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Instant, attractive repository summaries offline, traded against a single-repo, read-only scope and output tuned for humans.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "onefetch reads a local Git repository's history, working tree status, and files to compose its report; Git is the required substrate.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:starship", relation: "works_with", conditions: "onefetch prints a Git repository summary in the terminal while Starship shows repository state in the shell prompt.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gitui", relation: "works_with", conditions: "onefetch summarises a repository at a glance while GitUI provides interactive terminal operations on the same repository.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "onefetch only reads the local repository and its Git metadata; the residual risk is installing a trojaned binary, so install from official releases or crates."
evidence:
  - {id: "ev-001", claim: "The official o2sh/onefetch repository publishes onefetch under the MIT licence as a command-line Git information tool.", source_url: "https://github.com/o2sh/onefetch", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The onefetch README documents installation, flags, and the Git repository statistics it reports.", source_url: "https://github.com/o2sh/onefetch#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official o2sh/onefetch release 3.3.0 confirms onefetch version 3.3.0.", "source_url": "https://github.com/o2sh/onefetch/releases/tag/3.3.0", "source_tier": "tier1_official_primary", "version_scope": "3.3.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official o2sh/onefetch releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/o2sh/onefetch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official o2sh/onefetch releases page lists versioned onefetch releases."
    source_url: "https://github.com/o2sh/onefetch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Language detection covers 100+ languages; confirm classification for unusual or generated-code-heavy trees."
spec:
  interface: "cli"
  install_methods: ["cargo", "homebrew", "apt", "winget"]
  primary_workflows: ["git_repository_summary", "code_statistics_reporting", "contributor_and_language_breakdown"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# onefetch

## Overview
onefetch is a command-line Git information tool in the neofetch tradition, scoped to code: run it inside a repository and it prints project name and description, current HEAD and pending changes, dominant languages, top contributors, licence, dependencies, size, and lines of code — decorated with the dominant language's logo. Written in Rust, it works fully offline against local clones and can emit alternative formats and image/text logos.

## When to use
- You open a clone and want an instant at-a-glance summary: dominant language, contributors, licence, pending changes, size.
- You capture repository snapshots for READMEs or demos and want a tidy, formatted report.

## When to avoid
- You need machine-readable metrics for CI dashboards; onefetch aims at human-readable terminal output despite format options.
- You need to modify the repository; onefetch only reports — use git/gitui for action.

## Installation and setup
Install onefetch with the package manager for your platform:
```bash
cargo install onefetch
onefetch --version
```

## Configuration and usage
Behaviour is flag-driven (languages to exclude, output formats, logo choice); there is no required config file:
```bash
cd ~/project && onefetch
onefetch --languages Rust,TypeScript --exclude node_modules
```

## Limitations and trade-offs
- Read-only and single-repository by design: fleet-wide analytics need other tooling.
- Human-formatted output; scripts should use the explicit machine formats or git plumbing directly.
- Language statistics depend on linguist-style detection and can surprise on generated or vendored code.

## Security and trust
- onefetch reads `.git` metadata and file headers only; run it anywhere you would run git status.
- Install from official releases/crates; a fake onefetch in PATH would only read, but keep PATH hygiene anyway.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of o2sh/onefetch for the current release.
- onefetch is MIT-licensed; language detection data ships with the tool and updates with releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | onefetch repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official onefetch README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Language detection covers 100+ languages; confirm classification for unusual or generated-code-heavy trees.
