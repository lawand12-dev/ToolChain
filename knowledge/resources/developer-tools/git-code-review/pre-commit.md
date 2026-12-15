---
schema_version: "2.0.0"
id: "tech:pre-commit"
record_revision: 2
kind: "developer_tool"
name: "pre-commit"
aliases: ["pre-commit framework"]
summary: "Framework for managing pre-commit hooks written in Python: declare checks in YAML and run them locally pre-commit and in CI so failures surface before review."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "terminal", "cli-first", "python", "testing", "linting", "ci-cd", "local-first"]
maintainer:
  name: "pre-commit contributors"
  type: "community"
  url: "https://github.com/pre-commit/pre-commit"
external_ids:
  github_repo: "pre-commit/pre-commit"
links:
  official_site: "https://pre-commit.com/"
  documentation: "https://pre-commit.com/hooks.html"
  repository: "https://github.com/pre-commit/pre-commit"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Mature Python framework (by Anthony Sottile and contributors) standardising hook declaration in `.pre-commit-config.yaml`."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.7.0"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2017-09-07'
    - major: '2'
      status: eol
      released_at: '2020-01-29'
      snapshot_path: "knowledge/versions/tech-pre-commit/2.md"
      migration_url: "https://api.github.com/repos/pre-commit/pre-commit/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2023-01-24'
    - major: '4'
      status: current
      released_at: '2024-10-05'
fit:
  use_when:
    - {statement: "You want the same lint/format/check suite to run locally on every commit and again in CI, declared in one YAML file.", evidence_ids: ["ev-002"]}
    - {statement: "Your repo mixes Python, JS, Rust, and shell checks and you need one universal hook runner.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You already enforce everything in CI and never want local hooks; install steps and hook environments are then pure overhead.", evidence_ids: ["ev-002"]}
    - {statement: "Hooks must run with zero setup on contributors' machines; pre-commit creates per-hook environments on first run.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "One declarative config unifying local hooks and CI checks, traded against per-hook environment downloads and YAML maintenance.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "pre-commit installs Git hooks that run your declared checks before commits; Git provides the hook points and staged-file filtering.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "requires", conditions: "pre-commit is a Python tool that requires Python 3 to run hook frameworks.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:github-actions", relation: "works_with", conditions: "pre-commit checks can run as a step in GitHub Actions workflows to enforce hooks in continuous integration.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "pre-commit hooks execute arbitrary code from your config and third-party hook repos; pin hook revisions, review new hooks like dependencies, and never run untrusted configs with write credentials present."
evidence:
  - {id: "ev-001", claim: "The official pre-commit/pre-commit repository publishes pre-commit under the MIT licence as a framework for managing pre-commit hooks.", source_url: "https://github.com/pre-commit/pre-commit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official pre-commit documentation documents pre-commit's official product/documentation surface.", source_url: "https://pre-commit.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pre-commit/pre-commit release v4.7.0 confirms pre-commit version 4.7.0.", "source_url": "https://github.com/pre-commit/pre-commit/releases/tag/v4.7.0", "source_tier": "tier1_official_primary", "version_scope": "4.7.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official pre-commit/pre-commit releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/pre-commit/pre-commit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pre-commit/pre-commit releases page lists versioned pre-commit releases."
    source_url: "https://github.com/pre-commit/pre-commit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check pre-commit.com or GitHub releases before citing one."
  - "First run downloads hook environments per repository revision; air-gapped setups need a prepared cache/mirror."
spec:
  interface: "cli"
  install_methods: ["pipx", "pip", "homebrew"]
  primary_workflows: ["git_hook_management", "pre_commit_checks", "ci_lint_gates", "repo_wide_hygiene_checks"]
  config_files: [".pre-commit-config.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# pre-commit

## Overview
pre-commit is a framework for managing pre-commit hooks: you declare repositories of hooks (formatters, linters, secret scanners, file fixers) in `.pre-commit-config.yaml`, and the tool builds isolated environments per hook, runs them against staged files on `git commit`, and typically runs the identical command in CI. Because hooks are real repositories with revisions pinned in YAML, the check suite is reviewable, reproducible, and language-agnostic.

## When to use
- You want the same lint/format/check suite to run locally on every commit and again in CI, declared in one YAML file.
- Your repo mixes Python, JS, Rust, and shell checks and you need one universal hook runner.

## When to avoid
- You already enforce everything in CI and never want local hooks; install steps and hook environments are then pure overhead.
- Hooks must run with zero setup on contributors' machines; pre-commit creates per-hook environments on first run.

## Installation and setup
Install pre-commit with the package manager for your platform:
```bash
pipx install pre-commit
pre-commit --version
```

## Configuration and usage
Declare hooks with pinned revisions in `.pre-commit-config.yaml`, install the git hook, and run the full suite once to smoke-test:
```bash
cat > .pre-commit-config.yaml <<'YAML'
repos: []
YAML
pre-commit install && pre-commit run --all-files
```

## Limitations and trade-offs
- First run per hook downloads/builds an environment; offline or proxied environments need cache planning.
- Hook repos are supply-chain dependencies: revisions must be pinned and updated deliberately.
- Over-broad hooks slow commits; scope `files`/`exclude` per hook to keep the local loop fast.

## Security and trust
- Hooks run code with your credentials; treat `.pre-commit-config.yaml` changes like dependency changes in review.
- CI runs the same hooks with CI tokens available; keep write-capable hooks out of untrusted-fork PR contexts.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of pre-commit/pre-commit for the current release.
- pre-commit is MIT-licensed; each hook repository carries its own licence and pin.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | pre-commit repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official pre-commit documentation | pre-commit.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check pre-commit.com or GitHub releases before citing one. First run downloads hook environments per repository revision; air-gapped setups need a prepared cache/mirror.
