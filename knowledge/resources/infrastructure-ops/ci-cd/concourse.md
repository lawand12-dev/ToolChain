---
schema_version: "2.0.0"
id: "tech:concourse"
record_revision: 2
kind: "developer_tool"
name: "Concourse"
aliases: ["Concourse CI"]
summary: "Automation platform orchestrating pipelines as resources, jobs, and tasks executed in isolated containers, favouring reproducible declarative pipeline files and explicit inputs."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "self-hosted", "ci-cd", "containers", "yaml", "workflows"]
maintainer:
  name: "Concourse community"
  type: "community"
  url: "https://concourse-ci.org"
external_ids:
  github_repo: "concourse/concourse"
links:
  official_site: "https://concourse-ci.org"
  documentation: "https://concourse-ci.org/docs/"
  repository: "https://github.com/concourse/concourse"
  changelog: "https://github.com/concourse/concourse/releases"
  pricing: null
  security_advisories: "https://github.com/concourse/concourse/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform self-hosted as web/worker components; compute and storage are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "browser", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted ATC (web/API) plus workers execute every task in containers; hosted instances are operated by users themselves."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.3.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-01-27'
    - major: '1'
      status: eol
      released_at: '2016-03-29'
      snapshot_path: "knowledge/versions/tech-concourse/1.md"
      migration_url: "https://api.github.com/repos/concourse/concourse/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2016-08-27'
      snapshot_path: "knowledge/versions/tech-concourse/2.md"
      migration_url: "https://api.github.com/repos/concourse/concourse/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2017-05-15'
      snapshot_path: "knowledge/versions/tech-concourse/3.md"
      migration_url: "https://api.github.com/repos/concourse/concourse/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2018-07-26'
      snapshot_path: "knowledge/versions/tech-concourse/4.md"
      migration_url: "https://api.github.com/repos/concourse/concourse/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2019-03-06'
      snapshot_path: "knowledge/versions/tech-concourse/5.md"
      migration_url: "https://api.github.com/repos/concourse/concourse/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2020-03-25'
      snapshot_path: "knowledge/versions/tech-concourse/6.md"
      migration_url: "https://api.github.com/repos/concourse/concourse/releases?per_page=100&page=1"
    - major: '7'
      status: unknown
      released_at: '2021-02-16'
    - major: '8'
      status: current
      released_at: '2026-01-15'
fit:
  use_when:
    - statement: "You want strictly containerised, reproducible pipelines modelled as versioned resources flowing between jobs, with a clear graph UI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully hosted CI with zero operations, or lightweight script jobs on shared VMs where Concourse's model is overhead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unlike other CI, explicit resource/version inputs make pipelines auditable, traded against self-hosting ATC/workers and YAML resource modelling."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Concourse workers execute every task step inside OCI containers (Garden/BaggageClaim or containerd backends)."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Git resources trigger pipelines on commits and pass versioned repository inputs between jobs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:postgresql"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Concourse web node requires a PostgreSQL database node for its data store."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["worker_container_runtime", "git_repository_access", "credential_store_access"]
  trust_notes: "Concourse credentials (Vault/SSH/registry) are powerful: use per-pipeline credential paths, protect the main team, and review pipeline.yml and resource webhooks."
evidence:
  - id: "ev-001"
    claim: "The concourse/concourse repository publishes Concourse under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/concourse/concourse"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Concourse documentation covers resources, jobs, tasks, pipeline syntax, fly CLI, workers, and container execution."
    source_url: "https://concourse-ci.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official concourse/concourse release v8.3.4 confirms latest stable version 8.3.4."
    source_url: "https://github.com/concourse/concourse/releases/tag/v8.3.4"
    source_tier: "tier1_official_primary"
    version_scope: "8.3.4"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official concourse/concourse releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/concourse/concourse/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official concourse/concourse releases page lists published Concourse releases used for tracked majors."
    source_url: "https://github.com/concourse/concourse/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Concourse installation documentation describes running a PostgreSQL node for the Concourse web node."
    source_url: "https://concourse-ci.org/docs/install/running-postgres/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Concourse release number is not pinned in this entry; check concourse/concourse releases before pinning."
spec:
  interface: "browser"
  install_methods: ["Docker Compose (web+worker)", "Helm chart", "concourse binary (web/worker)"]
  primary_workflows: ["resource-driven pipelines", "containerised tasks", "versioned pipeline config", "passed constraints between jobs"]
  config_files: ["pipeline.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Concourse

## Overview
Concourse is an Apache-2.0 automation platform built around one idea: work is modelled as resources (Git repos, images, files) with versions, jobs consume and produce them inside containers, and tasks are reproducible scripts. A web/worker (ATC) deployment plus the `fly` CLI manages declarative `pipeline.yml` files — deliberately unlike free-form script CI.

## When to use
- You want strictly containerised, reproducible pipelines modelled as versioned resources flowing between jobs, with a clear graph UI.

## When to avoid
- You need a fully hosted CI with zero operations, or lightweight script jobs on shared VMs where Concourse's model is overhead.

## Installation and setup
Run the supplied Docker Compose (web + worker), create the main team login, then target it with `fly`:

```bash
docker compose up -d
fly -t ci login -c http://localhost:8080
fly -t ci teams
```

## Configuration and usage
A Git resource triggers a job; `passed` constraints ensure downstream jobs only run on versions that passed upstream:

```yaml
resources:
  - name: repo
    type: git
    source: {uri: https://github.com/example/app.git, branch: main}
jobs:
  - name: test
    plan:
      - get: repo
        trigger: true
      - task: unit
        file: repo/ci/task.yml
```

## Limitations and trade-offs
- Self-hosting ATC and workers (TLS, database, credential store) is real platform work versus hosted CI.
- Resource modelling is a mindset shift; simple "just run a script" jobs feel heavier than in GitHub Actions/GitLab CI.

## Security and trust
- Workers execute fetched code: isolate them, patch images, and never run untrusted workers beside production credentials.
- Scope credentials per pipeline/team and rotate resource webhook tokens and registry passwords.

## Version notes
- Concourse follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The concourse/concourse repository publishes Concourse under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Concourse documentation covers resources, jobs, tasks, pipeline syntax, fly CLI, workers, and container execution. | concourse-ci.org | 2026-12-11 |

**Unknowns:** Latest stable Concourse release number is not pinned in this entry; check concourse/concourse releases before pinning.
