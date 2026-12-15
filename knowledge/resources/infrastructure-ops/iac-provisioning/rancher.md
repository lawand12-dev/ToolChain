---
schema_version: "2.0.0"
id: "tech:rancher"
record_revision: 2
kind: "cloud_service"
name: "Rancher"
aliases: ["Rancher Manager"]
summary: "Kubernetes management platform provisioning, importing, and governing clusters across clouds and on-premises with centralized RBAC, policy, and Fleet GitOps delivery."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "self-hosted", "kubernetes", "containers", "security"]
maintainer:
  name: "SUSE (Rancher)"
  type: "company"
  url: "https://www.rancher.com"
external_ids:
  github_repo: "rancher/rancher"
links:
  official_site: "https://www.rancher.com"
  documentation: "https://ranchermanager.docs.rancher.com/"
  repository: "https://github.com/rancher/rancher"
  changelog: "https://github.com/rancher/rancher/releases"
  pricing: null
  security_advisories: "https://github.com/rancher/rancher/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Rancher Manager is free to self-host; SUSE commercial support/subscriptions are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "browser", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Recorded as cloud_service per catalog brief; Rancher Manager is self-hosted software (single-node Docker is for evaluation, HA installs use Helm on a cluster)."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.16.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2025-11-24"
fit:
  use_when:
    - statement: "You run many clusters (cloud, on-prem, edge, K3s/RKE2) and want one UI/API for provisioning, upgrades, RBAC, and policy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You operate a single simple cluster and a plain kubeconfig plus GitOps already covers your needs without a management layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Consistent multi-cluster governance and provisioning, traded against operating another production control plane and its upgrade cadence."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rancher provisions or imports Kubernetes clusters and proxies administration through its management API/UI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:argo-cd"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Rancher bundles Fleet for GitOps delivery; single-cluster GitOps-only teams may prefer Argo CD without cluster management."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rancher Manager can be installed with Helm charts, and Helm manages Kubernetes application packages on Rancher-managed clusters."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_admin_or_scoped_rbac", "cloud_provider_credentials", "outbound_network"]
  trust_notes: "Rancher admins effectively control every managed cluster: enforce SSO/MFA, least-privilege global roles, separate duties, and back up the management database."
evidence:
  - id: "ev-001"
    claim: "The rancher/rancher repository publishes Rancher under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/rancher/rancher"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Rancher Manager documentation covers installation (Docker/Helm HA), cluster provisioning/import, RBAC, Fleet, and operations."
    source_url: "https://ranchermanager.docs.rancher.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official rancher/rancher release v2.16.0 confirms version 2.16.0 in this record."
    source_url: "https://github.com/rancher/rancher/releases/tag/v2.16.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.16.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official rancher/rancher releases page publishes the Rancher release history used for tracked majors."
    source_url: "https://github.com/rancher/rancher/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Helm site describes Helm as the package manager for Kubernetes."
    source_url: "https://helm.sh/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Rancher Manager release number is not pinned in this entry; check rancher/rancher releases and upgrade paths before pinning."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "Kubernetes API", "CLI (rancher/kubectl)", "Fleet GitOps"]
  auth_methods: ["oidc", "sso", "rbac", "api_token"]
  regions_summary: "Runs in your own cluster or single node; manages clusters in any region you define"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Clusters remain standard Kubernetes; Rancher projects, roles, Fleet bundles, and cloud credentials need re-creation elsewhere"
---

# Rancher

## Overview
Rancher (Rancher Manager) is SUSE's open-source multi-cluster Kubernetes management platform: it provisions clusters on cloud/node providers or imports existing ones (including RKE2/K3s), then centralises upgrades, ingress, RBAC, policy, and Fleet-based GitOps delivery behind one UI and API. Despite the `cloud_service` kind here, it is self-hosted; `self_hostable` records that honestly.

## When to use
- You run many clusters (cloud, on-prem, edge, K3s/RKE2) and want one UI/API for provisioning, upgrades, RBAC, and policy.

## When to avoid
- You operate a single simple cluster and a plain kubeconfig plus GitOps already covers your needs without a management layer.

## Installation and setup
Single-node Docker is for evaluation only; production uses the Helm HA install on a Kubernetes cluster. Pull the bootstrap admin password from the server container/logs after first boot:

```bash
docker run -d --restart=unless-stopped --privileged \
  -p 80:80 -p 443:443 --name rancher rancher/rancher:latest
```

## Configuration and usage
Manage clusters declaratively where possible and keep Fleet bundles in Git; day-2 operations go through the UI/API:

```bash
kubectl get clusters.management.cattle.io
kubectl -n fleet-default get gitrepos.fleet.cattle.io
```

## Limitations and trade-offs
- The management server becomes tier-0 infrastructure: its database backup and upgrade windows gate fleet changes.
- Provisioning drivers, node templates, and cloud credentials add modelling overhead versus hand-run clusters.

## Security and trust
- Rancher global admins can reach every managed cluster: require SSO/MFA and audit role assignments.
- Scope downstream cluster roles narrowly and rotate cloud credentials used by node providers.

## Version notes
- Rancher Manager follows semver with a supported-upgrade path between minors; the exact latest stable release is not pinned in this entry — check releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rancher/rancher repository publishes Rancher under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Rancher Manager documentation covers installation (Docker/Helm HA), cluster provisioning/import, RBAC, Fleet, and operations. | ranchermanager.docs.rancher.com | 2026-12-11 |

**Unknowns:** Latest stable Rancher Manager release number is not pinned in this entry; check rancher/rancher releases and upgrade paths before pinning.
