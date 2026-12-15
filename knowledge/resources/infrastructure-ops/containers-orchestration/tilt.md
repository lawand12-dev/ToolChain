---
schema_version: "2.0.0"
id: "tech:tilt"
record_revision: 2
kind: "developer_tool"
name: "Tilt"
aliases: []
summary: "Local Kubernetes development tool that watches files, rebuilds and redeploys services, streams combined logs, and provides a web UI replacing manual build and kubectl loops."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "cli-first", "local-first"]
maintainer:
  name: "Tilt community"
  type: "community"
  url: "https://tilt.dev"
external_ids:
  github_repo: "tilt-dev/tilt"
links:
  official_site: "https://tilt.dev"
  documentation: "https://docs.tilt.dev/"
  repository: "https://github.com/tilt-dev/tilt"
  changelog: "https://github.com/tilt-dev/tilt/releases"
  pricing: null
  security_advisories: "https://github.com/tilt-dev/tilt/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source tool; local or cloud Kubernetes cluster costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "Starlark"]
software_status:
  state: "active"
  replaced_by: null
  note: "Tilt is a local development-loop tool; it is not a production deployment controller."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.38.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-10-24"
fit:
  use_when:
    - statement: "You develop multiple services on local Kubernetes and want automatic rebuild/redeploy, dependency-aware ordering, and one log view."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a CI or production deployment system, or your stack never runs on Kubernetes even locally."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Best-in-class local microservice inner loop, traded against a Starlark Tiltfile and a local-cluster assumption."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tilt builds images and applies manifests to the kubeconfig-selected local or remote development cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kind"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tilt is commonly paired with a local kind (or Docker Desktop/k3d) cluster for the development loop."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tiltfile helm() renders a Helm chart with helm template and deploys the resulting Kubernetes YAML with k8s_yaml."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["docker_access", "kubeconfig_access"]
  trust_notes: "Tiltfiles execute arbitrary local commands and apply manifests with your kubeconfig: run Tilt only on trusted checkouts and against a dev cluster."
evidence:
  - id: "ev-001"
    claim: "The tilt-dev/tilt repository publishes Tilt under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/tilt-dev/tilt"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Tilt documentation covers the Tiltfile API, docker_build, k8s_yaml, live update, log streaming, and the web UI."
    source_url: "https://docs.tilt.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official tilt-dev/tilt release tag v0.38.0 confirms latest stable version 0.38.0."
    source_url: "https://github.com/tilt-dev/tilt/releases/tag/v0.38.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.38.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official tilt-dev/tilt releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/tilt-dev/tilt/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Tilt documentation states Tilt supports Helm out of the box, and the helm() built-in runs helm template on a chart and deploys the YAML with k8s_yaml."
    source_url: "https://docs.tilt.dev/helm.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Tilt release number is not pinned in this entry; check tilt-dev/tilt releases before pinning a version."
spec:
  interface: "tui"
  install_methods: ["binary release (install script)", "homebrew", "choco"]
  primary_workflows: ["file-watch rebuild and redeploy", "live log tailing", "service dependency ordering", "local resource controls"]
  config_files: ["Tiltfile"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Tilt

## Overview
Tilt automates the local Kubernetes inner loop: a Starlark `Tiltfile` declares images, manifests, and local commands; Tilt watches files, rebuilds and redeploys only affected services in dependency order, and presents combined logs plus per-service controls in a terminal/web UI. It replaces the manual save-build-push-apply-repeat cycle for microservice development.

## When to use
- You develop multiple services on local Kubernetes and want automatic rebuild/redeploy, dependency-aware ordering, and one log view.

## When to avoid
- You need a CI or production deployment system, or your stack never runs on Kubernetes even locally.

## Installation and setup
Install the binary, start your local cluster (kind/Docker Desktop), then run `tilt up` in the project root:

```bash
curl -fsSL https://raw.githubusercontent.com/tilt-dev/tilt/master/scripts/install.sh | bash
tilt version
tilt up
```

## Configuration and usage
A minimal `Tiltfile` builds one image, applies its manifests, and forwards a port for local access:

```python
docker_build('my-app', '.')
k8s_yaml('k8s/deployment.yaml')
k8s_resource('my-app', port_forwards=['8080:8080'])
```

## Limitations and trade-offs
- Tiltfiles are executable local code with a learning curve; shared Starlark extensions add their own maintenance.
- The model assumes a reachable dev cluster; production delivery still belongs to GitOps/CI systems.

## Security and trust
- Never run `tilt up` from an untrusted checkout or pointing at a production kubeconfig.
- Local commands in the Tiltfile run with your user privileges; review them like shell scripts.

## Version notes
- Tilt follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The tilt-dev/tilt repository publishes Tilt under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Tilt documentation covers the Tiltfile API, docker_build, k8s_yaml, live update, log streaming, and the web UI. | docs.tilt.dev | 2026-12-11 |

**Unknowns:** Latest stable Tilt release number is not pinned in this entry; check tilt-dev/tilt releases before pinning a version.
