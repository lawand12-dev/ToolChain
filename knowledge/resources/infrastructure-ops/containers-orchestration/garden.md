---
schema_version: "2.0.0"
id: "tech:garden"
record_revision: 2
kind: "developer_tool"
name: "Garden"
aliases: []
summary: "DevOps automation CLI for Kubernetes development and testing: builds, deploys, and tests are declared in garden.yml and run via an action graph with caching and sync-mode live reload."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "cli-first", "ci-cd", "testing"]
maintainer:
  name: "Garden"
  type: "company"
  url: "https://garden.io"
external_ids:
  github_repo: "garden-io/garden"
links:
  official_site: "https://garden.io"
  documentation: "https://github.com/garden-io/garden/blob/main/README.md"
  repository: "https://github.com/garden-io/garden"
  changelog: "https://github.com/garden-io/garden/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source core is free; Garden Cloud hosted services are separate and their pricing is not pinned here."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "MPL-2.0 upstream (garden-io/garden) with Garden Cloud services on top; exact latest stable release is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.14.20"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-07-17"
fit:
  use_when:
    - statement: "You want production-like environments on demand with the same garden.yml workflows for local development, CI, and per-PR previews on Kubernetes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have a simple local-only stack (Docker Compose suffices), no Kubernetes target, or cannot model builds/deploys/tests as Garden actions and dependencies."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One declared action graph with smart caching and sync-mode reload across every stage, traded against learning Garden kinds/plugins and its config framework."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Garden's Kubernetes plugin deploys/tests workloads on a cluster; other plugins (Terraform/Pulumi/container) execute the remaining action types."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:tilt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Alternative Kubernetes dev-loop automation: Garden declares Build/Deploy/Test kinds with caching and CI/preview parity, where Tilt focuses on local live-reload against a cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Garden README example deploys a Helm chart through a Deploy action of type helm."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubeconfig_credentials", "cluster_roles", "filesystem_access", "cloud_credentials"]
  trust_notes: "Garden runs builds/deploys/tests with your cluster and cloud credentials from a standalone binary: pin plugin/action versions, scope kubeconfig/cloud roles per environment, and review garden.yml changes like pipeline code."
evidence:
  - id: "ev-001"
    claim: "The garden-io/garden repository LICENSE.md is the Mozilla Public License 2.0 text; the README states Garden is licensed under MPL-2.0."
    source_url: "https://github.com/garden-io/garden/blob/main/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official README: Garden is configured via garden.yml Build/Deploy/Test kinds, runs `garden deploy`/`garden test`/`garden dev` (sync mode), caches results, and uses Kubernetes/Terraform/Pulumi plugins."
    source_url: "https://github.com/garden-io/garden/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official garden-io/garden release 0.14.20 confirms version 0.14.20 exists as a published GitHub release."
    source_url: "https://github.com/garden-io/garden/releases/tag/0.14.20"
    source_tier: "tier1_official_primary"
    version_scope: "0.14.20"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official garden-io/garden releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/garden-io/garden/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Garden README example configuration includes a Deploy action of type helm deploying a Bitnami PostgreSQL chart."
    source_url: "https://raw.githubusercontent.com/garden-io/garden/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Garden release, plugin version compatibility, and Garden Cloud pricing/limits are not pinned here; check official Garden docs/releases."
spec:
  interface: "cli"
  install_methods: ["binary releases per official docs", "package managers per official docs"]
  primary_workflows: ["garden dev sync-mode live reload of running services", "garden build/deploy/test from the declared action graph", "garden deploy --env preview preview environments in CI"]
  config_files: ["project.garden.yml", "module *.garden.yml files (Build/Deploy/Test kinds)"]
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# Garden

## Overview
Garden is a DevOps automation CLI for developing and testing Kubernetes applications: the whole stack (builds, deploys, tests, tasks) is declared in `garden.yml` files — split between a project config and per-module configs — and executed as a dependency action graph with smart result caching. The same configuration and commands (`garden deploy`, `garden test`, `garden dev`) run locally, in CI, and for per-PR preview environments, and sync mode live-reloads changed services while you work.

## When to use
- You want production-like environments on demand with the same garden.yml workflows for local development, CI, and per-PR previews on Kubernetes.

## When to avoid
- You have a simple local-only stack (Docker Compose suffices), no Kubernetes target, or cannot model builds/deploys/tests as Garden actions and dependencies.

## Installation and setup
Install the `garden` binary for your OS per official docs, describe the project in `project.garden.yml` plus module configs, then run the action graph:

```bash
garden --version # after installing per official docs; verify commands in official docs
garden deploy # build + deploy the declared actions
garden dev # interactive dev loop with sync-mode live reload
```

## Configuration and usage
Declare each piece once as a typed kind with explicit dependencies; Garden orders and caches execution from the graph:

```yaml
kind: Build
name: api
type: container
source:
  path: ./api
---
kind: Deploy
name: api
type: kubernetes
dependencies: [build.api]
spec:
  manifestFiles: [./manifests/api/**/*]
---
kind: Test
name: integ
type: container
dependencies: [deploy.api]
spec:
  args: [npm, run, test:integ]
```

## Limitations and trade-offs
- The action graph/kind/plugin model is a framework to learn: debugging cache misses or dependency ordering means reasoning about Garden's graph, not just shell scripts.
- How an action executes depends on its plugin (Kubernetes is the most popular; Terraform/Pulumi/container plugins also exist), so plugin versions become part of your reproducibility surface.

## Security and trust
- Garden executes deploys/tests with your kubeconfig and cloud credentials: use per-environment, least-privilege credentials and keep secrets out of garden.yml (inject via cluster/CI secret stores).
- Treat `*.garden.yml` changes like pipeline code — review plugin/action changes in PRs, since a config edit can repoint deploys to another environment.

## Version notes
- Garden Core is a standalone binary following semver; the exact latest stable release, plugin/minor compatibility, and Garden Cloud terms are not pinned — check official releases/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The garden-io/garden repository LICENSE.md is the Mozilla Public License 2.0 text; the README states Garden is licensed under MPL-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official README: Garden is configured via garden.yml Build/Deploy/Test kinds, runs `garden deploy`/`garden test`/`garden dev` (sync mode), caches results, and uses Kubernetes/Terraform/Pulumi plugins. | github.com | 2026-12-11 |

**Unknowns:** Latest stable Garden release, plugin version compatibility, and Garden Cloud pricing/limits are not pinned here; check official Garden docs/releases.
