---
schema_version: "2.0.0"
id: "tech:skaffold"
record_revision: 2
kind: "developer_tool"
name: "Skaffold"
aliases: []
summary: "Google's CLI for continuous Kubernetes development loops that builds and pushes container images, deploys manifests or Helm charts, and rebuilds on file changes."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "kubernetes", "cli-first", "ci-cd"]
maintainer:
  name: "GoogleContainerTools (Google)"
  type: "company"
  url: "https://cloud.google.com"
external_ids:
  github_repo: "GoogleContainerTools/skaffold"
links:
  official_site: "https://skaffold.dev"
  documentation: "https://skaffold.dev/docs/"
  repository: "https://github.com/GoogleContainerTools/skaffold"
  changelog: "https://github.com/GoogleContainerTools/skaffold/releases"
  pricing: null
  security_advisories: "https://github.com/GoogleContainerTools/skaffold/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; cluster and registry costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Skaffold v2 is the current major line; the skaffold.yaml schema version must match your installed CLI."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.26.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-03-05'
    - major: '1'
      status: unknown
      released_at: '2019-11-07'
    - major: '2'
      status: current
      released_at: '2022-10-20'
fit:
  use_when:
    - statement: "You develop services on local or shared Kubernetes and want one command to build, push, deploy, watch files, and stream logs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your workflow is plain Docker Compose with no Kubernetes target, or production deploys must stay purely GitOps-pull with no local CLI."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, standardised dev inner loop across builders and deployers, traded against skaffold.yaml schema churn and profile complexity."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Skaffold builds images and applies manifests or Helm charts to the kubeconfig-selected Kubernetes cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Skaffold can deploy Helm charts as its deployment step, injecting built image tags into chart values."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Skaffold can build container images with its Docker builder."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["docker_or_builder_access", "kubeconfig_access", "registry_credentials"]
  trust_notes: "Skaffold runs build commands and applies manifests with your kubeconfig: use a dev namespace/context by default and never point profiles at production without review."
evidence:
  - id: "ev-001"
    claim: "The GoogleContainerTools/skaffold repository publishes Skaffold under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/GoogleContainerTools/skaffold"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Skaffold documentation covers build/deploy pipelines, skaffold.yaml, profiles, file watching, and supported builders and deployers."
    source_url: "https://skaffold.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official GoogleContainerTools/skaffold release v2.26.0 confirms latest stable version 2.26.0 (accessed 2026-12-12)."
    source_url: "https://github.com/GoogleContainerTools/skaffold/releases/tag/v2.26.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.26.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official GoogleContainerTools/skaffold releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/GoogleContainerTools/skaffold/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GoogleContainerTools/skaffold releases page lists 2.x releases with their publication dates."
    source_url: "https://github.com/GoogleContainerTools/skaffold/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Skaffold documentation lists Docker among Skaffold's builder types."
    source_url: "https://skaffold.dev/docs/builders/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Skaffold release and current skaffold.yaml schema version are not pinned here; check releases and `skaffold diagnose` before pinning."
spec:
  interface: "cli"
  install_methods: ["binary release", "homebrew", "choco"]
  primary_workflows: ["build and deploy loop", "file-watch rebuild", "profiles per environment", "log tailing"]
  config_files: ["skaffold.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Skaffold

## Overview
Skaffold is Google's open-source CLI for the Kubernetes development inner loop: one `skaffold dev` builds your images (Docker, Buildpacks, Kaniko, and others), pushes them to a registry or local cluster, deploys via kubectl manifests or Helm, watches files for rebuild/redeploy, and tails logs. Profiles adapt the same pipeline per environment.

## When to use
- You develop services on local or shared Kubernetes and want one command to build, push, deploy, watch files, and stream logs.

## When to avoid
- Your workflow is plain Docker Compose with no Kubernetes target, or production deploys must stay purely GitOps-pull with no local CLI.

## Installation and setup
Install the binary, confirm it can reach your dev cluster, and run `skaffold dev` from the directory containing `skaffold.yaml`:

```bash
brew install skaffold
skaffold version
skaffold run
```

## Configuration and usage
A minimal pipeline builds one image and applies plain manifests; switch the deployer to Helm when charts are the unit of release:

```yaml
apiVersion: skaffold/v4beta13
kind: Config
metadata:
  name: my-app
build:
  artifacts:
    - image: my-app
      docker:
        dockerfile: Dockerfile
deploy:
  kubectl:
    manifests:
      - k8s/*.yaml
```

## Limitations and trade-offs
- The `skaffold.yaml` schema evolves between majors; CI must pin the CLI version to the schema in Git.
- Magic image-tag injection is convenient locally but can surprise teams expecting immutable GitOps manifests.

## Security and trust
- Run Skaffold against a dev context/namespace by default; its manifests and build hooks execute with your credentials.
- Keep registry push credentials out of `skaffold.yaml`; use the builder's normal credential chain.

## Version notes
- Skaffold follows semver on the 2.x line; the exact latest stable release and schema version are not pinned in this entry — check releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GoogleContainerTools/skaffold repository publishes Skaffold under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Skaffold documentation covers build/deploy pipelines, skaffold.yaml, profiles, file watching, and supported builders and deployers. | skaffold.dev | 2026-12-11 |

**Unknowns:** Latest stable Skaffold release and current skaffold.yaml schema version are not pinned here; check releases and `skaffold diagnose` before pinning.
