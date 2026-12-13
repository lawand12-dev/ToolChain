---
schema_version: "2.0.0"
id: "tech:kubeflow"
record_revision: 1
kind: "cloud_service"
name: "Kubeflow"
aliases: ["Kubeflow Pipelines"]
summary: "Apache-2.0 Kubernetes-native ML platform (Pipelines, Notebooks, Katib, KServe integrations) for orchestrating training and deployment workflows."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "self-hosted", "kubernetes", "workflows", "python"]
maintainer:
  name: "Kubeflow"
  type: "foundation"
  url: "https://www.kubeflow.org"
external_ids:
  github_repo: "kubeflow/kubeflow"
links:
  official_site: "https://www.kubeflow.org"
  documentation: "https://www.kubeflow.org/docs/"
  repository: "https://github.com/kubeflow/kubeflow"
  changelog: "https://github.com/kubeflow/kubeflow/releases"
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
languages: ["Python", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted ML platform on Kubernetes; component scope (Pipelines vs full platform) depends on the chosen install profile."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.10.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2018-04-04"
    - major: '1'
      status: current
      released_at: "2020-03-09"
fit:
  use_when:
    - {"statement": "You run ML on Kubernetes and need pipelines, notebooks, experiment tracking, and serving integrations in one platform.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want open-source MLOps orchestration you operate inside your cluster.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You have no Kubernetes operations capacity; managed ML platforms carry that burden for you.", "evidence_ids": ["ev-001"]}
    - {"statement": "You only need model serving; KServe alone is narrower than the full Kubeflow platform.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Unified self-hosted ML platform trades against significant Kubernetes operations and component-upgrade coordination.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:kubernetes", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Kubeflow deploys and runs its components as Kubernetes workloads.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mlflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kubernetes-native pipeline platform alternative to MLflow's tracking/registry focus.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kserve", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Kubeflow integrates with KServe for model serving on the same cluster.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_admin", "network_socket", "object_storage"]
  trust_notes: "Restrict cluster-admin install rights, front Kubeflow auth (OIDC) properly, and isolate namespaces/tenants per team."
evidence:
  - {"id": "ev-001", "claim": "The kubeflow/kubeflow repository is Apache-2.0 licensed and describes Kubeflow as a Kubernetes-native ML platform.", "source_url": "https://github.com/kubeflow/kubeflow", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Kubeflow documentation covers Pipelines, Notebooks, and platform installation on Kubernetes.", "source_url": "https://www.kubeflow.org/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 26.10.0 confirmed via Kubeflow manifests releases redirect to kubeflow/community-distribution releases: 'Kubeflow Community Distribution 26.10.0 Latest'. (accessed 2026-12-12).", "source_url": "https://github.com/kubeflow/community-distribution/releases", "source_tier": "tier1_official_primary", "version_scope": "26.10.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kubeflow: versions.tracked_majors (source: https://github.com/kubeflow/kubeflow/releases).'
    source_url: https://github.com/kubeflow/kubeflow/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Component versions and install profiles differ per Kubeflow release; pin the full manifest set for one release together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "paas"
  self_hostable: true
  api_styles: ["REST", "Kubernetes API"]
  auth_methods: ["oidc", "kubernetes_rbac"]
---

# Kubeflow

## Overview
Kubeflow is the open-source Kubernetes platform for ML workloads: Pipelines for workflow orchestration, Notebooks for development, Katib for tuning, and integrations with serving stacks such as KServe. You operate it on your own cluster, trading managed convenience for tenancy and data control.

## When to use
- You run ML on Kubernetes and need pipelines, notebooks, experiment tracking, and serving integrations in one platform.
- You want open-source MLOps orchestration you operate inside your cluster.

## When to avoid
- You have no Kubernetes operations capacity; managed ML platforms carry that burden for you.
- You only need model serving; KServe alone is narrower than the full Kubeflow platform.

## Installation and setup
Install a pinned Kubeflow release manifest set with kubectl/kustomize (cluster-admin required):
```bash
# Pin the release ref for your target Kubeflow version, e.g.:
kubectl apply -k "github.com/kubeflow/manifests/kustomize/installs/kubeflow-credential-creator?ref=<pinned-release>"
```

## Configuration and usage
Confirm platform components came up in the kubeflow namespace:
```bash
kubectl get pods -n kubeflow
kubectl get pods -n kubeflow-user-example-com
```

## Limitations and trade-offs
- Full-platform installs are heavy; component upgrades must move in lockstep per release.
- OIDC, multi-tenancy, and storage backends need deliberate configuration before team use.

## Security and trust
- Never expose the dashboard unauthenticated; integrate your IdP (OIDC) and namespace RBAC.
- Pipeline artifacts and notebooks can contain secrets/data; apply cluster pod-security and network policies.

## Version notes
- Releases are versioned on GitHub; pin the complete manifest set (and cert-manager dependency) for one Kubeflow release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The kubeflow/kubeflow repository is Apache-2.0 licensed and | https://github.com/kubeflow/kubeflow | 2026-12-11 |
| `ev-002` | Kubeflow documentation | https://www.kubeflow.org/docs/ | 2026-12-11 |

**Unknowns:** Component versions and install profiles differ per Kubeflow release; pin the full manifest set for one release together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
