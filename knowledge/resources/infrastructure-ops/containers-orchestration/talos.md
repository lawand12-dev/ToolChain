---
schema_version: "2.0.0"
id: "tech:talos"
record_revision: 2
kind: "developer_tool"
name: "Talos Linux"
aliases: []
summary: "Immutable, API-managed Linux operating system purpose-built for Kubernetes on bare metal, virtual machines, cloud, and edge, with no SSH, shell, or package manager."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "self-hosted", "kubernetes", "containers", "cli-first"]
maintainer:
  name: "Sidero Labs"
  type: "company"
  url: "https://www.siderolabs.com"
external_ids:
  github_repo: "siderolabs/talos"
links:
  official_site: "https://www.siderolabs.com/talos-linux"
  documentation: "https://docs.siderolabs.com/"
  repository: "https://github.com/siderolabs/talos"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source Talos Linux is free to run; optional Talos Enterprise assurance/support tiers are separate commercial offerings."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud", "edge"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MPL-2.0 upstream from Sidero Labs; Talos versions track Kubernetes/Linux releases and the optional enterprise tier adds assurance/support on the same OS."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.14.8"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-11-16"
    - major: '1'
      status: current
      released_at: "2022-03-29"
fit:
  use_when:
    - statement: "You run Kubernetes on bare metal, VMs, cloud, or edge and want an immutable, minimal, API-only node OS with no SSH/shell drift to manage."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need general-purpose hosts with SSH administration, arbitrary package installs, or non-Kubernetes workloads managed imperatively on the node."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Minimal, hardened, atomic-upgrade Kubernetes nodes traded against learning declarative Talos machine configuration and losing shell-based debugging."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Talos Linux is an operating system for running Kubernetes: talosctl retrieves kubeconfig and nodes are Talos-managed control-plane/worker machines."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:proxmox"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Talos documentation covers running on existing hypervisors, so Talos nodes commonly run as VMs on platforms such as Proxmox VE as well as on bare metal."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:k3s"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Talos Linux is an immutable API-driven OS for Kubernetes while K3s is a lightweight Kubernetes distribution; both deploy Kubernetes clusters with different OS and control-plane models."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["talosconfig_mtls_credentials", "network_access"]
  trust_notes: "Talos API access via talosconfig certificates is cluster-root equivalent: protect talosconfig files like admin kubeconfigs, scope certificates per operator, and rotate them on staff changes."
evidence:
  - id: "ev-001"
    claim: "Sidero Labs states Talos Linux is free and open source under MPL-2.0: an immutable, API-driven OS for Kubernetes with no SSH, shell, or package manager, plus an optional enterprise tier."
    source_url: "https://www.siderolabs.com/talos-linux"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Talos documentation covers running on bare metal, in the cloud, on hypervisors, or at the edge, booting install media, and getting kubeconfig via talosctl to manage the immutable OS through its API."
    source_url: "https://docs.siderolabs.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official siderolabs/talos GitHub release v1.14.8 confirms latest stable version 1.14.8."
    source_url: "https://github.com/siderolabs/talos/releases/tag/v1.14.8"
    source_tier: "tier1_official_primary"
    version_scope: "1.14.8"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official siderolabs/talos GitHub releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/siderolabs/talos/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official K3s site describes K3s as a lightweight, certified Kubernetes distribution designed for production workloads."
    source_url: "https://k3s.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Talos Linux release is not pinned here; check siderolabs/talos releases and pin Talos, Kubernetes, and image-factory extension versions per cluster."
spec:
  interface: "daemon"
  install_methods: ["boot ISO/installer images from Talos Image Factory or official images", "cloud/VM images per official documentation"]
  primary_workflows: ["apply declarative machine configuration via talosctl and the Talos API", "upgrade nodes atomically through API-driven rollout", "retrieve kubeconfig for Kubernetes cluster access"]
  config_files: ["Talos machine configuration (generated with talosctl)", "talosconfig client configuration"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Talos Linux

## Overview
Talos Linux is Sidero Labs' MPL-2.0, immutable operating system purpose-built for Kubernetes: there is no SSH, shell, or package manager on nodes, and all system management happens through an mTLS-authenticated API driven by `talosctl`. Nodes run the same immutable image on bare metal, in the cloud, on existing hypervisors, or at the edge, which eliminates configuration drift and shrinks attack surface; an optional Talos Enterprise tier adds FIPS builds, SBOMs, and support on the same OS.

## When to use
- You run Kubernetes on bare metal, VMs, cloud, or edge and want an immutable, minimal, API-only node OS with no SSH/shell drift to manage.

## When to avoid
- You need general-purpose hosts with SSH administration, arbitrary package installs, or non-Kubernetes workloads managed imperatively on the node.

## Installation and setup
Boot the Talos installer (ISO from the Image Factory or official images), generate machine configuration for control-plane/worker roles, and apply it — the running-from-RAM ISO does not touch disks until a config is applied:

```bash
talosctl version
talosctl gen config my-cluster https://10.0.0.10:6443 # verify flags in official Talos docs for your version
talosctl apply-config --insecure --nodes 10.0.0.11 --file controlplane.yaml
```

## Configuration and usage
Machine configuration is declarative and versioned; day-2 operations (upgrades, rollouts, kubeconfig retrieval) go through the API rather than node shells:

```bash
talosctl upgrade --nodes 10.0.0.11 --image factory.talos.dev/installer/<talos-version>:<asset>
talosctl kubeconfig --nodes 10.0.0.10 --talosconfig=./talosconfig
kubectl get nodes
```

## Limitations and trade-offs
- No shell means debugging via logs, API state, and Talos docs — engineers used to SSH rescue workflows must relearn operations.
- Custom kernel drivers or agents need Talos system extensions baked into the image via the Image Factory, not ad-hoc installs.

## Security and trust
- `talosconfig` mTLS credentials grant root-equivalent API control: store them like admin kubeconfigs, never commit them, and rotate on personnel changes.
- Network/boot prerequisites matter: nodes need registry/time access (or documented proxies/local registries for air-gapped installs) to fetch images.

## Version notes
- Talos releases follow semver-style streams tracking Kubernetes; the exact latest stable release is not pinned here — check siderolabs/talos releases and pin Talos/Kubernetes/extension versions per cluster.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Free/open source under MPL-2.0; immutable API-driven Kubernetes OS, no SSH/shell/package manager; optional enterprise tier. | siderolabs.com | 2026-12-11 |
| `ev-002` | Docs cover bare metal/cloud/hypervisor/edge deployment, installer boot, talosctl kubeconfig, API management. | docs.siderolabs.com | 2026-12-11 |

**Unknowns:** Latest stable Talos Linux release is not pinned here; check siderolabs/talos releases and pin Talos, Kubernetes, and image-factory extension versions per cluster.
