---
schema_version: "2.0.0"
id: "tech:kind"
record_revision: 2
kind: "developer_tool"
name: "kind"
aliases: []
summary: "Tool running local Kubernetes clusters inside Docker containers for fast, reproducible developer and CI testing of cluster-native workloads."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "cli-first", "testing"]
maintainer:
  name: "Kubernetes SIGs"
  type: "community"
  url: "https://kind.sigs.k8s.io"
external_ids:
  github_repo: "kubernetes-sigs/kind"
links:
  official_site: "https://kind.sigs.k8s.io"
  documentation: "https://kind.sigs.k8s.io/docs/"
  repository: "https://github.com/kubernetes-sigs/kind"
  changelog: "https://github.com/kubernetes-sigs/kind/releases"
  pricing: null
  security_advisories: "https://github.com/kubernetes-sigs/kind/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source tool; Docker is the only external runtime prerequisite."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "The name is a recursive acronym: kind is not Docker. Clusters are Docker containers running Kubernetes nodes."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.33.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-11-29"
fit:
  use_when:
    - statement: "You develop or CI-test Kubernetes manifests, operators, or Helm charts and need throwaway real clusters on a laptop or runner."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need production-grade HA control planes, bare-metal networking, or clusters without a Docker daemon (consider k3d/k3s/minikube-class alternatives)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Faithful upstream Kubernetes clusters in seconds, traded against Docker-daemon dependency and node-container networking quirks."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "kind provisions real upstream Kubernetes node containers and exports a working kubeconfig."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "kind runs Kubernetes nodes as Docker containers, so a working Docker daemon is required."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:podman"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "kind auto-detects podman as an alternative node runtime; rootless podman requires extra host setup for fully functional clusters."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["container_daemon_socket", "outbound_network"]
  trust_notes: "kind clusters grant full local cluster-admin via the generated kubeconfig; treat it as a dev credential, delete clusters after use, and do not load production secrets into throwaway clusters."
evidence:
  - id: "ev-001"
    claim: "The kubernetes-sigs/kind repository publishes kind under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/kubernetes-sigs/kind"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official kind documentation covers creating clusters from config files, loading images, and using kind in CI."
    source_url: "https://kind.sigs.k8s.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official GitHub release v0.33.0 confirms kubernetes-sigs/kind latest stable version 0.33.0 (released 2026-08-26)."
    source_url: https://github.com/kubernetes-sigs/kind/releases/tag/v0.33.0
    source_tier: tier1_official_primary
    version_scope: "0.33.0"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: "Official kubernetes-sigs/kind releases list versioned releases and change history; major 0 remains current."
    source_url: https://github.com/kubernetes-sigs/kind/releases
    source_tier: tier1_official_primary
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: "Official kind Quick Start states kind auto-detects docker, podman, or nerdctl as the node runtime, and podman/nerdctl rootless mode requires extra setup."
    source_url: https://kind.sigs.k8s.io/docs/user/quick-start/
    source_tier: tier1_official_primary
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable kind release number is not pinned in this entry; check kubernetes-sigs/kind releases before pinning."
spec:
  interface: "cli"
  install_methods: ["go install", "binary_release", "homebrew"]
  primary_workflows: ["local Kubernetes clusters in Docker", "CI cluster testing", "loading local images into nodes"]
  config_files: ["kind.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# kind

## Overview
kind (Kubernetes in Docker) builds local Kubernetes clusters whose nodes are Docker containers, using reproducible node images pinned to upstream Kubernetes releases. A small YAML config declares the node topology, and `kind load` inserts locally built images. It is the standard way to test operators, charts, and CI pipelines against a real cluster without cloud accounts.

## When to use
- You develop or CI-test Kubernetes manifests, operators, or Helm charts and need throwaway real clusters on a laptop or runner.

## When to avoid
- You need production-grade HA control planes, bare-metal networking, or clusters without a Docker daemon (consider k3d/k3s/minikube-class alternatives).

## Installation and setup
Alternatively download the binary release or `brew install kind`. A working Docker daemon must be running before creating a cluster.

```bash
go install sigs.k8s.io/kind@latest
kind version
kind create cluster --name dev
```

## Configuration and usage
Save the config above as `kind.yaml`, then create and reuse the cluster with local images loaded:

```yaml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
  - role: control-plane
  - role: worker
```

## Limitations and trade-offs
- Node networking follows Docker semantics; LoadBalancer/ingress behaviour differs from cloud clusters and needs port-mapping care.
- Deleting the Docker daemon or restarting Docker can stop nodes; clusters are disposable by design.

## Security and trust
- Generated kubeconfigs are cluster-admin credentials for the local cluster: keep them out of Git and delete clusters you no longer need.
- Do not reuse kind nodes for production data; pin node image versions for reproducible CI.

## Version notes
- kind releases track Kubernetes minor versions; the exact latest release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The kubernetes-sigs/kind repository publishes kind under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official kind documentation covers creating clusters from config files, loading images, and using kind in CI. | kind.sigs.k8s.io | 2026-12-11 |

**Unknowns:** Latest stable kind release number is not pinned in this entry; check kubernetes-sigs/kind releases before pinning.
