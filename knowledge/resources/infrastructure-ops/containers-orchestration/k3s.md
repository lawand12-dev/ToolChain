---
schema_version: "2.0.0"
id: "tech:k3s"
record_revision: 2
kind: "runtime_toolchain"
name: "K3s"
aliases: []
summary: "Lightweight certified Kubernetes distribution packaging a production-grade cluster into a single small binary with containerd and embedded storage options."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "self-hosted", "cli-first"]
maintainer:
  name: "K3s contributors (SUSE)"
  type: "community"
  url: "https://k3s.io"
external_ids:
  github_repo: "k3s-io/k3s"
links:
  official_site: "https://k3s.io"
  documentation: "https://docs.k3s.io"
  repository: "https://github.com/k3s-io/k3s"
  changelog: "https://github.com/k3s-io/k3s/releases"
  pricing: null
  security_advisories: "https://github.com/k3s-io/k3s/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source distribution; commercial support from SUSE/Rancher is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "K3s tracks Kubernetes releases closely and is intended for edge, IoT, CI, and small production clusters."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.37.3+k3s1"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need a real Kubernetes cluster on small hardware, at the edge, or in CI without running a full cloud-grade control plane."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need cloud-managed control-plane features, Windows nodes, or the full upstream feature/extension surface of a large distribution."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny footprint and trivial installation, traded against reduced HA/storage defaults and Rancher-ecosystem coupling."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "K3s is a certified Kubernetes distribution implementing the standard Kubernetes APIs and workloads."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Helm charts install workloads on K3s clusters through the documented Helm integration."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "K3s runs OCI container workloads with its built-in containerd runtime."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["root_or_sudo_install", "outbound_network"]
  trust_notes: "The install script runs as root and joins nodes with a shared token: pin releases, verify checksums, distribute tokens secretly, and keep the kubeconfig private."
evidence:
  - id: "ev-001"
    claim: "The k3s-io/k3s repository publishes K3s under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/k3s-io/k3s"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official K3s documentation covers installation, architecture, networking, storage, and cluster upgrades."
    source_url: "https://docs.k3s.io"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official k3s-io/k3s release v1.37.3+k3s1 confirms latest stable version 1.37.3+k3s1 published 2026-12-02."
    source_url: "https://github.com/k3s-io/k3s/releases/tag/v1.37.3+k3s1"
    source_tier: "tier1_official_primary"
    version_scope: "1.37.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official K3s documentation describes installing Helm charts on a K3s cluster."
    source_url: "https://docs.k3s.io/helm"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: []
spec:
  role: "runtime"
  target_languages: ["YAML (Kubernetes manifests)"]
  install_methods: ["curl install script (get.k3s.io)", "binary_release", "RPM/deb packages"]
---

# K3s

## Overview
K3s is a lightweight, CNCF-certified Kubernetes distribution from Rancher/SUSE that packages the control plane and workloads into a single binary of roughly a hundred megabytes. It swaps in containerd, an embedded SQLite (or etcd) datastore, and simplified networking/storage defaults so Kubernetes runs on edge devices, small VMs, and CI. Upgrades track upstream Kubernetes releases.

## When to use
- You need a real Kubernetes cluster on small hardware, at the edge, or in CI without running a full cloud-grade control plane.

## When to avoid
- You need cloud-managed control-plane features, Windows nodes, or the full upstream feature/extension surface of a large distribution.

## Installation and setup
The script installs a systemd service and writes a kubeconfig at `/etc/rancher/k3s/k3s.yaml`. Restrict that file to operators who should administer the cluster.

```bash
curl -sfL https://get.k3s.io | sh -
k3s status
kubectl get nodes
```

## Configuration and usage
Multi-server clusters join additional nodes with the same token and `--server https://<first-node>:6443` URL; for a single node the default install is enough:

```bash
curl -sfL https://get.k3s.io | K3S_TOKEN=changeme sh -s - --cluster-init
kubectl get nodes -o wide
```

## Limitations and trade-offs
- Default single-server SQLite datastore suits dev/edge more than large HA production; plan etcd/external-DB topology deliberately.
- Some upstream extensions and cloud integrations rely on Rancher or third-party components rather than stock K3s.

## Security and trust
- Join tokens grant cluster membership: generate secrets per cluster, rotate them, and never commit kubeconfig files.
- Keep K3s patched to its tracked Kubernetes minor; subscribe to k3s-io security advisories and node OS updates.

## Version notes
- K3s versions track upstream Kubernetes (for example `v1.x+k3s1` style suffixes).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The k3s-io/k3s repository publishes K3s under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official K3s documentation covers installation, architecture, networking, storage, and cluster upgrades. | docs.k3s.io | 2026-12-11 |
