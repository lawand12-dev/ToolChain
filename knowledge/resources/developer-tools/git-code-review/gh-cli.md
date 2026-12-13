---
schema_version: 2.0.0
id: tech:gh-cli
record_revision: 2
kind: developer_tool
name: GitHub CLI (gh)
aliases:
  - gh
  - cli/cli
summary: Official MIT-licensed command-line client for GitHub enabling pull request reviews, Actions workflow inspection, releases, and API scripting directly from the terminal.
primary_category: developer-tools
subcategory: git-code-review
tags:
  - open-source
  - cli-first
  - git
  - code-review
  - ci-cd
  - go
maintainer:
  name: GitHub, Inc.
  type: company
  url: https://cli.github.com
external_ids:
  context7_id: /cli/cli
  github_repo: cli/cli
links:
  official_site: https://cli.github.com
  documentation: https://cli.github.com/manual/
  repository: https://github.com/cli/cli
  changelog: https://github.com/cli/cli/releases
  pricing: null
  security_advisories: https://github.com/cli/cli/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source CLI; works with free and paid GitHub.com and GitHub Enterprise Server accounts.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - Go
software_status:
  state: active
  replaced_by: null
  note: Standard terminal interface for GitHub PR reviews, issue triage, Actions logs, and gh api automation.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 2.106.0
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-01-14"
    - major: '1'
      status: unknown
      released_at: "2020-09-16"
    - major: '2'
      status: current
      released_at: "2021-08-24"
fit:
  use_when:
    - statement: Developers or CI workflows need fast terminal control over pull requests, CI check status, release creation, and GitHub REST/GraphQL endpoints.
      evidence_ids:
        - ev-001
    - statement: You want scriptable PR creation (`gh pr create`) and Actions log debugging (`gh run view --log-failed`) without leaving the terminal.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your repositories live exclusively on GitLab or Gitea/Forgejo (use glab or tea instead).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Tied specifically to GitHub APIs; extensions installed via `gh extension install` execute local binaries and must be vetted.
      evidence_ids:
        - ev-001
relationships:
  - target_id: mcp:github-mcp-server
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Complements GitHub MCP server by covering local shell scripts and interactive PR workflows.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: gh manages GitHub Actions workflows and runs through the GitHub API.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:zed
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Zed GitHub integration can use the gh CLI for pull-request and repository features.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: Go
  openssf_scorecard: 7.4
  permissions_required:
    - network_access
    - credential_store
  trust_notes: Store credentials via OS keyring or short-lived GITHUB_TOKEN in CI with least-privilege workflow permissions.
evidence:
  - id: ev-001
    claim: GitHub CLI v2.106.0 (MIT) provides official terminal commands for GitHub PRs, issues, Actions, releases, and API calls.
    source_url: https://github.com/cli/cli/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official documentation for GitHub CLI (gh) describes setup, features, and usage workflows.
    source_url: https://cli.github.com/manual/
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official site for GitHub CLI (gh) describes the product, its features, and intended use.
    source_url: https://cli.github.com
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for GitHub CLI (gh) contains source code, README, and project documentation.
    source_url: https://github.com/cli/cli
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Official cli/cli GitHub release v2.0.0 published 2021-08-24 confirms tracked major 2 released_at 2021-08-24 (majors 0 and 1 not asserted)."
    source_url: https://github.com/cli/cli/releases/tag/v2.0.0
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Specific GitHub Enterprise Server feature parity depends on the self-hosted GHES server version.
spec:
  interface: cli
  install_methods:
    - brew install gh
    - apt install gh
    - winget install --id GitHub.cli
  primary_workflows:
    - pr-creation
    - ci-status-inspection
    - release-automation
    - github-api-scripting
  config_files:
    - ~/.config/gh/config.yml
---

# GitHub CLI (gh)

## Overview
GitHub CLI (`gh`) brings GitHub pull requests, issues, Actions workflow runs, releases, and authenticated GraphQL/REST calls directly into the terminal. Written in Go and licensed under MIT, it is pre-installed on GitHub Actions runners and serves as the primary scripting interface for GitHub automation.

## When to use
- Creating, reviewing, checking out, and merging pull requests from the shell (`gh pr create`, `gh pr checks`, `gh pr checkout`).
- Inspecting failing CI jobs (`gh run view --log-failed`) and publishing tagged releases with checksums in GitHub Actions.

## When to avoid
- Projects hosted on GitLab (`glab`), Bitbucket, or Forgejo (`tea`).

## Installation and setup
```bash
brew install gh
gh auth login
```

## Configuration and usage
```bash
gh pr create --fill
gh pr checks --watch
gh release create v2.1.0 --generate-notes
```

## Limitations and trade-offs
- Interactive prompts can hang non-interactive CI jobs unless flags (`--title`, `--body`, `--yes`) are passed explicitly.
- GitHub API rate limits apply when scripting tight loops over `gh api`.

## Security and trust
- Authenticate with OAuth or fine-grained PATs scoped to specific repositories, and never echo `GH_TOKEN` in CI logs.

## Version notes
- `v2.106.0` (verified 2026-12-01 via GitHub Releases on `cli/cli`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT GitHub CLI `v2.106.0` for PRs, Actions, releases, and API | GitHub Releases / manual | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Specific GitHub Enterprise Server feature parity depends on the self-hosted GHES server version.
