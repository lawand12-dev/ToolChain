---
schema_version: "2.0.0"
id: "tech:kubernetes"
record_revision: 1
kind: "developer_tool"
name: "Kubernetes"
aliases:
  - "K8s"
summary: "Open-source container orchestration platform for declarative workload scheduling, service discovery, rolling deployments, autoscaling, and multi-node resilience."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags:
  - "open-source"
  - "self-hosted"
  - "containers"
  - "kubernetes"
maintainer:
  name: "Cloud Native Computing Foundation (CNCF)"
  type: "foundation"
  url: "https://kubernetes.io"
external_ids:
  context7_id: "/kubernetes/kubernetes"
  github_repo: "kubernetes/kubernetes"
  wikidata_qid: "Q22661306"
links:
  official_site: "https://kubernetes.io"
  documentation: "https://kubernetes.io/docs/home/"
  repository: "https://github.com/kubernetes/kubernetes"
  changelog: "https://github.com/kubernetes/kubernetes/releases"
  security_advisories: "https://kubernetes.io/docs/reference/issues-security/official-cve-feed/"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source orchestrator; managed cloud control planes (EKS, GKE, AKS) incur cloud provider fees."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "cloud"
languages:
  - "Go"
software_status:
  state: "active"
  replaced_by: null
  note: "Maintains three recent minor release streams with security patches (1.37, 1.36, 1.35)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.37.2"
  recommended_version: "1.36.x or 1.37.x (match managed cloud provider support)"
  minimum_supported: "1.35.x"
  lts: null
  tracked_majors:
    - major: "1.37"
      status: "current"
      released_at: null
      eol_at: null
      docs_url: "https://kubernetes.io/docs/home/"
      snapshot_path: null
      migration_url: null
    - major: "1.36"
      status: "supported"
      released_at: null
      eol_at: "2027-06-28"
      docs_url: "https://kubernetes.io/docs/home/"
      snapshot_path: null
      migration_url: null
    - major: "1.35"
      status: "maintenance"
      released_at: null
      eol_at: "2027-02-28"
      docs_url: "https://kubernetes.io/docs/home/"
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You run multiple containerized microservices requiring automated bin-packing, health-checked rollouts, horizontal autoscaling, and cloud-portable workload specs."
      evidence_ids:
        - "ev-001"
  avoid_when:
    - statement: "You are a small team deploying one web app and database where a single container host, Docker Compose, or serverless platform avoids cluster operational overhead."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "Provides industry-standard workload portability and resilience at the cost of substantial operational complexity across networking, RBAC, upgrades, and storage."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Runs OCI container images built with Docker or BuildKit via containerd/CRI-O."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:opentofu"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenTofu provisions underlying VPCs, IAM, and managed Kubernetes clusters."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prometheus scrapes Kubernetes node, pod, and control-plane metrics natively."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "network_service"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required:
    - "cluster_rbac"
    - "network_policies"
    - "pod_security_standards"
  trust_notes: "Enforce Pod Security Standards (restricted), least-privilege RBAC, NetworkPolicies, and non-root containers by default."
evidence:
  - id: "ev-001"
    claim: "kubernetes/kubernetes repository confirms Apache-2.0 license and stable releases v1.37.2, v1.36.6, and v1.35.10."
    source_url: "https://github.com/kubernetes/kubernetes/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.37.2"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official documentation for Kubernetes describes setup, features, and usage workflows."
    source_url: "https://kubernetes.io/docs/home/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site for Kubernetes describes the product, its features, and intended use."
    source_url: "https://kubernetes.io"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Kubernetes contains source code, README, and project documentation."
    source_url: "https://github.com/kubernetes/kubernetes"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Managed control-plane pricing and extended-support fees vary across AWS EKS, Google GKE, and Azure AKS."
spec:
  interface: "daemon"
  install_methods:
    - "managed cloud (EKS / GKE / AKS)"
    - "kubeadm"
    - "k3s / kind (local)"
  primary_workflows:
    - "container_scheduling"
    - "rolling_deployments"
    - "autoscaling"
    - "service_discovery"
  config_files:
    - "deployment.yaml"
    - "kustomization.yaml"
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Kubernetes

## Overview
Kubernetes (K8s) is a CNCF-graduated container orchestrator that automates scheduling, self-healing, rolling updates, configuration injection, and horizontal scaling for OCI containerized workloads across clusters of machines.

## When to use
- Multi-service production architectures requiring zero-downtime rollouts, multi-AZ availability, and standardized declarative manifests.
- Organizations operating hybrid or multi-cloud infrastructure that want portable workload contracts.

## When to avoid
- Early-stage MVPs or single-service apps where Docker Compose, Caddy, or serverless hosting cuts maintenance time dramatically.

## Installation and setup
For local cluster development with `kind` and `kubectl`:

```bash
kubectl version --client
```

## Configuration and usage
Define explicit CPU/memory requests and limits, readiness probes, non-root `securityContext`, and `NetworkPolicy` isolation on every Deployment.

## Limitations and trade-offs
- **Upgrade cadence:** Minor versions move rapidly; clusters more than 3 minors behind lose upstream security patches.
- **Cognitive load:** Teams must manage ingress, DNS, TLS, secrets, observability, and persistent volumes deliberately.

## Security and trust
- Enforce Kubernetes Pod Security Standards (`restricted` profile) on application namespaces.
- Never mount cluster-admin service accounts into application pods; restrict east-west traffic with default-deny `NetworkPolicy`.

## Version notes
- Latest verified stable release is `1.37.2` (with `1.36.6` and `1.35.10` active patch streams, observed 2026-12-01).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license and v1.37.2 / v1.36.6 / v1.35.10 releases | kubernetes/kubernetes Releases | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Managed control-plane fees and extended-support surcharges differ across cloud providers and were not audited here.
