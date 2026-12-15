---
schema_version: "2.0.0"
id: "tech:microk8s"
record_revision: 2
kind: "developer_tool"
name: "MicroK8s"
aliases: ["MicroK8s (Canonical)"]
summary: "Lightweight upstream Kubernetes distribution from Canonical packaged as a snap, with addons for DNS, ingress, storage, and observability on workstations, appliances, and edge devices."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "kubernetes", "self-hosted", "cli-first"]
maintainer:
  name: "Canonical"
  type: "company"
  url: "https://microk8s.io/"
external_ids:
  github_repo: "canonical/microk8s"
links:
  official_site: "https://microk8s.io/"
  documentation: "https://documentation.ubuntu.com/microk8s/docs/"
  repository: "https://github.com/canonical/microk8s"
  changelog: "https://github.com/canonical/microk8s/releases"
  pricing: null
  security_advisories: "https://github.com/canonical/microk8s/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Kubernetes distribution packaged as a snap; Canonical commercial support/subscriptions are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
software_status:
  state: "active"
  replaced_by: null
  note: "Canonical's snap-packaged distribution; snap channel revisions and bundled Kubernetes versions roll on Canonical's release cadence."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.36"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2020-03-26"
fit:
  use_when:
    - statement: "You want upstream Kubernetes as a single snap install on Ubuntu workstations, appliances, or edge devices with opinionated addons."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a non-Ubuntu/non-snap platform, a minimal-footprint K3s-style install, or cloud-managed Kubernetes operations."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One-command upstream Kubernetes with Canonical snap maintenance, traded against snap confinement and Ubuntu-centric packaging."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MicroK8s installs, secures, and updates an upstream Kubernetes cluster (control plane and kubelet) via snap services."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:k3s"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Snap-packaged upstream Kubernetes alternative to K3s for single-node/edge clusters where Canonical packaging fits."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MicroK8s integrates Helm through its microk8s-helm wrapper scripts in the official repository; docs-site Helm page was not reachable, so this is conditional."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["root_snap_install", "outbound_network"]
  trust_notes: "MicroK8s installs snap services as root and opens a local API: keep host Ubuntu/snapd patched, and scope cluster RBAC before exposing workloads."
evidence:
  - id: "ev-001"
    claim: "The canonical/microk8s repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/canonical/microk8s/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official MicroK8s documentation covers snap installation, addons, clustering, upgrades, and Kubernetes configuration."
    source_url: "https://documentation.ubuntu.com/microk8s/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official canonical/microk8s release v1.36 confirms latest stable version 1.36."
    source_url: "https://github.com/canonical/microk8s/releases/tag/v1.36"
    source_tier: "tier1_official_primary"
    version_scope: "1.36"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official canonical/microk8s releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/canonical/microk8s/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MicroK8s repository ships microk8s-helm and microk8s-helm3 wrapper scripts integrating the Helm CLI with the cluster."
    source_url: "https://github.com/canonical/microk8s/blob/master/microk8s-resources/wrappers/microk8s-helm.wrapper"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current snap channel/Kubernetes version mapping is not pinned here; check official MicroK8s docs and snap channels before pinning."
spec:
  interface: "cli"
  install_methods: ["snap install microk8s --classic", "Ubuntu package tooling"]
  primary_workflows: ["single-command Kubernetes install", "addon enablement (dns, ingress, hostpath-storage, observability)", "multi-node clustering", "snap-channel upgrades"]
  config_files: ["/var/snap/microk8s/current/args", "kubeconfig via microk8s config"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# MicroK8s

## Overview
MicroK8s is Canonical's lightweight upstream Kubernetes distribution, packaged as a snap for Ubuntu workstations,
servers, appliances, and edge devices. `snap install microk8s --classic` brings up a secure, updatable single-node (or
clustered) cluster with opinionated addons for DNS, ingress, storage, and observability, and `microk8s
kubectl`/`microk8s config` wire up local access.

## When to use
- You want upstream Kubernetes as a single snap install on Ubuntu workstations, appliances, or edge devices with opinionated addons.

## When to avoid
- You need a non-Ubuntu/non-snap platform, a minimal-footprint K3s-style install, or cloud-managed Kubernetes operations.

## Installation and setup
On Ubuntu, install the snap and enable the addons you need, then point kubectl at the cluster:

```bash
sudo snap install microk8s --classic
microk8s enable dns ingress hostpath-storage
microk8s config > ~/.kube/config-microk8s
KUBECONFIG=~/.kube/config-microk8s kubectl get nodes
```

## Configuration and usage
Tune control-plane/kubelet flags under the snap args directory and refresh channels deliberately:

```bash
microk8s status --wait-ready
microk8s kubectl get pods -A
sudo snap refresh microk8s --channel=1.30/stable
```

## Limitations and trade-offs
- Snap confinement and the classic-snap model shape networking/filesystem behaviour; some workloads need explicit confinement-aware configuration.
- Ubuntu-centric packaging means lifecycle, updates, and support follow Canonical snap channels rather than generic tarball installs.

## Security and trust
- The install runs privileged snap services: patch snapd/Ubuntu promptly and do not expose the API beyond trusted networks.
- Apply RBAC and network policies as with any cluster; a friendly single-node default is still a full Kubernetes API.

## Version notes
- MicroK8s tracks upstream Kubernetes versions on snap channels; the exact current channel/version mapping is not pinned — check official docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The canonical/microk8s repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official MicroK8s documentation covers snap installation, addons, clustering, upgrades, and Kubernetes configuration. | documentation.ubuntu.com | 2026-12-11 |

**Unknowns:** Exact current snap channel/Kubernetes version mapping is not pinned here; check official MicroK8s docs and snap channels before pinning.
