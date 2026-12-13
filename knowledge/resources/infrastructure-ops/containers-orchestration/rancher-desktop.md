---
schema_version: "2.0.0"
id: "tech:rancher-desktop"
record_revision: 1
kind: "developer_tool"
name: "Rancher Desktop"
aliases: []
summary: "Apache-2.0 desktop app running a local Kubernetes cluster and container builds/runs through Docker-compatible or containerd-backed workloads for development on macOS, Windows, and Linux."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "desktop", "cli-first"]
maintainer:
  name: "Rancher"
  type: "company"
  url: "https://www.rancher.com"
external_ids:
  github_repo: "rancher-sandbox/rancher-desktop"
links:
  official_site: "https://rancherdesktop.io"
  documentation: "https://docs.rancherdesktop.io/"
  repository: "https://github.com/rancher-sandbox/rancher-desktop"
  changelog: "https://github.com/rancher-sandbox/rancher-desktop/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source desktop app free to use; your workstation and any clusters it connects to are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream from Rancher/SUSE sandbox; bundled Kubernetes/containerd versions release with the app and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.25.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-05-03"
    - major: '1'
      status: current
      released_at: "2022-01-26"
fit:
  use_when:
    - statement: "You develop Kubernetes workloads locally and want one desktop app providing a local cluster plus container build/run (dockerd/moby or containerd) without a cloud VM."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need production-grade multi-node clusters, a server-hosted Rancher management plane, or headless/CI Kubernetes (use kind/k3s/minikube there)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Friendly local K8s-plus-containers on your laptop, traded against VM resource use and bundled-version skew versus your real clusters."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rancher Desktop provisions a local single-node Kubernetes cluster (k3s-based) reachable via the merged kubeconfig."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Local container/Kubernetes desktop alternative to Docker Desktop for teams preferring an Apache-2.0, containerd-capable option."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:colima"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Local Kubernetes/container development alternative to Colima for GUI-preferring macOS/Windows/Linux developers."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_vm", "kubeconfig_access", "filesystem_access"]
  trust_notes: "Rancher Desktop runs a local VM and merges kubeconfigs: keep local cluster resources modest, review dashboard/exposure settings, and do not point production admin contexts at test workloads by habit."
evidence:
  - id: "ev-001"
    claim: "The rancher-sandbox/rancher-desktop repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/rancher-sandbox/rancher-desktop/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Rancher Desktop documentation covers installing on macOS/Windows/Linux, container-engine choice (dockerd/containerd), starting the local Kubernetes cluster, and `nerdctl`/`docker`/`kubectl` usage."
    source_url: "https://docs.rancherdesktop.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms rancher-sandbox/rancher-desktop latest stable version 1.25.0 (accessed 2026-12-12)."
    source_url: https://github.com/rancher-sandbox/rancher-desktop/releases/tag/v1.25.0
    source_tier: tier2_registry_advisory
    version_scope: "1.25.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rancher-desktop: versions.tracked_majors (source: https://github.com/rancher-sandbox/rancher-desktop/releases).'
    source_url: https://github.com/rancher-sandbox/rancher-desktop/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable Rancher Desktop release and its bundled Kubernetes/containerd versions are not pinned here; check rancher-sandbox/rancher-desktop releases and docs before pinning team setups."
spec:
  interface: "gui"
  install_methods: ["official installers (macOS/Windows/Linux)", "package managers per official docs"]
  primary_workflows: ["start/stop a local Kubernetes cluster from the tray app", "build/run containers with dockerd or nerdctl/containerd", "use merged kubeconfig with kubectl/Helm", "forward ports and reset the local cluster"]
  config_files: ["Rancher Desktop preferences (rdctl settings)", "~/.kube/config (merged context)", "containerd/png configuration per docs"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Rancher Desktop

## Overview
Rancher Desktop is Rancher's Apache-2.0 desktop application for local development: a tray app that boots a lightweight VM running a single-node Kubernetes cluster (k3s-based) plus container tooling — either dockerd/moby-compatible or nerdctl/containerd — on macOS, Windows (WSL2), and Linux. It is the open-source answer to Docker Desktop for developers who want local clusters without cloud VMs.

## When to use
- You develop Kubernetes workloads locally and want one desktop app providing a local cluster plus container build/run (dockerd/moby or containerd) without a cloud VM.

## When to avoid
- You need production-grade multi-node clusters, a server-hosted Rancher management plane, or headless/CI Kubernetes (use kind/k3s/minikube there).

## Installation and setup
Install Rancher Desktop from the official installer for your OS, choose the container engine, and start the Kubernetes cluster from the tray/app:

```bash
rdctl version # Rancher Desktop CLI; verify after installing from official docs for your OS
kubectl cluster-info # merged local context once the cluster is started (verify in official docs)
```

## Configuration and usage
Pick containerd (`nerdctl`) for Kubernetes-faithful local testing or dockerd for Docker-compatible builds; keep the local kubeconfig context separate from production contexts:

```
nerdctl run --rm hello-world   # containerd engine example (verify engine selection in official docs)
docker build -t app:local .     # dockerd engine example; only one engine mode at a time per docs
```

## Limitations and trade-offs
- Single-node local cluster in a VM: resource ceilings, bundled Kubernetes/containerd versions, and OS virtualisation quirks differ from production.
- Desktop/GUI lifecycle (sleep, VPNs, WSL2 updates) makes it a developer tool, not a CI node or shared cluster.

## Security and trust
- Local cluster + merged kubeconfig convenience cuts both ways: label contexts clearly and never apply test manifests to a production context by muscle memory.
- Keep Rancher Desktop updated (it bundles runtimes) and review privileged local workloads like any code you run.

## Version notes
- Rancher Desktop follows semver with bundled Kubernetes/containerd trains; the exact latest stable release is not pinned — check GitHub releases and pin versions across the team.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rancher-sandbox/rancher-desktop repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Rancher Desktop documentation covers installing on macOS/Windows/Linux, container-engine choice (dockerd/containerd), starting the local Kubernetes cluster, and `nerdctl`/`docker`/`kubectl` usage. | docs.rancherdesktop.io | 2026-12-11 |

**Unknowns:** Latest stable Rancher Desktop release and its bundled Kubernetes/containerd versions are not pinned here; check rancher-sandbox/rancher-desktop releases and docs before pinning team setups.
