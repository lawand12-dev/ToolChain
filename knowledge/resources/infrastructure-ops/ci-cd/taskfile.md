---
schema_version: "2.0.0"
id: "tech:taskfile"
record_revision: 1
kind: "developer_tool"
name: "Taskfile"
aliases: []
summary: "Cross-platform task runner executing YAML Taskfile tasks with dependencies, variables, environment, generators, and parallel execution, as a modern Make alternative for local development and CI."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "cli-first", "ci-cd", "yaml", "workflows", "cross-platform"]
maintainer:
  name: "Task (go-task)"
  type: "community"
  url: "https://taskfile.dev"
external_ids:
  github_repo: "go-task/task"
links:
  official_site: "https://taskfile.dev"
  documentation: "https://taskfile.dev/docs/"
  repository: "https://github.com/go-task/task"
  changelog: "https://github.com/go-task/task/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source runner free to use; CI compute and cloud services are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT upstream from the go-task project; Task releases independently of the shell/CI environments it orchestrates."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.55.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2017-02-28'
    - major: '2'
      status: unknown
      released_at: '2018-03-08'
    - major: '3'
      status: current
      released_at: '2020-08-17'
fit:
  use_when:
    - statement: "You want one cross-platform Taskfile.yml for build/test/lint/deploy chores (deps, env, vars, parallel tasks) runnable identically on laptops and CI without Make/shell portability pain."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need full build-system semantics (incremental compilation graphs, packaging) — use your language build tool/Bazel there — or insist on GNU Make specifics only."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Readable YAML tasks with modern ergonomics (variables, deps, generators, dotenv) on every OS, traded against a YAML task graph instead of native build-tool integration."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:make"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Cross-platform YAML task-runner alternative to GNU Make for teams wanting dependencies/vars/parallel tasks without Makefile/shell dialect friction."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CI jobs commonly invoke `task <name>` as the single entrypoint so local and pipeline steps run identical Taskfile tasks."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "shell_commands", "outbound_network"]
  trust_notes: "Taskfile tasks execute shell commands with your local/CI credentials: review Taskfile.yml changes like scripts, pin Task versions in CI, and keep secrets out of committed task files."
evidence:
  - id: "ev-001"
    claim: "The go-task/task repository LICENSE is the MIT License text."
    source_url: "https://github.com/go-task/task/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Task documentation covers Taskfile.yml schema, tasks/dependencies, variables, env/dotenv, generators, includes, and CLI usage (task --list etc.)."
    source_url: "https://taskfile.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms go-task/task latest stable version 3.55.0 (accessed 2026-12-12)."
    source_url: https://github.com/go-task/task/releases/tag/v3.55.0
    source_tier: tier2_registry_advisory
    version_scope: "3.55.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:taskfile: versions.tracked_majors (source: https://github.com/go-task/task/releases).'
    source_url: https://github.com/go-task/task/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/go-task/task/releases?per_page=100&page=1). github releases go-task/task: major 1 last tag v1.4.4 published 2017-11-19; major 3 first tag v3.0.…'
    source_url: https://api.github.com/repos/go-task/task/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable Task release and schema-version details are not pinned here; check go-task/task releases/docs and pin the Task version/sha in CI images."
spec:
  interface: "cli"
  install_methods: ["binary releases", "Go install", "package managers (Homebrew/Chocolatey/etc.) per official docs"]
  primary_workflows: ["define tasks with deps/vars/env in Taskfile.yml", "run task graphs locally and in CI", "list/describe tasks and dry-run plans", "include/subtask-compose reusable Taskfiles"]
  config_files: ["Taskfile.yml (or Taskfile.yaml)", "included taskfiles", ".env / dotenv files referenced by tasks"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Taskfile

## Overview
Taskfile (go-task) is an MIT-licensed cross-platform task runner: projects declare tasks in `Taskfile.yml` (commands, dependencies, variables, env, generators/sources) and run them with `task <name>` identically on Linux/macOS/Windows and in CI. It aims at Make's job — build/test/lint/deploy chores — with YAML ergonomics instead of Makefile dialect and shell portability traps.

## When to use
- You want one cross-platform Taskfile.yml for build/test/lint/deploy chores (deps, env, vars, parallel tasks) runnable identically on laptops and CI without Make/shell portability pain.

## When to avoid
- You need full build-system semantics (incremental compilation graphs, packaging) — use your language build tool/Bazel there — or insist on GNU Make specifics only.

## Installation and setup
Install Task per official docs for your OS, then discover/run tasks from a project Taskfile:

```bash
task --version # after installing Task per official docs; verify method there
task --list # lists tasks from Taskfile.yml; verify flags in official docs
```

## Configuration and usage
Keep task definitions declarative and shell-light so the same file works on laptops and CI runners:

```
# Taskfile.yml (example shape only; verify schema in official docs)
version: '3'
tasks:
  test:
    deps: [build]
    cmds:
      - go test ./...
  build:
    cmds:
      - go build ./...
```

## Limitations and trade-offs
- A task runner, not a build system: no incremental-build graph, artifact packaging, or toolchain provisioning — pair it with go/npm/etc. per repo.
- YAML + Go templating can hide shell surprises (quoting, OS differences); keep commands simple and test Taskfiles in CI.

## Security and trust
- A Taskfile is executable code with your credentials: PR-review Taskfile.yml/includes like shell scripts and pin Task releases in CI.
- Inject secrets via CI env/dotenv loaded at runtime, never committed in Taskfile vars/cmds, and scope CI tokens to the jobs that need them.

## Version notes
- Task follows semver with a versioned Taskfile schema; the exact latest stable release is not pinned — check GitHub releases/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The go-task/task repository LICENSE is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | Official Task documentation covers Taskfile.yml schema, tasks/dependencies, variables, env/dotenv, generators, includes, and CLI usage (task --list etc.). | taskfile.dev | 2026-12-11 |

**Unknowns:** Latest stable Task release and schema-version details are not pinned here; check go-task/task releases/docs and pin the Task version/sha in CI images.
