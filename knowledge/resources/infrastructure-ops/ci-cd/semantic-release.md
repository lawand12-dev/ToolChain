---
schema_version: "2.0.0"
id: "tech:semantic-release"
record_revision: 2
kind: "developer_tool"
name: "semantic-release"
aliases: []
summary: "Automated versioning and release CLI analysing Git commits since the last release to determine the next semver, generate notes, tag, and publish artefacts via plugins."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "ci-cd", "git", "cli-first", "javascript", "nodejs"]
maintainer:
  name: "semantic-release contributors"
  type: "community"
  url: "https://semantic-release.github.io/semantic-release/"
external_ids:
  github_repo: "semantic-release/semantic-release"
links:
  official_site: "https://semantic-release.github.io/semantic-release/"
  documentation: "https://github.com/semantic-release/semantic-release/blob/master/README.md"
  repository: "https://github.com/semantic-release/semantic-release"
  changelog: "https://github.com/semantic-release/semantic-release/releases"
  pricing: null
  security_advisories: "https://github.com/semantic-release/semantic-release/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI free to run in CI; registry/hosting and CI runner costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT-licensed upstream that versions itself and its consumers by analysed commits; pin the tool and plugin versions per repo."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.0.2"
  lts: null
  tracked_majors:
    - major: '15'
      status: eol
      released_at: '2018-09-07'
    - major: '16'
      status: eol
      released_at: '2020-01-09'
      snapshot_path: "knowledge/versions/tech-semantic-release/16.md"
      migration_url: "https://api.github.com/repos/semantic-release/semantic-release/releases?per_page=100&page=1"
    - major: '17'
      status: eol
      released_at: '2020-01-27'
      snapshot_path: "knowledge/versions/tech-semantic-release/17.md"
      migration_url: "https://api.github.com/repos/semantic-release/semantic-release/releases?per_page=100&page=1"
    - major: '18'
      status: eol
      released_at: '2021-09-17'
      snapshot_path: "knowledge/versions/tech-semantic-release/18.md"
      migration_url: "https://api.github.com/repos/semantic-release/semantic-release/releases?per_page=100&page=1"
    - major: '19'
      status: eol
      released_at: '2022-01-18'
      snapshot_path: "knowledge/versions/tech-semantic-release/19.md"
      migration_url: "https://api.github.com/repos/semantic-release/semantic-release/releases?per_page=100&page=1"
    - major: '20'
      status: eol
      released_at: '2023-01-06'
      snapshot_path: "knowledge/versions/tech-semantic-release/20.md"
      migration_url: "https://api.github.com/repos/semantic-release/semantic-release/releases?per_page=100&page=1"
    - major: '21'
      status: eol
      released_at: '2023-03-24'
      snapshot_path: "knowledge/versions/tech-semantic-release/21.md"
      migration_url: "https://api.github.com/repos/semantic-release/semantic-release/releases?per_page=100&page=1"
    - major: '22'
      status: eol
      released_at: '2023-09-16'
      snapshot_path: "knowledge/versions/tech-semantic-release/22.md"
      migration_url: "https://api.github.com/repos/semantic-release/semantic-release/releases?per_page=100&page=1"
    - major: '23'
      status: unknown
      released_at: '2024-01-12'
    - major: '24'
      status: unknown
      released_at: '2024-05-31'
    - major: '25'
      status: unknown
      released_at: '2025-10-15'
    - major: '26'
      status: current
      released_at: '2026-11-16'
fit:
  use_when:
    - statement: "You publish packages/apps from Git and want commit-driven semver bumps, changelogs, tags, and GitHub/npm releases without manual version editing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your releases are manual/scheduled enterprise trains, commit messages are uncontrolled free text, or you need human approval gates between version computation and publishing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fully automated Conventional-Commits versioning/publishing, traded against strict commit discipline and powerful release credentials in CI."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "semantic-release reads commit history/tags on release branches and creates the next Git tag/release from analysed Conventional Commits."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Runs in GitHub Actions (or other CI) with GitHub/npm tokens to publish releases and artefacts from the default branch."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The official @semantic-release/npm plugin publishes npm packages as part of semantic-release pipelines."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["git_push", "github_token", "registry_token", "ci_secrets"]
  trust_notes: "The CI job can tag and publish as your project: use protected branches, least-privilege tokens (prefer OIDC/trusted publishing), pin actions/plugins, and audit release workflows like deployment code."
evidence:
  - id: "ev-001"
    claim: "The semantic-release/semantic-release repository LICENSE is the MIT License text."
    source_url: "https://github.com/semantic-release/semantic-release/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official semantic-release documentation/README covers commit analysis, release branches, plugins (GitHub/npm/changelog/exec), and configuration."
    source_url: "https://github.com/semantic-release/semantic-release/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official semantic-release/semantic-release release v26.0.2 confirms latest stable version 26.0.2 (accessed 2026-12-12)."
    source_url: "https://github.com/semantic-release/semantic-release/releases/tag/v26.0.2"
    source_tier: "tier1_official_primary"
    version_scope: "26.0.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official semantic-release/semantic-release releases page publishes the 26.x release history used for tracked majors."
    source_url: "https://github.com/semantic-release/semantic-release/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official semantic-release/semantic-release releases page lists versioned releases with their publication dates."
    source_url: "https://github.com/semantic-release/semantic-release/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @semantic-release/npm plugin repository describes the plugin to publish an npm package."
    source_url: "https://github.com/semantic-release/npm"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable semantic-release/plugin versions are not pinned here; check semantic-release/semantic-release releases and pin tool/plugin versions per repo."
spec:
  interface: "cli"
  install_methods: ["npm install --save-dev semantic-release", "npx semantic-release"]
  primary_workflows: ["analyse commits since last tag", "compute next semver and notes", "tag and create GitHub release", "publish artefacts via plugins (npm/Docker/etc.)"]
  config_files: [".releaserc.json", ".releaserc.yml", "package.json release key"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# semantic-release

## Overview
semantic-release is an MIT-licensed Node.js CLI that automates versioning and publishing: it analyses Git commits since the last tag (Conventional Commits by default), computes the next semver, generates release notes/changelogs, creates the tag/GitHub release, and publishes artefacts through plugins such as GitHub, npm, and changelog generators — typically running in CI on the release branch.

## When to use
- You publish packages/apps from Git and want commit-driven semver bumps, changelogs, tags, and GitHub/npm releases without manual version editing.

## When to avoid
- Your releases are manual/scheduled enterprise trains, commit messages are uncontrolled free text, or you need human approval gates between version computation and publishing.

## Installation and setup
Install as a dev dependency, add Conventional-Commits discipline, and configure plugins/tokens in CI:

```bash
npm install --save-dev --save-exact semantic-release
npx semantic-release --dry-run
```

## Configuration and usage
A minimal `.releaserc.json` wires changelog/commit-analyzer/release-notes plus GitHub publishing; tokens come from CI secrets:

```json
{
  "branches": ["main"],
  "plugins": [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    "@semantic-release/changelog",
    "@semantic-release/git",
    "@semantic-release/github"
  ]
}
```

## Limitations and trade-offs
- Garbage commits in, wrong version out: `feat:`/`fix:`/`BREAKING CHANGE` conventions must be enforced (linting/rebase) or releases miscount.
- Monorepos, release branches, and backports complicate the single-package model — use per-package configs/tools (e.g. Changesets) there.

## Security and trust
- Release jobs hold publish power: prefer OIDC trusted publishing/short-lived tokens, pin Actions and plugins, protect release branches, and never run untrusted fork code with release secrets.
- Dry-run first on a new repo and inspect the computed notes/tags before enabling publishing on `main`.

## Version notes
- semantic-release follows semver and versions itself by commits; the exact latest stable release is not pinned — check GitHub releases and pin tool/plugin versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The semantic-release/semantic-release repository LICENSE is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | Official semantic-release documentation/README covers commit analysis, release branches, plugins (GitHub/npm/changelog/exec), and configuration. | github.com | 2026-12-11 |

**Unknowns:** Latest stable semantic-release/plugin versions are not pinned here; check semantic-release/semantic-release releases and pin tool/plugin versions per repo.
