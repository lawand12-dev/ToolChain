---
schema_version: "2.0.0"
id: "tech:flagger"
record_revision: 2
kind: "developer_tool"
name: "Flagger"
aliases: ["Flux Flagger"]
summary: "Progressive-delivery operator for Kubernetes automating canary, A/B, and blue-green releases with metric-based promotion/rollback, integrated with Flux and service meshes/ingresses."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "kubernetes", "ci-cd", "self-hosted"]
maintainer:
  name: "Flux contributors"
  type: "community"
  url: "https://flagger.app/"
external_ids:
  github_repo: "fluxcd/flagger"
links:
  official_site: "https://flagger.app/"
  documentation: "https://docs.flagger.app/"
  repository: "https://github.com/fluxcd/flagger"
  changelog: "https://github.com/fluxcd/flagger/releases"
  pricing: null
  security_advisories: "https://github.com/fluxcd/flagger/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source operator self-hosted on Kubernetes; cluster, mesh/ingress, and metrics backends are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 Flux-ecosystem project; Flagger releases roll independently of Flux/Kubernetes versions it orchestrates."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.45.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2018-10-07"
    - major: '1'
      status: current
      released_at: "2020-06-17"
fit:
  use_when:
    - statement: "You want automated canary/blue-green/A-B analysis on Kubernetes (especially alongside Flux GitOps) with mesh/ingress traffic shifting and metric gates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need only plain Deployment rollouts, or your progressive delivery is owned by a service mesh/product platform rather than a dedicated operator."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Operator-driven automated analysis and rollback across many traffic providers, traded against CRD/webhook/metric complexity in-cluster."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Flagger runs as a Kubernetes operator reconciling Canary CRs against Deployments/Services in-cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fluxcd"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flagger is the progressive-delivery component commonly paired with Flux's GitOps controllers for automated releases."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flagger metric checks run Prometheus queries through MetricTemplates to validate canaries."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_rbac", "metrics_provider_access", "mesh_or_ingress_access"]
  trust_notes: "Flagger's controller can shift production traffic and trigger rollbacks from metric webhooks: restrict its RBAC, authenticate metric/webhook endpoints, and review Canary CRs in Git."
evidence:
  - id: "ev-001"
    claim: "The fluxcd/flagger repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/fluxcd/flagger/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Flagger documentation covers canary/A-B/blue-green strategies, metric checks, mesh/ingress providers, alerts, and installation."
    source_url: "https://docs.flagger.app/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official fluxcd/flagger release v1.45.0 confirms version 1.45.0 exists as a published GitHub release."
    source_url: "https://github.com/fluxcd/flagger/releases/tag/v1.45.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.45.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official fluxcd/flagger releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/fluxcd/flagger/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Flagger documentation describes MetricTemplate custom resources that run a query against a metric provider and validate the canary by threshold, with a Prometheus queries section."
    source_url: "https://docs.flagger.app/usage/metrics"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Flagger release number is not pinned here; check fluxcd/flagger releases before pinning operator images/charts."
spec:
  interface: "daemon"
  install_methods: ["Helm chart", "kubectl apply (manifests)"]
  primary_workflows: ["automated canary releases", "A/B and blue-green promotion", "metric-based rollback", "webhook gates and alerts"]
  config_files: ["Canary CR manifests", "MetricTemplate CRs"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Flagger

## Overview
Flagger is the Apache-2.0 progressive-delivery operator from the Flux ecosystem: a `Canary` CR wraps a
Deployment/Service pair, Flagger shifts traffic (via service mesh, ingress, or Gateway API providers) through
canary/A-B/blue-green steps, runs metric checks (Prometheus, Datadog, webhooks) and load tests between steps, and
promotes or rolls back automatically — commonly driven by Flux GitOps image automation.

## When to use
- You want automated canary/blue-green/A-B analysis on Kubernetes (especially alongside Flux GitOps) with mesh/ingress traffic shifting and metric gates.

## When to avoid
- You need only plain Deployment rollouts, or your progressive delivery is owned by a service mesh/product platform rather than a dedicated operator.

## Installation and setup
Install Flagger (Helm or manifests per docs) alongside your mesh/ingress provider, then confirm its CRDs/operator are
running:

```bash
helm repo add flagger https://flagger.app
helm upgrade --install flagger/flagger --namespace flagger-system --create-namespace --set meshProvider=nginx
kubectl -n flagger-system get pods
```

## Configuration and usage
A Canary CR declares the target workload, traffic stepping, service wiring, and metric checks:

```yaml
apiVersion: flagger.app/v1beta1
kind: Canary
metadata:
  name: web
spec:
  targetRef: {apiVersion: apps/v1, kind: Deployment, name: web}
  service: {name: web-primary}
  canaryAnalysis:
    threshold: 5
    maxWeight: 50
    stepWeight: 5
    metrics:
      - name: request-success-rate
        thresholdRange: {min: 99}
```

## Limitations and trade-offs
- Needs a supported traffic provider and queryable metrics/webhooks; providers differ in header/A-B behaviour, so test routing on your stack.
- Operator webhooks and CR reconciliation add failure modes (stuck canaries, blocked rollbacks) that plain Deployments do not have.

## Security and trust
- Scope Flagger RBAC to managed namespaces/workloads; its traffic-shifting power is production-affecting by design.
- Authenticate load-test/metric webhooks and keep Canary specs in reviewed Git; a bad threshold can promote a broken release.

## Version notes
- Flagger follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning images/charts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The fluxcd/flagger repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Flagger documentation covers canary/A-B/blue-green strategies, metric checks, mesh/ingress providers, alerts, and installation. | docs.flagger.app | 2026-12-11 |

**Unknowns:** Latest stable Flagger release number is not pinned here; check fluxcd/flagger releases before pinning operator images/charts.
