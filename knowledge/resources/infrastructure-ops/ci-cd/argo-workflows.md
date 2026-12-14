---
schema_version: "2.0.0"
id: "tech:argo-workflows"
record_revision: 1
kind: "developer_tool"
name: "Argo Workflows"
aliases: []
summary: "Kubernetes-native workflow engine running DAG and step-based pipelines as Workflow CRDs with retries, artifacts, scheduling, and a web UI for ML and batch jobs."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "self-hosted", "kubernetes", "ci-cd", "workflows"]
maintainer:
  name: "Argoproj (CNCF)"
  type: "community"
  url: "https://argoproj.github.io/argo-workflows/"
external_ids:
  github_repo: "argoproj/argo-workflows"
links:
  official_site: "https://argoproj.github.io/argo-workflows/"
  documentation: "https://argo-workflows.readthedocs.io/en/latest/"
  repository: "https://github.com/argoproj/argo-workflows"
  changelog: "https://github.com/argoproj/argo-workflows/releases"
  pricing: null
  security_advisories: "https://github.com/argoproj/argo-workflows/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source controller and UI self-hosted in your cluster; object storage and compute are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "browser", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Distinct from Argo CD (GitOps delivery) and Argo Rollouts; Argo Workflows executes arbitrary multi-step jobs on Kubernetes."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.1.7"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2020-07-02'
    - major: '3'
      status: eol
      released_at: '2021-03-30'
      snapshot_path: knowledge/versions/tech-argo-workflows/3.md
      migration_url: https://endoflife.date/api/v1/products/argo-workflows/releases/3.7
      eol_at: '2026-08-14'
    - major: '4'
      status: current
      released_at: '2026-02-04'
fit:
  use_when:
    - statement: "You run data/ML/batch pipelines on Kubernetes and want DAG retries, artifacts, cron schedules, and a visual execution UI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need simple Git-triggered app CI/CD (use a CI system or Tekton) or long-lived human-approval business processes."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Powerful native workflow semantics on Kubernetes Pods, traded against CRD/YAML authoring and artefact-storage operations."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Argo Workflows installs controllers/CRDs into a Kubernetes cluster and executes workflow steps as Pods."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:argo-cd"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both Argoproj controllers commonly coexist: Argo CD delivers applications, Argo Workflows runs jobs/pipelines in-cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_rbac", "service_account_per_workflow", "artifact_storage_access"]
  trust_notes: "Workflows run arbitrary containers with ServiceAccount tokens: use per-workflow ServiceAccounts, disable unnecessary pod features, and auth-protect the UI/API server."
evidence:
  - id: "ev-001"
    claim: "The argoproj/argo-workflows repository publishes Argo Workflows under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/argoproj/argo-workflows"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Argo Workflows documentation covers Workflow CRDs, DAG/steps templates, artifacts, retries, CronWorkflows, the controller, and the UI."
    source_url: "https://argo-workflows.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms argoproj/argo-workflows latest stable version 4.1.7 (accessed 2026-12-12)."
    source_url: https://github.com/argoproj/argo-workflows/releases/tag/v4.1.7
    source_tier: tier2_registry_advisory
    version_scope: "4.1.7"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:argo-workflows: versions.tracked_majors (source: https://github.com/argoproj/argo-workflows/releases).'
    source_url: https://github.com/argoproj/argo-workflows/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/argo-workflows/releases/3.7). endoflife.date product ''argo-workflows'' (https://endoflife.date/api/v1/products/argo-workflows), latest…'
    source_url: https://endoflife.date/api/v1/products/argo-workflows/releases/3.7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/argoproj/argo-workflows/releases?per_page=100&page=1). github releases argoproj/argo-workflows: major 2 last tag v2.12.13 published 2021-08-18;…'
    source_url: https://api.github.com/repos/argoproj/argo-workflows/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable Argo Workflows release number is not pinned in this entry; check argoproj/argo-workflows releases before pinning."
spec:
  interface: "browser"
  install_methods: ["kubectl apply of namespace-install manifests", "Helm chart"]
  primary_workflows: ["DAG/step workflow execution", "scheduled CronWorkflows", "artifact handling", "visual run monitoring and retry"]
  config_files: ["Workflow YAML (CRD)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Argo Workflows

## Overview
Argo Workflows is the Argoproj Kubernetes-native workflow engine: pipelines are `Workflow` CRDs made of container/script/DAG/step templates with parameters, artifacts, retries, exit handlers, and CronWorkflow schedules, executed by a controller as Pods. Its UI visualises runs and supports retry/resubmit — a fit for ML, data, and batch orchestration rather than app delivery (that is Argo CD).

## When to use
- You run data/ML/batch pipelines on Kubernetes and want DAG retries, artifacts, scheduling via CronWorkflows, and a visual execution UI.

## When to avoid
- You need simple Git-triggered app CI/CD (use a CI system or Tekton) or long-lived human-approval business processes.

## Installation and setup
Install the namespace-scoped manifests (pin the release), verify the controller, and install the `argo` CLI:

```bash
kubectl create namespace argo
kubectl apply -n argo -f https://raw.githubusercontent.com/argoproj/argo-workflows/stable/manifests/namespace-install.yaml
argo version
```

## Configuration and usage
Submit a DAG workflow whose tasks run in parallel where dependencies allow; outputs flow through parameters/artifacts:

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Workflow
metadata:
  generateName: train-
spec:
  entrypoint: train-dag
  templates:
    - name: train-dag
      dag:
        tasks:
          - name: preprocess
            template: preprocess
          - name: train
            template: train
            dependencies: [preprocess]
```

## Limitations and trade-offs
- Workflow YAML is powerful but verbose; large DAGs need templating conventions and linting to stay reviewable.
- Artefact retention, log storage, and UI auth are operational add-ons you must configure and secure.

## Security and trust
- Give each workflow a least-privilege ServiceAccount; never let user-submitted templates run with cluster-admin.
- Put the Argo Server/UI behind authentication and network policy; it can submit workloads to the cluster.

## Version notes
- Argo Workflows follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases and pin the manifest URL.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The argoproj/argo-workflows repository publishes Argo Workflows under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Argo Workflows documentation covers Workflow CRDs, DAG/steps templates, artifacts, retries, CronWorkflows, controller, and UI. | argo-workflows.readthedocs.io | 2026-12-11 |

**Unknowns:** Latest stable Argo Workflows release number is not pinned in this entry; check argoproj/argo-workflows releases before pinning.
