---
schema_version: "2.0.0"
id: "tech:argo-rollouts"
record_revision: 2
kind: "developer_tool"
name: "Argo Rollouts"
aliases: []
summary: "Kubernetes progressive-delivery controller providing canary/blue-green Rollouts with automated analysis, metrics-triggered promotion or rollback, and traffic integration."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "kubernetes", "ci-cd", "self-hosted"]
maintainer:
  name: "Argoproj contributors"
  type: "community"
  url: "https://argoproj.github.io/argo-rollouts/"
external_ids:
  github_repo: "argoproj/argo-rollouts"
links:
  official_site: "https://argoproj.github.io/argo-rollouts/"
  documentation: "https://argoproj.github.io/argo-rollouts/features/"
  repository: "https://github.com/argoproj/argo-rollouts"
  changelog: "https://github.com/argoproj/argo-rollouts/releases"
  pricing: null
  security_advisories: "https://github.com/argoproj/argo-rollouts/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source controller self-hosted on Kubernetes; cluster compute and ingress/traffic plumbing are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 Argoproj project; controller versions roll independently of the Kubernetes/app versions it deploys."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.11.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-02-01"
    - major: '1'
      status: current
      released_at: "2021-05-20"
fit:
  use_when:
    - statement: "You deploy to Kubernetes and need canary/blue-green releases with automated metric analysis and automatic promotion or rollback per step."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need plain rolling Deployments, or your delivery is GitOps-only with no traffic-shaping/analysis requirements (Argo CD alone may suffice)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich progressive delivery (weighted canaries, analysis runs, traffic providers) traded against CRD/RBAC complexity and metrics wiring."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Rollouts run as a Kubernetes controller managing ReplicaSets/Services via the Rollout CRD in-cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:argo-cd"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Argo CD syncs Rollout manifests from Git while the Rollouts controller steers traffic/analysis during the release."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Argo Rollouts can query Prometheus metrics to verify KPIs and drive promotion or rollback."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_rbac", "metrics_provider_access", "ingress_or_mesh_access"]
  trust_notes: "The Rollouts controller holds RBAC to create services and analysis jobs and reads production metrics: scope its service account per namespace and treat Rollout YAML from untrusted repos as deploy code."
evidence:
  - id: "ev-001"
    claim: "The argoproj/argo-rollouts repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/argoproj/argo-rollouts/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Argo Rollouts documentation covers canary/blue-green strategies, analysis runs/templates, traffic routing providers, and installation."
    source_url: "https://argoproj.github.io/argo-rollouts/features/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official argoproj/argo-rollouts release v1.11.0 confirms latest stable version 1.11.0."
    source_url: "https://github.com/argoproj/argo-rollouts/releases/tag/v1.11.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official argoproj/argo-rollouts releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/argoproj/argo-rollouts/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Argo Rollouts README lists metric provider integration including Prometheus for verifying updates and driving promotion or rollback."
    source_url: "https://raw.githubusercontent.com/argoproj/argo-rollouts/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Argo Rollouts release number is not pinned here; check argoproj/argo-rollouts releases before pinning controller images."
spec:
  interface: "daemon"
  install_methods: ["kubectl apply (manifests)", "Helm chart"]
  primary_workflows: ["canary progressive delivery", "blue-green deployments", "automated analysis and rollback", "manual promotion gates"]
  config_files: ["Rollout CR manifests", "AnalysisTemplate/AnalysisRun CRs"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Argo Rollouts

## Overview
Argo Rollouts is the Apache-2.0 Argoproj progressive-delivery controller for Kubernetes: instead of a plain
Deployment, a `Rollout` CR declares canary steps (traffic weights 5% → 25% → 100%), blue-green promotion, or canary
with background analysis — metric queries (Prometheus, Datadog, metrics providers) auto-promote or roll back. It
integrates with ingress/service-mesh traffic providers and with Argo CD GitOps sync.

## When to use
- You deploy to Kubernetes and need canary/blue-green releases with automated metric analysis and automatic promotion or rollback per step.

## When to avoid
- You only need plain rolling Deployments, or your delivery is GitOps-only with no traffic-shaping/analysis requirements (Argo CD alone may suffice).

## Installation and setup
Install the controller into the `argo-rollouts` namespace (manifests or Helm per official docs), then verify the CRDs
exist:

```bash
kubectl create namespace argo-rollouts
kubectl apply -n argo-rollouts -f https://github.com/argoproj/argo-rollouts/releases/latest/download/install.yaml
kubectl get crd rollouts.argoproj.io
```

## Configuration and usage
A canary Rollout steps traffic gradually and runs analysis between steps; rollback is automatic on failed analysis:

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: web
spec:
  replicas: 5
  strategy:
    canary:
      steps:
        - setWeight: 20
        - pause: {duration: 10m}
        - setWeight: 100
```

## Limitations and trade-offs
- Requires traffic plumbing (Service/ingress/mesh integration) and queryable metrics per canary step; without them analysis gates are theatre.
- CRD + controller + analysis jobs add operational surface (RBAC, namespaces, dashboard/plugin) beyond a Deployment.

## Security and trust
- Scope controller RBAC to only the namespaces/services it manages; a cluster-admin controller can rewrite production traffic.
- Analysis queries and webhooks must not leak secrets into Rollout status/logs; review AnalysisTemplates like production code.

## Version notes
- Argo Rollouts follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning images/charts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The argoproj/argo-rollouts repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Argo Rollouts documentation covers canary/blue-green strategies, analysis runs/templates, traffic routing providers, and installation. | argoproj.github.io | 2026-12-11 |

**Unknowns:** Latest stable Argo Rollouts release number is not pinned here; check argoproj/argo-rollouts releases before pinning controller images.
