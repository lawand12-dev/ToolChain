---
schema_version: "2.0.0"
id: "tech:gke"
record_revision: 2
kind: "cloud_service"
name: "Google Kubernetes Engine"
aliases: ["GKE"]
summary: "Google Cloud managed Kubernetes service operating container workloads on Google-managed control planes in Standard or Autopilot mode via gcloud and Kubernetes APIs."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["managed-saas", "kubernetes", "containers", "api-first"]
maintainer:
  name: "Google Cloud"
  type: "company"
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com/kubernetes-engine"
  documentation: "https://cloud.google.com/kubernetes-engine/docs"
  repository: null
  changelog: null
  pricing: "https://cloud.google.com/kubernetes-engine/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud service billed per cluster mode: cluster management fees plus underlying compute, storage, networking, and ingress per official GKE pricing."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free tier
      price_usd_month: null
      summary: Provides $74.40 in monthly credits per billing account, equivalent to one free Autopilot or zonal Standard cluster per month; credits apply only to zonal and Autopilot clusters and unused credits do not roll over.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted managed Kubernetes continuously updated; no single product version."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want container workloads on managed Kubernetes in Google Cloud without operating control planes yourself, in Standard (node-managed) or Autopilot (pod-managed) mode.", evidence_ids: ["ev-002"]}
    - {statement: "You already standardise on Google Cloud IAM, gcloud, and VPC-native clusters and want Kubernetes APIs as the deployment surface.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully self-hosted, single-tenant, or air-gapped control plane, or must avoid hyperscaler APIs and IAM entirely.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Managed control plane and autoscaling reduce cluster operations, traded against Google-specific IAM, networking, and per-mode pricing complexity.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:kubernetes", relation: "works_with", status: "conditional", conditions: "GKE exposes standard Kubernetes APIs; workloads are deployed with kubectl/Helm manifests against GKE clusters.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gcp", relation: "requires", status: "conditional", conditions: "GKE is a Google Cloud service operated within a GCP project/billing account through Google Cloud APIs and IAM.", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:terraform", relation: "works_with", status: "conditional", conditions: "Terraform/OpenTofu provision GKE clusters and related Google Cloud resources through the Google provider.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:helm", relation: "works_with", status: "conditional", conditions: "Helm charts deploy applications onto GKE clusters via the Kubernetes API after cluster access is configured.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gcp_credentials", "outbound_network"]
  trust_notes: "Use Workload Identity and short-lived credentials, scope IAM roles per cluster/project, enable private clusters where required, and never commit kubeconfig secrets or service-account keys."
evidence:
  - {id: "ev-001", claim: "Official GKE pricing page explains cluster management fees, compute pricing by mode, and a financially backed SLA; specific current prices are not pinned in this entry.", source_url: "https://cloud.google.com/kubernetes-engine/pricing", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Google Kubernetes Engine documentation covers deploying, managing, and scaling containerized applications on Kubernetes powered by Google Cloud.", source_url: "https://cloud.google.com/kubernetes-engine/docs", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official GKE pricing page explains cluster management fees and mode-based pricing for Google Kubernetes Engine."
    source_url: "https://cloud.google.com/kubernetes-engine/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current prices, free-tier credits, SLA tiers, and regional/zone availability differ per cluster mode and change over time; check official GKE pricing before budgeting."
  - "Feature parity between Standard and Autopilot modes and per-release Kubernetes minor-version support windows were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["Kubernetes API", "REST", "gRPC", "CLI (gcloud)"]
  auth_methods: ["oauth2", "service_account", "sso", "workload_identity"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Kubernetes manifests and container images port across clouds; Google IAM bindings, load-balancer/storage integrations, and managed-service glue need migration work"
---

# Google Kubernetes Engine

## Overview
Google Kubernetes Engine (GKE) is Google Cloud's managed Kubernetes service. Google operates the control plane; you deploy container workloads through standard Kubernetes APIs in Standard mode (you manage node pools) or Autopilot mode (Google manages nodes and bills per pod resources).

## When to use
- Container workloads on Google Cloud needing managed control planes, autoscaling, and standard Kubernetes deployment APIs.
- Teams already using Google Cloud IAM, VPC, and `gcloud` automation.

## When to avoid
- Fully self-hosted or air-gapped clusters, or workloads that must avoid hyperscaler IAM/APIs entirely.

## Installation and setup
Install the Google Cloud SDK, authenticate, and create a cluster:

```bash
gcloud auth login
gcloud config set project my-project
gcloud container clusters create my-cluster --zone europe-west3-a
gcloud container clusters get-credentials my-cluster --zone europe-west3-a
```

## Configuration and usage
Deploy with standard Kubernetes manifests via `kubectl`:

```bash
kubectl create deployment web --image=nginx
kubectl expose deployment web --port=80 --type=LoadBalancer
kubectl get pods
```

## Limitations and trade-offs
- Standard mode leaves node-pool upgrades and capacity tuning to you; Autopilot trades that control for per-pod billing and constraints.
- Pricing has layers (management fee, compute, storage, egress, ingress) that differ by mode; budget with tags and alerts.

## Security and trust
- Prefer Workload Identity for pods and short-lived credentials in CI; avoid downloadable service-account keys.
- Scope IAM per project/cluster, restrict control-plane access (private clusters/authorised networks), and audit bindings regularly.

## Version notes
- GKE is a continuously updated hosted service (`unversioned`); the Kubernetes minor version and `gcloud` SDK version independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official GKE pricing explains management fees, mode pricing, and SLA | https://cloud.google.com/kubernetes-engine/pricing | 2026-12-11 |
| `ev-002` | Official GKE documentation covers deploying and managing Kubernetes workloads | https://cloud.google.com/kubernetes-engine/docs | 2026-12-11 |

**Unknowns:** Exact current prices, free-tier credits, SLA tiers, and regional/zone availability differ per cluster mode and change over time; check official GKE pricing before budgeting. Feature parity between Standard and Autopilot modes and per-release Kubernetes minor-version support windows were not verified in this record.
