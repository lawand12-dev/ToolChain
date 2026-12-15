---
schema_version: "2.0.0"
id: "tech:argo-cd"
record_revision: 2
kind: "cloud_service"
name: "Argo CD"
aliases: []
summary: "Declarative GitOps continuous-delivery controller syncing Kubernetes cluster state from Git with application health, diffs, rollbacks, and a UI."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "self-hosted", "kubernetes", "ci-cd", "git"]
maintainer:
  name: "Argoproj (CNCF)"
  type: "community"
  url: "https://argoproj.github.io/argo-cd/"
external_ids:
  github_repo: "argoproj/argo-cd"
links:
  official_site: "https://argoproj.github.io/argo-cd/"
  documentation: "https://argo-cd.readthedocs.io/en/stable/"
  repository: "https://github.com/argoproj/argo-cd"
  changelog: "https://github.com/argoproj/argo-cd/releases"
  pricing: null
  security_advisories: "https://github.com/argoproj/argo-cd/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source controller self-hosted on your Kubernetes cluster; managed offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Recorded as cloud_service per catalog brief; operationally Argo CD is a self-hosted in-cluster controller, not a vendor-hosted SaaS."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.6.6"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2023-08-07'
      eol_at: '2025-11-04'
    - major: '3'
      status: current
      released_at: '2025-05-06'
fit:
  use_when:
    - statement: "You want Git to be the source of truth for Kubernetes deployments with automated sync, drift detection, health status, and one-click rollback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You deploy non-Kubernetes workloads from Nomad/VMs, or you need imperative pipeline orchestration rather than declarative reconciliation."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Pull-based GitOps safety and auditability, traded against running an in-cluster controller and modelling apps/projects/RBAC correctly."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Argo CD runs as a Kubernetes controller and reconciles Application resources into cluster workloads."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Argo CD renders Helm charts and values for Applications through its Helm integration."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:flux"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Kubernetes GitOps continuous delivery tools; Argo CD centers on Application CRDs and a UI, Flux on toolkit controllers."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_admin_or_scoped_rbac", "git_repository_access", "outbound_network"]
  trust_notes: "Argo CD service accounts can apply arbitrary manifests: scope AppProject destinations, restrict repo credentials, enable SSO/RBAC, and review sync policies like production code."
evidence:
  - id: "ev-001"
    claim: "The argoproj/argo-cd repository publishes Argo CD under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/argoproj/argo-cd"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Argo CD documentation covers Applications, ApplicationSets, sync policies, RBAC, and cluster/repository configuration."
    source_url: "https://argo-cd.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official argo-cd release v3.6.6 confirms latest stable version 3.6.6."
    source_url: https://github.com/argoproj/argo-cd/releases/tag/v3.6.6
    source_tier: "tier1_official_primary"
    version_scope: "3.6.6"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official argo-cd releases list the 2.x and 3.x release lines with 3.x current."
    source_url: https://github.com/argoproj/argo-cd/releases
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official argo-cd release history dates the 2.x line from 2023-08-07 and the 3.x line from 2025-05-06."
    source_url: https://github.com/argoproj/argo-cd/releases
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Argo CD Helm documentation describes rendering Helm charts, values, hooks, and plugins for Applications."
    source_url: https://argo-cd.readthedocs.io/en/stable/user-guide/helm/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Flux documentation describes Flux as a GitOps continuous delivery tool for Kubernetes applications and infrastructure."
    source_url: https://fluxcd.io/flux/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns: []
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "gRPC", "CLI (argocd)", "GitOps reconciliation"]
  auth_methods: ["oidc", "rbac", "api_token"]
  regions_summary: "Runs inside your own Kubernetes cluster; no vendor region model"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Applications are declarative Git/Kubernetes resources; cluster and repo credentials must be re-registered on migration"
---

# Argo CD

## Overview
Argo CD is a CNCF declarative GitOps controller that continuously reconciles Kubernetes cluster state with manifests stored in Git (including Helm/Kustomize sources). Applications report synced/health status, show diffs, and support automated pruning, self-heal, and rollback. Despite the `cloud_service` kind used here, Argo CD is self-hosted software running inside your cluster — the `self_hostable` flag records that honestly.

## When to use
- You want Git to be the source of truth for Kubernetes deployments with automated sync, drift detection, health status, and one-click rollback.

## When to avoid
- You deploy non-Kubernetes workloads from Nomad/VMs, or you need imperative pipeline orchestration rather than declarative reconciliation.

## Installation and setup
Pin the manifest URL to a specific release tag in production rather than tracking `stable`, and retrieve the initial admin secret from the cluster secret store.

```bash
kubectl create namespace argocd
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
kubectl get pods -n argocd
```

## Configuration and usage
An Application resource binds a Git path to a destination namespace; tighten `project` destinations and sync policy as you harden it:

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: guestbook
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/example/guestbook.git
    targetRevision: HEAD
    path: manifests
  destination:
    server: https://kubernetes.default.svc
    namespace: guestbook
```

## Limitations and trade-offs
- Git becomes both source and audit trail: bad merges deploy automatically unless PR gates and Applications restrict auto-sync.
- Secrets handling (Sealed Secrets/External Secrets) and multi-cluster credential management add operational surface.

## Security and trust
- Scope Argo CD's cluster role via AppProjects, disable admin password login after SSO, and rotate repository/cluster credentials.
- Treat the `argocd` namespace and its service accounts as production-privileged infrastructure.

## Version notes
- Argo CD follows semver on the 2.x/3.x-era lines; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The argoproj/argo-cd repository publishes Argo CD under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Argo CD documentation covers Applications, ApplicationSets, sync policies, RBAC, and cluster/repository configuration. | argo-cd.readthedocs.io | 2026-12-11 |

**Unknowns:** Latest stable Argo CD release number is not pinned in this entry; check argoproj/argo-cd releases before pinning.
