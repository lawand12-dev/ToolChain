---
schema_version: "2.0.0"
id: "tech:colima"
record_revision: 2
kind: "developer_tool"
name: "Colima"
aliases: []
summary: "Open-source CLI provisioning Lima VMs on macOS/Linux to run Docker, Podman, or containerd runtimes and optional k3s Kubernetes locally without Docker Desktop."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "kubernetes", "cli-first", "local-first", "cross-platform"]
maintainer:
  name: "Colima contributors"
  type: "community"
  url: "https://github.com/abiosoft/colima"
external_ids:
  github_repo: "abiosoft/colima"
links:
  official_site: null
  documentation: "https://github.com/abiosoft/colima/blob/main/README.md"
  repository: "https://github.com/abiosoft/colima"
  changelog: "https://github.com/abiosoft/colima/releases"
  pricing: null
  security_advisories: "https://github.com/abiosoft/colima/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI free to use; container images, VMs, and workstation compute are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["macos", "linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT-licensed upstream built on Lima; Colima versions independently of the Lima/runtime/Kubernetes versions it installs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.10.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-09-06"
fit:
  use_when:
    - statement: "You want an open-source, scriptable local container runtime on macOS/Linux (Docker/Podman/containerd) with optional k3s, without Docker Desktop licensing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need Docker Desktop's GUI/support/extensions, production-grade node topologies, or native Linux container performance with no VM layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Transparent, free Lima-based VM runtimes you script in CI/local dev, traded against VM overhead and DIY configuration versus a polished desktop product."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Provides a Docker-compatible runtime (via Docker/Podman/containerd in a Lima VM) as an open-source alternative to Docker Desktop on macOS."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:k3s"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "With --kubernetes, Colima provisions a k3s cluster inside its Lima VM and writes a kubeconfig for kubectl."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:containerd"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Colima can start with the containerd runtime, provisioning a Lima VM that runs containerd."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_virtualization", "docker_socket_access", "outbound_network"]
  trust_notes: "Colima creates privileged local VMs and Docker contexts: run it only on trusted dev machines/CI, pin runtime/Kubernetes images, and treat colima.yaml profiles as infrastructure code."
evidence:
  - id: "ev-001"
    claim: "The abiosoft/colima repository LICENSE is the MIT License text."
    source_url: "https://github.com/abiosoft/colima/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The official Colima README/docs cover Lima VM provisioning, Docker/Podman/containerd runtimes, Kubernetes (k3s), networking, mounts, and profiles."
    source_url: "https://github.com/abiosoft/colima/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official abiosoft/colima release v0.10.3 confirms latest stable version 0.10.3."
    source_url: "https://github.com/abiosoft/colima/releases/tag/v0.10.3"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official abiosoft/colima releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/abiosoft/colima/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Colima README lists containerd among its supported container runtimes (Docker, Containerd, Incus)."
    source_url: "https://github.com/abiosoft/colima/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Colima/Lima release numbers are not pinned here; check abiosoft/colima releases before pinning versions in dev/CI images."
spec:
  interface: "cli"
  install_methods: ["Homebrew", "binary releases", "package managers"]
  primary_workflows: ["start/stop Lima VM container runtimes (Docker/Podman/containerd)", "optional k3s Kubernetes clusters", "port forwarding and volume mounts", "named VM profiles"]
  config_files: ["~/.colima/default/colima.yaml", "named profile colima.yaml files"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Colima

## Overview
Colima is an MIT-licensed CLI that provisions Lima VMs on macOS (and Linux) to run Docker, Podman, or containerd — and optionally a k3s Kubernetes cluster — for local development and CI. It fills the Docker Desktop gap with a transparent, scriptable, open-source runtime whose VM, mounts, CPU/memory, and networking are declared in CLI flags or `colima.yaml` profiles.

## When to use
- You want an open-source, scriptable local container runtime on macOS/Linux (Docker/Podman/containerd) with optional k3s, without Docker Desktop licensing.

## When to avoid
- You need Docker Desktop's GUI/support/extensions, production-grade node topologies, or native Linux container performance with no VM layer.

## Installation and setup
Install Colima (and Docker CLI), then start a VM with the Docker runtime:

```bash
brew install colima docker
colima start --runtime docker
docker run --rm hello-world
```

## Configuration and usage
Pin resources in a profile or flags and add Kubernetes when you need a local cluster:

```bash
colima start --runtime docker --kubernetes --cpu 4 --memory 8 --disk 60
kubectl get nodes
colima stop
```

## Limitations and trade-offs
- A Lima VM sits between host and containers on macOS: file sharing, networking, and Rosetta/translation behaviours differ from native Linux CI.
- You own profile/upgrades/image pinning yourself; there is no desktop GUI, support contract, or extension marketplace in the box.

## Security and trust
- VM and Docker-socket access are host-privileged: keep Colima on trusted machines, pin images by digest in shared profiles, and review `colima.yaml` like IaC.
- Mount only the directories the runtime needs; broad host mounts turn a dev VM escape into host file access.

## Version notes
- Colima follows semver paired with Lima/runtime releases; the exact latest stable release is not pinned — check GitHub releases before pinning dev/CI images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The abiosoft/colima repository LICENSE is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | The official Colima README/docs cover Lima VM provisioning, Docker/Podman/containerd runtimes, Kubernetes (k3s), networking, mounts, and profiles. | github.com | 2026-12-11 |

**Unknowns:** Latest stable Colima/Lima release numbers are not pinned here; check abiosoft/colima releases before pinning versions in dev/CI images.
