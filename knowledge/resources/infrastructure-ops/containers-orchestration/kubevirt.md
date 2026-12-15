---
schema_version: "2.0.0"
id: "tech:kubevirt"
record_revision: 2
kind: "developer_tool"
name: "KubeVirt"
aliases: []
summary: "Kubernetes add-on extending the cluster API with virtual-machine resources, running and managing VM workloads alongside containers on standard Kubernetes nodes with KVM."
platforms: ["linux", "cloud"]
languages: ["Go"]
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "self-hosted", "api-first"]
maintainer:
  name: "KubeVirt contributors"
  type: "community"
  url: "https://kubevirt.io"
external_ids:
  github_repo: "kubevirt/kubevirt"
links:
  official_site: "https://kubevirt.io"
  documentation: "https://kubevirt.io/user-guide/"
  repository: "https://github.com/kubevirt/kubevirt"
  changelog: "https://github.com/kubevirt/kubevirt/releases"
  pricing: null
  security_advisories: "https://github.com/kubevirt/kubevirt/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source software free to run on your cluster; Kubernetes nodes, storage, and support are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream underpinning OpenShift Virtualization; releases version independently of your Kubernetes distribution."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.10.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2018-06-11"
    - major: '1'
      status: current
      released_at: "2023-07-06"
fit:
  use_when:
    - statement: "You already run Kubernetes and want to schedule, snapshot, migrate, and network full VMs through the same declarative APIs alongside containers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only run containers, your nodes lack nested/virtualisation (KVM) support, or you want a standalone hypervisor with no Kubernetes control plane."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One Kubernetes API and toolchain for VMs and containers, traded against KVM/node requirements and VM storage/networking complexity traditional K8s lacks."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "KubeVirt is deployed as cluster operators/CRDs on a Kubernetes cluster and schedules VM pods onto KVM-capable nodes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openshift"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Red Hat OpenShift Virtualization builds its VM management on KubeVirt APIs/operators within OpenShift clusters."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "KubeVirt components expose Prometheus metrics and the user guide documents prometheus-operator integration."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_admin_kubeconfig", "kubernetes_credentials", "node_virtualization_access"]
  trust_notes: "KubeVirt operators and VM specs run with cluster privilege: install only from pinned releases, scope VM RBAC per namespace, and review CRDs/operators like cluster code."
evidence:
  - id: "ev-001"
    claim: "The kubevirt/kubevirt repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/kubevirt/kubevirt/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official KubeVirt user guide covers installing on Kubernetes, VirtualMachine resources, networking, storage, snapshots/migration, and virtctl usage."
    source_url: "https://kubevirt.io/user-guide/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official kubevirt/kubevirt release v1.10.0 confirms latest stable version 1.10.0."
    source_url: "https://github.com/kubevirt/kubevirt/releases/tag/v1.10.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.10.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official kubevirt/kubevirt releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/kubevirt/kubevirt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official KubeVirt user guide component monitoring page states KubeVirt system components expose Prometheus metrics at their /metrics endpoint and covers integrating with the prometheus-operator."
    source_url: "https://kubevirt.io/user-guide/user_workloads/component_monitoring/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable KubeVirt release and supported Kubernetes-version matrix are not pinned here; check kubevirt/kubevirt releases and official docs before upgrading clusters."
spec:
  interface: "cli"
  install_methods: ["operator manifests/kubectl apply", "Helm charts", "release bundles"]
  primary_workflows: ["define VirtualMachine/VirtualMachineInstance resources", "run/migrate/snapshot VMs on Kubernetes", "attach disks/cloud-init/networks to VMs", "manage VMs with kubectl/virtctl"]
  config_files: ["VirtualMachine YAML manifests", "KubeVirt CR/coordinator configuration"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# KubeVirt

## Overview
KubeVirt is the Apache-2.0 Kubernetes add-on that extends the cluster API with `VirtualMachine` resources: virtual machines run as pods on KVM-capable nodes and are scheduled, networked, snapshotted, and live-migrated like container workloads. It lets platform teams offer VM-as-a-service (as in OpenShift Virtualization) instead of running a separate hypervisor stack.

## When to use
- You already run Kubernetes and want to schedule, snapshot, migrate, and network full VMs through the same declarative APIs alongside containers.

## When to avoid
- You only run containers, your nodes lack nested/virtualisation (KVM) support, or you want a standalone hypervisor with no Kubernetes control plane.

## Installation and setup
Deploy the KubeVirt operator/CRDs onto a suitable cluster with kubectl per official docs, label KVM-capable nodes, then verify the CRD exists:

```bash
kubectl apply -f https://github.com/kubevirt/kubevirt/releases/download/<version>/kubevirt-operator.yaml # pin version per official docs
kubectl get crd virtualmachines.kubevirt.io
```

## Configuration and usage
Declare a VM declaratively; the same GitOps review applies as for Deployments:

```yaml
apiVersion: kubevirt.io/v1
kind: VirtualMachine
metadata: {name: fedora-vm}
spec:
  running: true
  template:
    spec:
      domain:
        devices: {disks: [{name: containerdisk, disk: {bus: virtio}}]}
        resources: {requests: {memory: 1024M, cpu: "1"}}
      volumes: [{name: containerdisk, containerDisk: {image: quay.io/containerdisks/fedora:latest}}]
```

## Limitations and trade-offs
- Nodes need KVM/virtualisation exposure; many managed Kubernetes node pools and nested environments cannot run it.
- VM disks, networks (masquerade/bridge/L2), and live migration add a hypervisor operational surface on top of ordinary Kubernetes operations.

## Security and trust
- Treat KubeVirt operators and cluster-admin installs as cluster-root code: pin versions/digests and separate VM namespaces by tenant with RBAC.
- Review VM specs (privileged devices, host disks, networks) in Git; a permissive VirtualMachine can become node-level code execution.

## Version notes
- KubeVirt follows semver with a supported-Kubernetes matrix per release; the exact latest stable release is not pinned — check GitHub releases before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The kubevirt/kubevirt repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official KubeVirt user guide covers installing on Kubernetes, VirtualMachine resources, networking, storage, snapshots/migration, and virtctl usage. | kubevirt.io | 2026-12-11 |

**Unknowns:** Latest stable KubeVirt release and supported Kubernetes-version matrix are not pinned here; check kubevirt/kubevirt releases and official docs before upgrading clusters.
