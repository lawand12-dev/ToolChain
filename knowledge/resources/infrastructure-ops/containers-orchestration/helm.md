---
schema_version: "2.0.0"
id: "tech:helm"
record_revision: 2
kind: "runtime_toolchain"
name: "Helm"
aliases: []
summary: "Kubernetes package manager templating YAML manifests into versioned charts with dependency management, values overrides, and release rollback."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "cli-first", "yaml"]
maintainer:
  name: "Helm contributors (CNCF)"
  type: "community"
  url: "https://helm.sh"
external_ids:
  github_repo: "helm/helm"
links:
  official_site: "https://helm.sh"
  documentation: "https://helm.sh/docs/"
  repository: "https://github.com/helm/helm"
  changelog: "https://github.com/helm/helm/releases"
  pricing: null
  security_advisories: "https://github.com/helm/helm/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source client; charts and cluster infrastructure costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Helm is a client-side package manager for Kubernetes (Helm 3); there is no server-side Tiller component."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.3.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2016-03-11'
    - major: '2'
      status: eol
      released_at: '2016-11-17'
      snapshot_path: "knowledge/versions/tech-helm/2.md"
      migration_url: "https://api.github.com/repos/helm/helm/releases?per_page=100&page=1"
    - major: '3'
      status: current
      released_at: '2019-11-13'
    - major: '4'
      status: current
      released_at: '2025-11-12'
fit:
  use_when:
    - statement: "You deploy Kubernetes applications repeatedly and want parameterised, versioned chart releases with values overrides and rollback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have a single static manifest set with no environment variation, or you need GitOps reconciliation rather than imperative releases (see Argo CD/Flux)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Standard Kubernetes packaging with mature chart ecosystem, traded against YAML templating complexity and imperative release drift."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Helm renders and installs chart manifests into a reachable Kubernetes cluster; kubectl-compatible kubeconfig access is required."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:argo-cd"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Argo CD renders Helm charts and values for Applications through its Helm integration."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:fluxcd"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flux reconciles Helm releases through its Helm Controller and HelmRelease resources."
    status: "verified"
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubeconfig_access", "outbound_network"]
  trust_notes: "Install charts only from trusted repositories, pin chart and app versions, review rendered manifests with `helm template`, and scope kubeconfig rights per namespace."
evidence:
  - id: "ev-001"
    claim: "The helm/helm repository publishes Helm under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/helm/helm"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Helm documentation covers charts, templates, values, repositories, releases, and rollback workflows."
    source_url: "https://helm.sh/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official helm/helm release v4.3.3 confirms latest stable version 4.3.3 released 2026-12-06."
    source_url: https://github.com/helm/helm/releases/tag/v4.3.3
    source_tier: "tier1_official_primary"
    version_scope: "4.3.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official helm/helm releases list the 1.x, 3.x, and 4.x lines with 4.x current."
    source_url: https://github.com/helm/helm/releases
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GitHub releases API for helm/helm records the 4.x line and earlier major release history."
    source_url: https://api.github.com/repos/helm/helm/releases?per_page=100&page=1
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official helm/helm release v4.3.3 is a stable, non-prerelease release of Helm 4.3.3."
    source_url: https://github.com/helm/helm/releases/tag/v4.3.3
    source_tier: "tier1_official_primary"
    version_scope: "4.3.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Argo CD Helm documentation describes rendering Helm charts and values for Applications."
    source_url: https://argo-cd.readthedocs.io/en/stable/user-guide/helm/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Flux Helm Controller documentation describes managing Helm releases through HelmRelease resources."
    source_url: https://fluxcd.io/flux/components/helm/
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Helm release number is not pinned in this entry; check helm/helm releases before pinning a version."
spec:
  role: "package_manager"
  target_languages: ["YAML", "Go templates"]
  install_methods: ["binary_release (get-helm-3 script)", "homebrew", "apt", "choco"]
---

# Helm

## Overview
Helm is the package manager for Kubernetes: charts bundle templated YAML manifests plus default values, and `helm install`/`helm upgrade` render and apply them as a tracked release with rollback history. Helm 3 is a pure client using the target cluster's kubeconfig. Despite the `runtime_toolchain` kind, its honest role is `package_manager` — it packages deployments, it does not execute application code.

## When to use
- You deploy Kubernetes applications repeatedly and want parameterised, versioned chart releases with values overrides and rollback.

## When to avoid
- You have a single static manifest set with no environment variation, or you need GitOps reconciliation rather than imperative releases (see Argo CD/Flux).

## Installation and setup
The official script verifies and installs the `helm` binary. Homebrew (`brew install helm`) and OS packages are equivalent alternatives.

```bash
curl -fsSL https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash
helm version
```

## Configuration and usage
Always render and dry-run before installing to production; overrides generally live in a per-environment values file:

```bash
helm repo add bitnami https://charts.bitnami.com/bitnami
helm repo update
helm template myapp ./chart --values values-prod.yaml | kubectl apply --dry-run=server -f -
```

## Limitations and trade-offs
- Go-template YAML gets hard to debug for complex conditionals; keep charts boring and lint them in CI (`helm lint`).
- Imperative releases drift from Git state; pair Helm with a GitOps controller when declarative reconciliation is required.

## Security and trust
- Only install charts (and their hooks) from trusted repositories; chart hooks run arbitrary commands in the cluster.
- Pin chart versions, scan rendered manifests, and run Helm with namespace-scoped kubeconfig credentials.

## Version notes
- Helm follows semver on the 3.x line; the exact latest patch is intentionally not pinned here — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The helm/helm repository publishes Helm under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Helm documentation covers charts, templates, values, repositories, releases, and rollback workflows. | helm.sh | 2026-12-11 |

**Unknowns:** Latest stable Helm release number is not pinned in this entry; check helm/helm releases before pinning a version.
