---
schema_version: "2.0.0"
id: "tech:crio"
record_revision: 2
kind: "developer_tool"
name: "CRI-O"
aliases: []
summary: "Lightweight OCI container runtime implementing the Kubernetes Container Runtime Interface, running pods and containers on Linux nodes with OCI images, systemd/cgroup integration, and kubelet orchestration."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "self-hosted", "runtime"]
maintainer:
  name: "CRI-O contributors"
  type: "community"
  url: "https://cri-o.io"
external_ids:
  github_repo: "cri-o/cri-o"
links:
  official_site: "https://cri-o.io"
  documentation: "https://github.com/cri-o/cri-o/blob/HEAD/README.md"
  repository: "https://github.com/cri-o/cri-o"
  changelog: "https://github.com/cri-o/cri-o/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source runtime free to run; Kubernetes nodes and infrastructure are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream commonly shipped with Fedora/RHCOS-style Kubernetes node OSes; releases track Kubernetes minor versions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.37.5"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2017-11-30"
fit:
  use_when:
    - statement: "You run Kubernetes on Linux nodes (especially Fedora/RHEL-family node OSes) and need a CRI runtime that kubelet calls directly to run OCI containers per pod."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a standalone Docker-like daemon for manual container management, run non-Linux nodes, or prefer containerd's broader embedding ecosystem."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "A lean, Kubernetes-native CRI runtime with tight kubelet/systemd integration, traded against a narrower ecosystem and Linux-only node footprint."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "CRI-O implements the CRI that kubelet talks to on each node; without a CRI runtime a kubelet cannot run pods."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:containerd"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CRI container runtime alternative to containerd for Kubernetes nodes, chosen per node-OS/distribution rather than application embedding."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:podman"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CRI-O and Podman both run OCI containers on Linux, with CRI-O serving Kubernetes nodes through the CRI."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["root_daemon", "cgroup_access", "image_registry_access"]
  trust_notes: "CRI-O runs as a privileged node daemon pulling and executing workloads: pin signed images/digests, keep node OS patched, and restrict registry credentials per node/cluster."
evidence:
  - id: "ev-001"
    claim: "The cri-o/cri-o repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/cri-o/cri-o/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CRI-O site/docs describe CRI-O as a lightweight OCI-compatible Kubernetes container runtime, its installation on distributions, and CRI configuration for kubelet."
    source_url: "https://cri-o.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official cri-o/cri-o release v1.37.5 publishes CRI-O version 1.37.5."
    source_url: "https://github.com/cri-o/cri-o/releases/tag/v1.37.5"
    source_tier: "tier1_official_primary"
    version_scope: "1.37.5"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official cri-o/cri-o releases page publishes the CRI-O release history used for tracked majors."
    source_url: "https://github.com/cri-o/cri-o/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable CRI-O release and supported Kubernetes/distribution matrix are not pinned here; check cri-o/cri-o releases and official docs matching your node OS before upgrading."
spec:
  interface: "daemon"
  install_methods: ["OS packages (distribution repos)", "release tarballs/containers per official docs"]
  primary_workflows: ["serve CRI requests from kubelet to run/pause/stop pods", "pull/scan OCI images with policy enforcement hooks", "integrate cgroups/systemd and node resource controls", "run containers with runc/crun OCI runtimes"]
  config_files: ["/etc/crio/crio.conf and conf.d/*.toml", "kubelet --container-runtime=remote --container-runtime-endpoint=unix:///run/crio/crio.sock"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# CRI-O

## Overview
CRI-O is the Apache-2.0 container runtime built specifically for Kubernetes: it implements the Container Runtime Interface (CRI) that kubelet calls, pulling OCI images and running pods via runc/crun with cgroup/systemd integration on Linux nodes. Distributions such as Fedora/RHCOS-lineage node OSes ship CRI-O as the default runtime, favouring a lean kubelet-facing daemon over a general-purpose container platform.

## When to use
- You run Kubernetes on Linux nodes (especially Fedora/RHEL-family node OSes) and need a CRI runtime that kubelet calls directly to run OCI containers per pod.

## When to avoid
- You need a standalone Docker-like daemon for manual container management, run non-Linux nodes, or prefer containerd's broader embedding ecosystem.

## Installation and setup
Install CRI-O from your node-OS packages/releases per official docs, configure image registries, then point kubelet at the CRI socket:

```bash
sudo dnf install cri-o # Fedora/RHEL-family example; verify package/source in official docs for your distro
sudo systemctl enable --now crio
# kubelet: --container-runtime-endpoint=unix:///run/crio/crio.sock (verify in official/docs)
```

## Configuration and usage
Restrict registries and enforce image policy in `crio.conf` drops; nodes should only pull from your trusted registries:

```
# /etc/crio/crio.conf.d/99-policy.conf (example shape; verify keys in official docs)
# [crio.image] registries = ["registry.example.com"]
```

## Limitations and trade-offs
- Linux/Kubernetes-node scope only: no Docker-compatible developer daemon, compose workflow, or non-Kubernetes embedding story.
- Tied to node-OS/distribution packaging and Kubernetes minor cadence; upgrades are node-fleet operations, not a laptop `brew upgrade`.

## Security and trust
- CRI-O is node-privileged runtime code: patch it with the node OS, pull only signed/trusted images, and scope registry credentials per cluster.
- Container security still comes from pod security standards, seccomp/AppArmor, and image signing — CRI-O enforcing pulls does not make workloads safe.

## Version notes
- CRI-O releases track Kubernetes minors (semver per train); the exact latest stable release is not pinned — match the CRI-O train to your Kubernetes version from official docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The cri-o/cri-o repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official CRI-O site/docs describe CRI-O as a lightweight OCI-compatible Kubernetes container runtime, its installation on distributions, and CRI configuration for kubelet. | cri-o.io | 2026-12-11 |

**Unknowns:** Latest stable CRI-O release and supported Kubernetes/distribution matrix are not pinned here; check cri-o/cri-o releases and official docs matching your node OS before upgrading.
