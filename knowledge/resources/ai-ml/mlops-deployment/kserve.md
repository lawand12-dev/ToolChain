---
schema_version: "2.0.0"
id: "tech:kserve"
record_revision: 1
kind: "developer_tool"
name: "KServe"
aliases: ["KServe Serving", "kserve/kserve"]
summary: "Apache-2.0 Kubernetes-native model-serving platform (InferenceService CRDs) standardising deployment, scaling, and routing for ML runtimes."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "self-hosted", "kubernetes", "containers"]
maintainer:
  name: "KServe"
  type: "community"
  url: "https://www.kserve.org"
external_ids:
  github_repo: "kserve/kserve"
links:
  official_site: "https://www.kserve.org"
  documentation: "https://kserve.github.io/website/"
  repository: "https://github.com/kserve/kserve"
  changelog: "https://github.com/kserve/kserve/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform free to self-host; Kubernetes infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python", "Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Serverless (Knative) or raw-Kubernetes serving modes behind a single InferenceService API; runtimes include TorchServe/Triton backends."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.21.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-09-24"
fit:
  use_when:
    - {"statement": "You deploy models on Kubernetes and want declarative InferenceService rollout, autoscaling, and canary routing.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need one serving API across runtimes (TorchServe, Triton, TFServe, custom containers).", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You have no Kubernetes cluster or team to operate it; managed endpoints fit better.", "evidence_ids": ["ev-001"]}
    - {"statement": "You only serve a single static model and a plain container/service suffices.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Standardised Kubernetes serving operations trade against CRD/cluster complexity and Knative dependency management.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:kubernetes", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "KServe runs as Kubernetes CRDs/controllers installed into a cluster.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:bentoml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Platform-level Kubernetes serving instead of BentoML's application packaging model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:triton", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Triton Inference Server is a supported KServe predictor runtime/backend.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubeflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "KServe integrates with Kubeflow deployments on the same cluster.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_admin", "network_socket", "object_storage"]
  trust_notes: "Restrict InferenceService creation by namespace RBAC, sign model storage URIs, and isolate predictor pods with network policies."
evidence:
  - {"id": "ev-001", "claim": "The kserve/kserve repository is Apache-2.0 licensed and describes KServe as a Kubernetes-based model-serving platform.", "source_url": "https://github.com/kserve/kserve", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "KServe website documentation covers InferenceService deployment, scaling, and predictor runtimes.", "source_url": "https://kserve.github.io/website/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms kserve/kserve latest stable version 0.21.0 (accessed 2026-12-12).","source_url":"https://github.com/kserve/kserve/releases/tag/v0.21.0","source_tier":"tier2_registry_advisory","version_scope":"0.21.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kserve: versions.tracked_majors (source: https://github.com/kserve/kserve/releases).'
    source_url: https://github.com/kserve/kserve/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Serverless vs raw mode, Knative version, and runtime details vary per KServe release; pin the install manifests together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["kubectl apply (release manifests)", "Helm charts"]
  primary_workflows: ["InferenceService model deployment", "autoscaling and canary rollout", "multi-runtime predictor hosting"]
  config_files: ["InferenceService YAML"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# KServe

## Overview
KServe is a Kubernetes model-serving platform built around the InferenceService custom resource: one declarative API deploys predictors (TorchServe, Triton, TensorFlow Serving, custom containers) with autoscaling, revision rollouts, and traffic splitting. It standardises serving operations so teams stop hand-rolling per-model Deployments.

## When to use
- You deploy models on Kubernetes and want declarative InferenceService rollout, autoscaling, and canary routing.
- You need one serving API across runtimes (TorchServe, Triton, TFServe, custom containers).

## When to avoid
- You have no Kubernetes cluster or team to operate it; managed endpoints fit better.
- You only serve a single static model and a plain container/service suffices.

## Installation and setup
Install a pinned KServe release (serverless mode shown; pin versions and follow its docs):
```bash
kubectl apply -f https://github.com/kserve/kserve/releases/download/v<pinned-release>/kserve.yaml
kubectl apply -f https://github.com/knative/serving/releases/download/v<pinned-release>/serving-core.yaml
```

## Configuration and usage
Deploy a predictor as an InferenceService (adjust image/storageUri to your artefact):
```yaml
apiVersion: serving.kserve.io/v1beta1
kind: InferenceService
metadata:
  name: classifier
spec:
  predictor:
    model:
      modelFormat:
        name: pytorch
      storageUri: "s3://models/classifier/1"
```

## Limitations and trade-offs
- Operates a controller, webhooks, and (in serverless mode) Knative; upgrades must be coordinated.
- Runtime feature parity (explainers, transformers, loggers) varies by predictor backend.

## Security and trust
- Scope CRD permissions per namespace and pull predictor images by digest.
- Serve model artefacts from access-controlled storage; predictor pods execute loaded models.

## Version notes
- Releases are versioned on GitHub; pin KServe, Knative (serverless mode), and runtime images as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The kserve/kserve repository is Apache-2.0 licensed and | https://github.com/kserve/kserve | 2026-12-11 |
| `ev-002` | KServe website documentation | https://kserve.github.io/website/ | 2026-12-11 |

**Unknowns:** Serverless vs raw mode, Knative version, and runtime details vary per KServe release; pin the install manifests together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
