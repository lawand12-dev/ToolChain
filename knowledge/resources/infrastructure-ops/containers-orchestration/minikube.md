---
schema_version: "2.0.0"
id: "tech:minikube"
record_revision: 1
kind: "developer_tool"
name: "Minikube"
aliases: []
summary: "Local Kubernetes tool running a single-node cluster on a developer machine via VM or container drivers, with addons, ingress, registry, and dashboard for development and testing."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "kubernetes", "cli-first", "local-first"]
maintainer:
  name: "Kubernetes SIGs / minikube contributors"
  type: "community"
  url: "https://minikube.sigs.k8s.io/"
external_ids:
  github_repo: "kubernetes/minikube"
links:
  official_site: "https://minikube.sigs.k8s.io/"
  documentation: "https://minikube.sigs.k8s.io/docs/"
  repository: "https://github.com/kubernetes/minikube"
  changelog: "https://github.com/kubernetes/minikube/releases"
  pricing: null
  security_advisories: "https://github.com/kubernetes/minikube/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; the hypervisor/container driver and host compute are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream under Kubernetes SIGs; minikube releases track Kubernetes versions frequently."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.39.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2016-05-30"
    - major: '1'
      status: current
      released_at: "2019-03-27"
fit:
  use_when:
    - statement: "You want a supported single-node local Kubernetes on your machine (VM or container driver) with addons such as ingress, metrics, and a dashboard."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need multi-node HA clusters, production topology, or the lightest throwaway Docker-only clusters (consider k3d/kind for that niche)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Upstream-supported local cluster with rich driver/addon options, traded against a heavier footprint than K3s-in-Docker tools."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Minikube boots a local upstream Kubernetes cluster and configures kubectl to talk to it."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Docker driver runs the Minikube node as a container where supported; other drivers use local hypervisors."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kind"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "VM/container-driver local cluster with addons, as an alternative to kind's Docker-based upstream-Kubernetes test clusters."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["hypervisor_or_container_driver_access", "outbound_network"]
  trust_notes: "Minikube downloads node images and may run a VM/driver with broad host access: keep drivers patched, and delete clusters you no longer use."
evidence:
  - id: "ev-001"
    claim: "The kubernetes/minikube repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/kubernetes/minikube/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Minikube documentation covers drivers, start/stop/delete workflows, addons, ingress, profiles, and Kubernetes version selection."
    source_url: "https://minikube.sigs.k8s.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms kubernetes/minikube latest stable version 1.39.0 (accessed 2026-12-12)."
    source_url: https://github.com/kubernetes/minikube/releases/tag/v1.39.0
    source_tier: tier2_registry_advisory
    version_scope: "1.39.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:minikube: versions.tracked_majors (source: https://github.com/kubernetes/minikube/releases).'
    source_url: https://github.com/kubernetes/minikube/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable Minikube (and bundled Kubernetes) release number is not pinned here; check kubernetes/minikube releases before pinning in CI."
spec:
  interface: "cli"
  install_methods: ["OS package managers / binary downloads", "Homebrew", "Docker driver (container)"]
  primary_workflows: ["start/stop/delete local clusters", "select Kubernetes versions and drivers", "enable addons (ingress, metrics, dashboard)", "local registry and tunnel workflows"]
  config_files: ["~/.minikube profiles", "minikube start flags"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Minikube

## Overview
Minikube is the Apache-2.0 Kubernetes SIG local-cluster tool: it boots a single-node upstream Kubernetes cluster on a
developer machine through a VM or container driver (Docker, Podman, KVM, HyperKit/VirtualBox and others), wires up
`kubectl`, and provides addons such as ingress, metrics-server, registry, and dashboard. It favours a faithful,
supported local cluster over minimal footprint.

## When to use
- You want a supported single-node local Kubernetes on your machine (VM or container driver) with addons such as ingress, metrics, and a dashboard.

## When to avoid
- You need multi-node HA clusters, production topology, or the lightest throwaway Docker-only clusters (consider k3d/kind for that niche).

## Installation and setup
Install Minikube for your OS/driver, then start a cluster with an explicit Kubernetes version:

```bash
minikube version
minikube start --driver=docker --kubernetes-version=stable
kubectl cluster-info
```

## Configuration and usage
Tune resources and addons via flags/profiles, then use the docker-env/registry workflows for local images:

```bash
minikube addons enable ingress metrics-server
minikube dashboard &
minikube stop
```

## Limitations and trade-offs
- Single-node design cannot reproduce HA scheduling, node failure, or multi-node networking behaviour of real clusters.
- Driver differences (VM vs container) change filesystem, networking, and performance characteristics between machines.

## Security and trust
- Drivers run with significant host privileges (hypervisor/container socket): use trusted machines and keep the driver patched.
- Load only images you trust into tests; local clusters still execute arbitrary workload code with cluster credentials.

## Version notes
- Minikube follows semver with frequent releases tracking Kubernetes versions; the exact latest stable release is not pinned — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The kubernetes/minikube repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Minikube documentation covers drivers, start/stop/delete workflows, addons, ingress, profiles, and Kubernetes version selection. | minikube.sigs.k8s.io | 2026-12-11 |

**Unknowns:** Latest stable Minikube (and bundled Kubernetes) release number is not pinned here; check kubernetes/minikube releases before pinning in CI.
