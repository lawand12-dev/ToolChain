---
schema_version: "2.0.0"
id: "tech:headlamp"
record_revision: 2
kind: "developer_tool"
name: "Headlamp"
aliases: []
summary: "Open-source Kubernetes web and desktop UI for browsing, inspecting, editing, and troubleshooting cluster resources, pods, logs, and terminals across kubeconfigs, with an extensible plugin system."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "editor", "self-hosted"]
maintainer:
  name: "Headlamp (Kubernetes SIGs)"
  type: "community"
  url: "https://headlamp.dev"
external_ids:
  github_repo: "kubernetes-sigs/headlamp"
links:
  official_site: "https://headlamp.dev"
  documentation: "https://github.com/kubernetes-sigs/headlamp/blob/main/README.md"
  repository: "https://github.com/kubernetes-sigs/headlamp"
  changelog: "https://github.com/kubernetes-sigs/headlamp/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source UI free to run; Kubernetes clusters and hosting are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream under Kubernetes SIGs; Headlamp releases track Kubernetes client support independently of cluster versions."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.46.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-11-16"
fit:
  use_when:
    - statement: "You operate Kubernetes clusters and want an open-source graphical UI to inspect/edit resources, stream logs, open pod terminals/shells, and troubleshoot across kubeconfigs without a proprietary IDE."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully managed multi-cluster control plane with built-in GitOps/tenancy (Rancher/enterprise UIs) or have no GUI workflow at all."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Open-source, plugin-extensible cluster UI you can run in-cluster or on the desktop, traded against operating/authenticating the UI itself and kubeconfig credentials on user machines."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Headlamp connects to clusters via kubeconfig contexts and the Kubernetes API for browsing, edits, logs, and terminal access."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:lens"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-source web/desktop Kubernetes UI alternative to Lens for teams preferring Apache-2.0, in-cluster deployment, and plugins over a proprietary desktop IDE."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Headlamp is installed in-cluster via the headlamp/headlamp Helm chart."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubeconfig_credentials", "cluster_roles", "filesystem_access"]
  trust_notes: "Headlamp can edit/delete resources and exec into pods with your kubeconfig identity: use per-user least-privilege contexts, gate in-cluster deployments with proper auth, and review plugins."
evidence:
  - id: "ev-001"
    claim: "The kubernetes-sigs/headlamp repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/kubernetes-sigs/headlamp/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Headlamp README/docs describe a Kubernetes web/desktop app for viewing/editing resources, logs, terminals, multi-cluster kubeconfigs, and plugin extensibility."
    source_url: "https://github.com/kubernetes-sigs/headlamp/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official kubernetes-sigs/headlamp release v0.46.0 publishes version 0.46.0."
    source_url: "https://github.com/kubernetes-sigs/headlamp/releases/tag/v0.46.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.46.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official kubernetes-sigs/headlamp releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/kubernetes-sigs/headlamp/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Headlamp in-cluster installation documentation states the easiest way to install Headlamp in an existing cluster is to use Helm with the Headlamp chart (helm install headlamp/headlamp)."
    source_url: "https://headlamp.dev/docs/latest/installation/in-cluster/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Headlamp release, supported Kubernetes versions, and in-cluster auth/OIDC setup details are not pinned here; check kubernetes-sigs/headlamp releases/docs for your cluster."
spec:
  interface: "gui"
  install_methods: ["official desktop installers (macOS/Windows/Linux)", "in-cluster (Helm/Docker) per official docs"]
  primary_workflows: ["connect to clusters via kubeconfig contexts", "browse, create, and edit Kubernetes resources graphically", "view logs, events, and pod details; open shells/terminals", "extend with Headlamp plugins"]
  config_files: ["kubeconfig (~/.kube/config)", "Headlamp preferences/plugins", "in-cluster deployment values (Helm)"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Headlamp

## Overview
Headlamp is the Kubernetes SIGs' open-source cluster UI: a web app also packaged as a desktop app that reads your kubeconfigs, browses workloads/resources, edits YAML, streams logs, and opens pod shells/terminals across clusters. It is Apache-2.0 and plugin-extensible, deployable on a laptop or in-cluster — the open counterpart to Lens-style desktop IDEs.

## When to use
- You operate Kubernetes clusters and want an open-source graphical UI to inspect/edit resources, stream logs, open pod terminals/shells, and troubleshoot across kubeconfigs without a proprietary IDE.

## When to avoid
- You need a fully managed multi-cluster control plane with built-in GitOps/tenancy (Rancher/enterprise UIs) or have no GUI workflow at all.

## Installation and setup
Install Headlamp Desktop from official installers (or deploy in-cluster per official docs), then point it at existing kubeconfig contexts:

```bash
# Verify current installer/Helm steps in official Headlamp docs for your OS/cluster
headlamp --version # example; verify CLI surface in official docs
```

## Configuration and usage
Use per-user, least-privilege kubeconfigs so the UI can only do what your RBAC allows; treat UI edits like kubectl apply:

```
# ~/.kube/config contexts per cluster (one identity per person/environment)
# Headlamp: connect context -> workload -> Logs/Shell; edit YAML only under change review
```

## Limitations and trade-offs
- A GUI around your kubeconfig identity: shared cluster-admin contexts make Headlamp a browser around root cluster access.
- In-cluster deployment needs deliberate auth/exposure design; the UI itself adds upgrade, plugin, and ingress surface to operate.

## Security and trust
- Per-user kubeconfigs with least-privilege roles; never import a shared admin config into a desktop/in-cluster UI.
- Review Headlamp plugins/extensions before installing, and prefer GitOps as record of truth over UI edits made from laptops.

## Version notes
- Headlamp follows semver with Kubernetes-version support per release; the exact latest stable is not pinned — check GitHub releases/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The kubernetes-sigs/headlamp repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Headlamp README/docs describe a Kubernetes web/desktop app for viewing/editing resources, logs, terminals, multi-cluster kubeconfigs, and plugin extensibility. | github.com | 2026-12-11 |

**Unknowns:** Latest stable Headlamp release, supported Kubernetes versions, and in-cluster auth/OIDC setup details are not pinned here; check kubernetes-sigs/headlamp releases/docs for your cluster.
