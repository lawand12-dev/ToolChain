---
schema_version: "2.0.0"
id: "tech:seldon"
record_revision: 2
kind: "developer_tool"
name: "Seldon Core"
aliases: ["Seldon"]
summary: "Apache-2.0 Kubernetes-native platform for deploying, scaling, and monitoring ML models via custom resources and predictors."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "self-hosted", "kubernetes", "containers", "workflows"]
maintainer:
  name: "Seldon Technologies"
  type: "company"
  url: "https://www.seldon.io"
external_ids:
  github_repo: "SeldonIO/seldon-core"
links:
  official_site: "https://www.seldon.io"
  documentation: "https://docs.seldon.io"
  repository: "https://github.com/SeldonIO/seldon-core"
  changelog: "https://github.com/SeldonIO/seldon-core/releases"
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
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kubernetes ML deployment platform (operator + predictor runtimes); major-version APIs differ, pin one major line."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.10.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2018-01-03'
    - major: '1'
      status: current
      released_at: '2019-12-18'
    - major: '2'
      status: current
      released_at: '2022-12-02'
fit:
  use_when:
    - {"statement": "You deploy models on Kubernetes and need declarative serving with scaling, canaries, and monitoring hooks.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want an operator-managed inference layer rather than hand-rolled Deployments/Services per model.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You have no Kubernetes platform to run it on; serverless/managed serving fits better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need a single-model HTTP wrapper; BentoML/KServe may be narrower fits.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Declarative Kubernetes ML serving trades against operator/CRD upgrade coordination and cluster requirements.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:kserve", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kubernetes model-serving alternative with a different operator/CRD model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubernetes", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Seldon Core runs as Kubernetes operators and workloads in your cluster.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Seldon Core installs on Kubernetes via its Helm chart (helm install seldon-core seldon-core-operator)."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_admin", "network_socket", "object_storage"]
  trust_notes: "Restrict CRD/operator install rights to platform admins, authenticate model endpoints, and pin predictor images by digest."
evidence:
  - {"id": "ev-001", "claim": "The SeldonIO/seldon-core repository is Apache-2.0 licensed and presents Seldon Core for Kubernetes ML deployment.", "source_url": "https://github.com/SeldonIO/seldon-core", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Seldon Core README describes Seldon Core as a platform to deploy machine learning models on Kubernetes and documents installation options.", "source_url": "https://github.com/SeldonIO/seldon-core/blob/master/README.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official SeldonIO/seldon-core release v2.10.2 confirms latest stable version 2.10.2 (accessed 2026-12-12).", source_url: "https://github.com/SeldonIO/seldon-core/releases/tag/v2.10.2", source_tier: "tier1_official_primary", version_scope: "2.10.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SeldonIO/seldon-core releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/SeldonIO/seldon-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SeldonIO/seldon-core releases page lists 2.x releases with their publication dates."
    source_url: "https://github.com/SeldonIO/seldon-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Seldon Core README documents quick install using Helm 3 with helm install seldon-core seldon-core-operator."
    source_url: "https://github.com/SeldonIO/seldon-core/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Major-version APIs (v1 vs v2 custom resources) differ substantially; pin one major line and follow its upgrade path."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "daemon"
  install_methods: ["helm", "kubectl_apply"]
  primary_workflows: ["kubernetes-model-deployment", "canary-rollout", "model-monitoring"]
  config_files: ["Kubernetes manifests", "Seldon custom resources"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Seldon Core

## Overview
Seldon Core is an open-source Kubernetes platform for deploying ML models: an operator watches custom resources declaratively describing models/predictors, and the platform handles rollouts, scaling, traffic splitting (canaries/shadow), and monitoring integration. It turns model deployment into cluster manifests managed like the rest of your platform.

## When to use
- You deploy models on Kubernetes and need declarative serving with scaling, canaries, and monitoring hooks.
- You want an operator-managed inference layer rather than hand-rolled Deployments/Services per model.

## When to avoid
- You have no Kubernetes platform to run it on; serverless/managed serving fits better.
- You only need a single-model HTTP wrapper; BentoML/KServe may be narrower fits.

## Installation and setup
Install a pinned Seldon Core release into your cluster with Helm/kubectl (admin rights required):
```bash
# Pin the release chart/version for your chosen Seldon major line, e.g.:
helm upgrade --install seldon-core <seldon-core-chart> --namespace seldon-system --create-namespace
```

## Configuration and usage
Confirm operator/predictor workloads came up in the cluster:
```bash
kubectl get pods -n seldon-system
```

## Limitations and trade-offs
- Requires a real Kubernetes operations capability; CRD/operator upgrades must be planned per major line.
- Predictor/runtime choices multiply configuration surface across frameworks and versions.

## Security and trust
- Never expose predictor endpoints unauthenticated on shared clusters; apply network policies and gateway auth.
- Pin predictor container images by digest and scan them like any workload image.

## Version notes
- Releases are versioned on GitHub; pin one Seldon major line (operator, CRDs, predictor images) as a single set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Seldon Core repository | https://github.com/SeldonIO/seldon-core | 2026-12-11 |
| `ev-002` | Seldon documentation | https://docs.seldon.io | 2026-12-11 |

**Unknowns:** Major-version APIs (v1 vs v2 custom resources) differ substantially; pin one major line and follow its upgrade path. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
