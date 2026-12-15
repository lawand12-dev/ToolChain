---
schema_version: "2.0.0"
id: "tech:glab"
record_revision: 2
kind: "developer_tool"
name: "glab (GitLab CLI)"
aliases: ["gitlab cli", "glab"]
summary: "Official GitLab command-line client for issues, merge requests, pipelines, and repositories from the terminal and CI scripts."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "cli-first", "terminal", "ci-cd"]
maintainer:
  name: "GitLab"
  type: "company"
  url: "https://about.gitlab.com"
external_ids:
  github_repo: "gitlab-org/cli"
links:
  official_site: "https://docs.gitlab.com/cli/"
  documentation: "https://docs.gitlab.com/cli/commands/"
  repository: "https://gitlab.com/gitlab-org/cli"
  changelog: "https://gitlab.com/gitlab-org/cli/-/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI maintained by GitLab."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  note: "The `gh`-equivalent for GitLab: merge requests, issues, pipelines, and CI jobs from the shell."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.139.0
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Your forge is GitLab and you create/review merge requests, inspect pipelines, or script issue work from the terminal.", evidence_ids: ["ev-002"]}
    - {statement: "You need pipeline and job control in scripts without hand-writing GitLab REST calls.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your forge is GitHub, where `gh` is the corresponding CLI, or Bitbucket with its own tooling.", evidence_ids: ["ev-002"]}
    - {statement: "You need a full GitLab administration surface beyond repository/MR/CI workflows.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Terminal-native GitLab merge-request and pipeline workflows, traded against GitLab-only scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "glab extends a local git working tree with GitLab merge requests, issues, and pipelines.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gh-cli", relation: "alternative_to", conditions: "glab is the GitLab counterpart of the GitHub CLI: same forge-CLI workflow shape, different host.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:gitlab-ci"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "glab works with GitLab CI/CD pipelines when managing merge requests, issues, and pipeline jobs from the command line."
    status: "verified"
    evidence_ids: ["ev-002", "ev-004"]
security:
  execution_model: "local_code"
  permissions_required: ["outbound_network", "api_token_storage"]
  trust_notes: "glab stores API tokens for GitLab hosts; use scoped tokens, `glab auth login`, and never commit token files."
evidence:
  - {id: "ev-001", claim: "GitLab's official gitlab-org/cli repository publishes glab under the MIT licence.", source_url: "https://gitlab.com/gitlab-org/cli", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GitLab documentation covers glab installation, authentication, and commands for issues, merge requests, and pipelines.", source_url: "https://docs.gitlab.com/cli/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official gitlab-org/cli release v1.139.0 confirms glab latest stable version 1.139.0."
    source_url: "https://gitlab.com/gitlab-org/cli/-/releases/v1.139.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.139.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official GitLab documentation covers CI/CD pipelines for repositories."
    source_url: "https://docs.gitlab.com/ci/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitLab releases before citing one."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "winget", "binary_release", "go_install"]
  primary_workflows: ["merge_request_management", "issue_management", "pipeline_operations", "repository_operations"]
  config_files: ["~/.config/glab-cli/config.yml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# glab (GitLab CLI)

## Overview

glab is GitLab's official CLI: the counterpart to GitHub's `gh` for GitLab-hosted projects. It manages merge requests (create, review, merge), issues, pipelines and jobs, releases, and some repository operations from the terminal. Configuration and authentication are per GitLab host, including self-managed instances.

## When to use

- Your forge is GitLab and you create/review merge requests, inspect pipelines, or script issue work from the terminal.
- You need pipeline and job control in scripts without hand-writing GitLab REST calls.

## When to avoid

- Your forge is GitHub, where `gh` is the corresponding CLI, or Bitbucket with its own tooling.
- You need a full GitLab administration surface beyond repository/MR/CI workflows.

## Installation and setup

Install glab and authenticate:

```bash
brew install glab
glab auth login
```

## Configuration and usage

Typical merge-request flow from a feature branch:

```bash
glab mr create --title "Add cache" --description "Bounds cache size"
glab mr list --assignee=@me
glab ci status
```

Run `glab mr diff`, `glab issue list`, and `glab pipeline ci view` for review workflows; use `--repo` or run inside a clone to target a project.

## Limitations and trade-offs

- GitLab-only: command flags and concepts mirror `gh` but do not transfer to GitHub-hosted repos.
- Self-managed GitLab versions may lag SaaS features; pin glab versions that support your instance.
- Broad admin tasks still need the GitLab UI or API directly.

## Security and trust

- Tokens from `glab auth login` grant API access to GitLab; prefer OAuth/scoped personal tokens and rotate them.
- Scripts using glab inherit your credentials: run them only on trusted runners and mask token variables.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitLab (MIT).
- Keep glab and your GitLab instance versions compatible, especially for self-managed deployments.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | glab repository and MIT licence | gitlab.com | 2026-12-11 |
| `ev-002` | Official GitLab CLI documentation | docs.gitlab.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitLab releases before citing one.
