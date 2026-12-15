---
schema_version: "2.0.0"
id: "tech:openebs"
record_revision: 2
kind: "developer_tool"
name: "OpenEBS"
aliases: []
summary: "Container-native storage for Kubernetes turning node-local or replicated storage into persistent volumes for stateful workloads through CSI drivers, StorageClasses, and operators."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "self-hosted", "distributed-systems"]
maintainer:
  name: "OpenEBS contributors"
  type: "community"
  url: "https://openebs.io"
external_ids:
  github_repo: "openebs/openebs"
links:
  official_site: "https://openebs.io"
  documentation: "https://openebs.io/docs/"
  repository: "https://github.com/openebs/openebs"
  changelog: "https://github.com/openebs/openebs/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source storage free to run in your cluster; Kubernetes nodes, disks, and commercial support are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream; engine CSI drivers and operators release alongside the project and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.6.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-04-07'
    - major: '1'
      status: eol
      released_at: '2019-06-22'
      snapshot_path: "knowledge/versions/tech-openebs/1.md"
      migration_url: "https://api.github.com/repos/openebs/openebs/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2020-08-15'
      snapshot_path: "knowledge/versions/tech-openebs/2.md"
      migration_url: "https://api.github.com/repos/openebs/openebs/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2021-09-24'
    - major: '4'
      status: current
      released_at: '2024-04-16'
fit:
  use_when:
    - statement: "You run stateful Kubernetes workloads and want LocalPV/hostpath or replicated persistent volumes from cluster nodes via CSI StorageClasses instead of a cloud block-storage dependency."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your cloud already provides suitable managed block storage with snapshots/HA, or you need a storage array/vendor appliance with certified hardware support."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Portable, cloud-agnostic persistent storage operated by Kubernetes, traded against owning node disks, replication, and failure behaviour yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenEBS CSI drivers/operators run as pods in a Kubernetes cluster and provision PersistentVolumes through StorageClasses."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:digitalocean"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenEBS is offered as a 1-Click application on DigitalOcean Kubernetes using node-local disks for LocalPV/replicated volumes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenEBS can be managed with Helm as part of the Kubernetes tooling named in its documentation."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_admin_kubeconfig", "node_storage_access", "kubernetes_credentials"]
  trust_notes: "Storage operators run privileged on nodes and can wipe/reformat disks: install pinned releases, back up volumes before upgrades, and scope StorageClass creation by RBAC."
evidence:
  - id: "ev-001"
    claim: "The openebs/openebs repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/openebs/openebs/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenEBS documentation covers LocalPV and replicated persistent volumes, CSI drivers, StorageClasses, installation, and stateful-workload storage."
    source_url: "https://openebs.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official openebs/openebs release v4.6.2 confirms latest stable version 4.6.2."
    source_url: "https://github.com/openebs/openebs/releases/tag/v4.6.2"
    source_tier: "tier1_official_primary"
    version_scope: "4.6.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official openebs/openebs releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/openebs/openebs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openebs/openebs releases page lists versioned OpenEBS releases."
    source_url: "https://github.com/openebs/openebs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OpenEBS documentation states developers can manage OpenEBS using Kubernetes tooling such as kubectl, Helm, Prometheus, and Grafana."
    source_url: "https://openebs.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable OpenEBS/engine versions and supported Kubernetes matrix are not pinned here; check openebs/openebs releases and official docs before upgrading storage."
spec:
  interface: "daemon"
  install_methods: ["Helm chart", "kubectl manifests", "Kubernetes 1-Click/marketplace apps"]
  primary_workflows: ["provision LocalPV/replicated PersistentVolumes via CSI", "create StorageClasses per workload", "replicate volumes across nodes/AZs", "snapshot/restore stateful workloads"]
  config_files: ["StorageClass YAML", "OpenEBS Helm values", "PersistentVolumeClaim YAML"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# OpenEBS

## Overview
OpenEBS is an Apache-2.0 container-native storage system for Kubernetes: CSI drivers and operators turn storage on worker nodes into LocalPV (node-local) or replicated persistent volumes, primarily over NVMe-TCP, consumed through ordinary StorageClasses and PersistentVolumeClaims. It targets stateful workloads (databases, message queues) needing portable storage without depending on a cloud block-storage service.

## When to use
- You run stateful Kubernetes workloads and want LocalPV/hostpath or replicated persistent volumes from cluster nodes via CSI StorageClasses instead of a cloud block-storage dependency.

## When to avoid
- Your cloud already provides suitable managed block storage with snapshots/HA, or you need a storage array/vendor appliance with certified hardware support.

## Installation and setup
Install OpenEBS in the cluster (Helm/manifests/marketplace per official docs), confirm the CSI driver/StorageClasses exist, then bind a test PVC:

```bash
kubectl get sc -l provisioner=openebs.io/localpv  # verify driver labels in official docs for your engine
kubectl get pods -n openebs
```

## Configuration and usage
Request storage through a StorageClass/PVC like any other CSI volume; choose engine/replication by storage class, not app code:

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata: {name: db-data}
spec:
  accessModes: [ReadWriteOnce]
  storageClassName: openebs-hostpath # verify current StorageClass names per installed engine
  resources: {requests: {storage: 10Gi}}
```

## Limitations and trade-offs
- You operate the storage failure domain: node disk loss, replication lag, and noisy neighbours become your cluster's problem, not a cloud block store's.
- Engine choice (LocalPV vs replicated vs cStor/Jiva lineage) has sizing/HA trade-offs; mixing engines multiplies upgrade/backup testing.

## Security and trust
- CSI/node components are privileged storage code: pin images by digest where supported, restrict who can create StorageClasses/PVs, and snapshot before engine upgrades.
- Test restore paths on copies; a PVC is not a backup, and replicated volumes replicate deletions/corruption too.

## Version notes
- OpenEBS follows semver across engines/operators; the exact latest stable release is not pinned — check GitHub releases and supported Kubernetes versions before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The openebs/openebs repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official OpenEBS documentation covers LocalPV and replicated persistent volumes, CSI drivers, StorageClasses, installation, and stateful-workload storage. | openebs.io | 2026-12-11 |

**Unknowns:** Latest stable OpenEBS/engine versions and supported Kubernetes matrix are not pinned here; check openebs/openebs releases and official docs before upgrading storage.
