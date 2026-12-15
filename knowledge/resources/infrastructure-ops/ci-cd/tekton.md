---
schema_version: "2.0.0"
id: "tech:tekton"
record_revision: 2
kind: "developer_tool"
name: "Tekton"
aliases: ["Tekton Pipelines"]
summary: "Kubernetes-native CI/CD framework defining reusable Tasks and Pipelines as CRDs, executed by controllers with workspaces, results, and enterprise-ready extension points."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "kubernetes", "ci-cd", "containers", "yaml"]
maintainer:
  name: "Tekton community (CNCF)"
  type: "community"
  url: "https://tekton.dev"
external_ids:
  github_repo: "tektoncd/pipeline"
links:
  official_site: "https://tekton.dev"
  documentation: "https://tekton.dev/docs/"
  repository: "https://github.com/tektoncd/pipeline"
  changelog: "https://github.com/tektoncd/pipeline/releases"
  pricing: null
  security_advisories: "https://github.com/tektoncd/pipeline/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework self-hosted in your cluster; triggers, dashboards, and cloud services are separate components."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Tekton Pipelines is the core execution engine; Tekton Chains/Triggers/Dashboard are separate projects in the same ecosystem."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.19.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-02-20"
    - major: '1'
      status: current
      released_at: "2025-05-01"
fit:
  use_when:
    - statement: "You want portable, reusable CI pipelines as Kubernetes CRDs that run identically on any conforming cluster or vendor platform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hosted turnkey CI with agents and UI included, or a quick script pipeline without Kubernetes concepts."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Cloud-neutral reusable Tasks/Pipelines with strong provenance hooks, traded against assembling triggers, storage, and observability yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Tekton Pipelines installs controllers and CRDs into a Kubernetes cluster and executes each Task step as a Pod."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tekton steps run in containers and commonly build/push OCI images with Kaniko/Buildah tasks."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Tekton Pipelines is a Kubernetes-native CI/CD system using Tasks and Pipelines CRDs while GitHub Actions is a hosted CI/CD platform using workflow YAML; teams choose by platform model."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_rbac", "container_registry_credentials", "git_repository_access"]
  trust_notes: "PipelineRuns execute arbitrary step code with mounted secrets: scope ServiceAccounts per pipeline, pin Task images, and treat PipelineRun CRDs as production deploy code."
evidence:
  - id: "ev-001"
    claim: "The tektoncd/pipeline repository publishes Tekton Pipelines under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/tektoncd/pipeline"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Tekton documentation covers Tasks, Pipelines, workspaces, results, PipelineRuns, and installing the controllers with kubectl."
    source_url: "https://tekton.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official tektoncd/pipeline GitHub release v1.19.0 confirms latest stable version 1.19.0."
    source_url: "https://github.com/tektoncd/pipeline/releases/tag/v1.19.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.19.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official tektoncd/pipeline GitHub releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/tektoncd/pipeline/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GitHub documentation describes GitHub Actions as a continuous integration and continuous delivery (CI/CD) platform."
    source_url: "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Tekton Pipelines release number is not pinned in this entry; check tektoncd/pipeline releases before pinning."
spec:
  interface: "daemon"
  install_methods: ["kubectl apply of release manifests", "OpenShift Pipelines (vendor distribution)"]
  primary_workflows: ["reusable Task/Pipeline definitions", "PipelineRun execution per commit", "workspaces and artefacts", "merge/schedule triggers (separate component)"]
  config_files: ["Task YAML", "Pipeline YAML", "PipelineRun YAML"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Tekton

## Overview
Tekton Pipelines is the CNCF Kubernetes-native CI/CD engine: you define reusable `Task`s (typed steps in containers) and `Pipeline`s (DAGs of Tasks) as CRDs, and controllers execute each step as a Pod with workspaces, parameters, results, and timeouts. Triggers, Chains (supply-chain signing), and Dashboard are separate ecosystem projects around the same core.

## When to use
- You want portable, reusable CI pipelines as Kubernetes CRDs that run identically on any conforming cluster or vendor platform.

## When to avoid
- You need a hosted turnkey CI with agents and UI included, or a quick script pipeline without Kubernetes concepts.

## Installation and setup
Install the pinned Pipelines release manifests, then verify the controllers are running before defining Tasks:

```bash
kubectl apply --filename https://storage.googleapis.com/tekton-releases/pipeline/previous/${TEKTON_VERSION}/release.yaml
kubectl get pods -n tekton-pipelines
tkn version
```

## Configuration and usage
A Pipeline wires Tasks with parameters and a workspace; runs are triggered as `PipelineRun` resources by your webhook/CI glue:

```yaml
apiVersion: tekton.dev/v1
kind: Pipeline
metadata:
  name: build-test
spec:
  workspaces:
    - name: source
  tasks:
    - name: build
      taskRef: {name: build-task}
      workspaces:
        - workspace: source
```

## Limitations and trade-offs
- Tekton is an engine, not a product: webhooks, retention, log UI, and multi-tenancy need companion components or a vendor distribution.
- Task/Pipeline YAML verbosity grows quickly; parameter/result contracts need disciplined conventions.

## Security and trust
- Scope Task ServiceAccounts narrowly; steps often need registry and Git credentials that must not leak across pipelines.
- Pin step images by digest and use Chains/signing where provenance evidence is required.

## Version notes
- Tekton Pipelines follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases (replace the placeholder version above).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The tektoncd/pipeline repository publishes Tekton Pipelines under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Tekton documentation covers Tasks, Pipelines, workspaces, results, PipelineRuns, and installing the controllers with kubectl. | tekton.dev | 2026-12-11 |

**Unknowns:** Latest stable Tekton Pipelines release number is not pinned in this entry; check tektoncd/pipeline releases before pinning.
