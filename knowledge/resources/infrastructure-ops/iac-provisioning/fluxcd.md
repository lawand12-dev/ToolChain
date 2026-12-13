---
schema_version: "2.0.0"
id: "tech:fluxcd"
record_revision: 1
kind: "developer_tool"
name: "Flux CD"
aliases: []
summary: "CNCF GitOps toolkit reconciling Kubernetes clusters from Git using a CLI, source/image automation controllers, and declarative Flux resources."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "self-hosted", "kubernetes", "ci-cd", "git", "cli-first"]
maintainer:
  name: "Flux community (CNCF)"
  type: "community"
  url: "https://fluxcd.io"
external_ids:
  github_repo: "fluxcd/flux2"
links:
  official_site: "https://fluxcd.io"
  documentation: "https://fluxcd.io/flux/"
  repository: "https://github.com/fluxcd/flux2"
  changelog: "https://github.com/fluxcd/flux2/releases"
  pricing: null
  security_advisories: "https://github.com/fluxcd/flux2/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit self-hosted in your cluster; support offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Flux is a modular toolkit (source, kustomize, helm, notification, image-reflector/automation controllers) bootstrapped by the flux CLI."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.10.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-06-25"
    - major: '2'
      status: current
      released_at: "2023-07-05"
fit:
  use_when:
    - statement: "You practise GitOps with Kustomize/Helm sources and want controllers that reconcile clusters, update images, and emit notifications from Git."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You prefer a single monolithic delivery UI, or your workloads are not Kubernetes-native."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Composable, Git-native reconciliation with image automation, traded against multiple CRDs/controllers and YAML modelling effort."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Flux controllers run in-cluster and reconcile Git-sourced manifests into Kubernetes resources."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_rbac", "git_repository_access", "outbound_network"]
  trust_notes: "Flux bootstrap writes cluster credentials into Git (use SSH/deploy keys or external secrets tooling); scope controller service accounts per namespace and review automation commits like code."
evidence:
  - id: "ev-001"
    claim: "The fluxcd/flux2 repository publishes the Flux CLI and bootstrap under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/fluxcd/flux2"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Flux documentation covers GitOps workflows, source/Helm/Kustomize controllers, image automation, and notifications."
    source_url: "https://fluxcd.io/flux/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms fluxcd/flux2 latest stable version 2.10.2 (accessed 2026-12-12)."
    source_url: https://github.com/fluxcd/flux2/releases/tag/v2.10.2
    source_tier: tier2_registry_advisory
    version_scope: "2.10.2"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fluxcd: versions.tracked_majors (source: https://github.com/fluxcd/flux2/releases).'
    source_url: https://github.com/fluxcd/flux2/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable Flux release number is not pinned in this entry; check fluxcd/flux2 releases before pinning."
spec:
  interface: "cli"
  install_methods: ["install script (fluxcd.io)", "homebrew", "binary_release", "kubectl-flux plugin"]
  primary_workflows: ["gitops_bootstrap", "declarative_reconciliation", "helm_release_management", "image_automation"]
  config_files: ["clusters/<name>/flux-system", "gotk-sync.yaml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Flux CD

## Overview
Flux CD is a CNCF GitOps toolkit: the `flux` CLI bootstraps controllers into a cluster and then Git repositories drive reconciliation. Source controllers fetch Git/OCI/Helm sources, Kustomize and Helm controllers apply them, and image-automation controllers commit updated digests back to Git. There is no central UI/UX server by default — everything is declarative Kubernetes resources.

## When to use
- You practise GitOps with Kustomize/Helm sources and want controllers that reconcile clusters, update images, and emit notifications from Git.

## When to avoid
- You prefer a single monolithic delivery UI, or your workloads are not Kubernetes-native.

## Installation and setup
Then bootstrap against a Git repository, for example `flux bootstrap github --path=clusters/production`; Flux commits its system manifests to that repo.

```bash
curl -s https://fluxcd.io/install.sh | sudo bash
flux version
flux check --pre
```

## Configuration and usage
Define sources, Kustomizations, and HelmReleases as YAML in Git; reconcile status is observable with `flux get all` and cluster events:

```bash
flux create source git apps \
  --url=https://github.com/example/apps.git \
  --branch=main \
  --interval=1m \
  --export > clusters/production/apps-source.yaml
```

## Limitations and trade-offs
- Modular design means several controllers/CRDs to understand; beginners often need the progressive-delivery docs alongside.
- Image automation that commits back to Git needs write credentials and branch protection handled carefully.

## Security and trust
- Bootstrap credentials (Git deploy keys/tokens) must be scoped and rotated; prefer read-only keys plus separate write paths for automation.
- Review Flux CRDs and automation pull requests as production changes; controllers apply manifests with cluster privileges.

## Version notes
- Flux follows semver on the 2.x line; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The fluxcd/flux2 repository publishes the Flux CLI and bootstrap under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Flux documentation covers GitOps workflows, source/Helm/Kustomize controllers, image automation, and notifications. | fluxcd.io | 2026-12-11 |

**Unknowns:** Latest stable Flux release number is not pinned in this entry; check fluxcd/flux2 releases before pinning.
