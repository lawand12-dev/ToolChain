---
schema_version: "2.0.0"
id: "tech:kubectl"
record_revision: 1
kind: "developer_tool"
name: "kubectl"
aliases: ["kubernetes-cli", "kubectl"]
summary: "Apache-2.0 official Kubernetes command-line client for applying manifests, inspecting workloads, exec-ing into pods, and streaming logs from a terminal."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "cli-first", "ci-cd", "yaml"]
maintainer:
  name: "Kubernetes project"
  type: "foundation"
  url: "https://kubernetes.io"
external_ids:
  github_repo: "kubernetes/kubectl"
links:
  official_site: "https://kubernetes.io/docs/reference/kubectl/"
  documentation: "https://kubernetes.io/docs/reference/kubectl/quick-reference/"
  repository: "https://github.com/kubernetes/kubectl"
  changelog: "https://github.com/kubernetes/kubectl/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; cluster hosting costs are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "The standard Kubernetes CLI; client/server version skew is supported within one minor version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.37.4"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You need to apply manifests, inspect workloads/events, stream logs, or exec into pods from a terminal or CI job.", evidence_ids: ["ev-002"]}
    - {statement: "You operate clusters across environments and need scriptable, kubeconfig-driven cluster control.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a graphical multi-cluster dashboard; Lens or the cloud console fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your GitOps controller (Argo CD/Flux) is the record of truth and manual kubectl apply would drift from it.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Universal, scriptable cluster control, traded against raw power: a cluster-admin kubeconfig can delete anything.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:kubernetes", relation: "requires", source_version_range: null, target_version_range: null, conditions: "kubectl is the official CLI client for the Kubernetes API server reached via kubeconfig.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:lens", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Terminal kubectl workflows versus the Lens graphical Kubernetes IDE over the same kubeconfigs.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubeconfig_credentials", "cluster_roles", "network_access"]
  trust_notes: "Kubeconfig files are cluster credentials: keep them per-user and least-privilege, protect ~/.kube/config like a private key, and prefer short-lived cloud IAM credentials over static admin configs."
evidence:
  - {id: "ev-001", claim: "The kubernetes/kubectl repository publishes kubectl under the Apache-2.0 licence as part of the Kubernetes project.", source_url: "https://github.com/kubernetes/kubectl", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official kubectl documentation covers get/describe/logs/exec/apply/port-forward commands against clusters via kubeconfig contexts.", source_url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.37.4 confirmed via Official Kubernetes download channel dl.k8s.io/release/stable.txt = v1.37.4 (kubectl ships version-locked to the Kubernetes release). (accessed 2026-12-12).", "source_url": "https://dl.k8s.io/release/stable.txt", "source_tier": "tier1_official_primary", "version_scope": "1.37.4", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable kubectl release was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Supported client/server version skew is one minor version; pin kubectl minor to your cluster version in CI."
spec:
  interface: "cli"
  install_methods: ["official binary download", "package managers (apt/dnf/brew)", "cloud SDK bundled kubectl"]
  primary_workflows: ["apply-manifests", "inspect-workloads-and-events", "stream-logs-and-exec", "port-forward-and-proxy"]
  config_files: ["~/.kube/config", "kustomization.yaml", "manifest YAML applied with kubectl apply -f"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# kubectl

## Overview

`kubectl` is the official command-line client for Kubernetes: it talks to the API server using the contexts and credentials in your kubeconfig to apply YAML manifests, inspect pods/services/events, stream logs, exec into containers, and forward ports. It is the universal fallback for cluster operations — scriptable in CI, available everywhere, and the same tooling the hosted consoles and GUIs sit on top of.

## When to use

- You need to apply manifests, inspect workloads/events, stream logs, or exec into pods from a terminal or CI job.
- You operate clusters across environments and need scriptable, kubeconfig-driven cluster control.

## When to avoid

- You need a graphical multi-cluster dashboard; Lens or the cloud console fits better.
- Your GitOps controller (Argo CD/Flux) is the record of truth and manual kubectl apply would drift from it.

## Installation and setup

Install the binary matching your cluster minor version, then point it at a kubeconfig:

```bash
kubectl version --client
kubectl config current-context
kubectl cluster-info
```

## Configuration and usage

Everyday inspection and debugging against the current context:

```bash
kubectl get pods -n production -w
kubectl describe pod -n production api-7d9f8c5b4-x2vtd
kubectl logs -n production deploy/api --tail=200 -f
kubectl exec -it -n production deploy/api -- sh
kubectl apply -f k8s/        # or: kubectl apply -k k8s/overlays/prod
```

## Limitations and trade-offs

- Imperative deletes/edits drift from GitOps-managed state; prefer `apply` from version-controlled manifests.
- `exec` and `port-forward` bypass normal ingress/network policy paths, so use them deliberately in production.
- Output defaults to human tables; use `-o jsonpath`/`-o yaml` for stable scripting instead of parsing columns.

## Security and trust

- Treat `~/.kube/config` as a credential: per-user, least-privilege contexts; never commit or share admin kubeconfigs.
- Avoid `cluster-admin` for daily work and long-lived static tokens; prefer OIDC/cloud IAM short-lived credentials.
- Audit who holds production write access — kubectl with that context is effectively root on the cluster.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Keep kubectl within one minor version of the API server; skew beyond that is unsupported upstream.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | kubernetes/kubectl repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official kubectl documentation | kubernetes.io | 2026-12-11 |

**Unknowns:** Exact latest stable kubectl release was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Supported client/server version skew is one minor version; pin kubectl minor to your cluster version in CI.
