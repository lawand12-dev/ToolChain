---
schema_version: "2.0.0"
id: "resource:kubernetes-examples"
record_revision: 3
kind: "engineering_resource"
name: "Kubernetes Examples"
aliases: ["k8s-examples", "kubernetes/examples"]
summary: "Official Kubernetes community repository of example manifests for pods, deployments, services, guestbook, and controllers."
primary_category: "engineering-resources"
subcategory: "reference-implementations"
tags: ["open-source", "reference", "kubernetes", "containers", "yaml", "ci-cd"]
maintainer:
  name: "Kubernetes contributors"
  type: "community"
  url: "https://kubernetes.io"
external_ids:
  github_repo: "kubernetes/examples"
links:
  official_site: "https://kubernetes.io/"
  documentation: "https://kubernetes.io/docs/concepts/"
  repository: "https://github.com/kubernetes/examples"
  changelog: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source example manifests maintained with the Kubernetes project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["YAML"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Long-lived examples repository; publishes no versioned releases and tracks Kubernetes mainline in-tree."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 365
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You are learning Kubernetes concepts and want small, official manifests for pods, replication, services, and guestbook-style apps."
      evidence_ids: ["ev-002"]
    - statement: "You need a minimal manifest to adapt rather than a full Helm chart or operator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need production-grade, environment-parameterised deployments with secrets management and HA defaults."
      evidence_ids: ["ev-002"]
    - statement: "Examples may target older API versions; verify fields against your cluster's Kubernetes release."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Canonical one-concept-per-directory teaching manifests, traded against intentionally minimal hardening and configuration."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Manifests are applied to a Kubernetes cluster with kubectl; API versions track upstream Kubernetes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The examples repository includes Go application examples that demonstrate deploying workloads to Kubernetes."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The examples repository includes Python application and API examples that demonstrate deploying workloads to Kubernetes."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: 5.2
  permissions_required: ["kubernetes_cluster_access"]
  trust_notes: "Example manifests often run privileged or unauthenticated workloads; never apply them verbatim to shared/production clusters without hardening."
evidence:
  - id: "ev-001"
    claim: "kubernetes/examples is Apache-2.0 licensed and publishes no versioned GitHub releases."
    source_url: "https://github.com/kubernetes/examples/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The repository contains per-concept example directories (pods, deployments, services, guestbook) mirroring the Kubernetes concepts docs."
    source_url: "https://kubernetes.io/docs/concepts/"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official repository for Kubernetes Examples contains source code, README, and project documentation."
    source_url: "https://github.com/kubernetes/examples"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository README for Kubernetes Examples describes installation, features, and usage."
    source_url: "https://github.com/kubernetes/examples/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
unknowns:
  - "Individual examples lead or lag specific Kubernetes minor releases; check apiVersion fields against your cluster version."
spec:
  resource_subtype: "reference_app"
  format: "YAML manifest examples organised by concept"
  intended_audience: "Kubernetes learners, platform engineers, SREs"
  included_stack_ids: ["tech:kubernetes"]
  spec_version: null
  standard_body: "Kubernetes project"
  last_major_update: null
---

# Kubernetes Examples

## Overview
`kubernetes/examples` is the official companion repository to the Kubernetes concepts documentation. Each directory isolates one concept — a pod spec, a deployment plus service, the multi-component guestbook app, controllers, and storage examples — in small, readable YAML you can apply, inspect, and delete. It publishes no releases: examples track Kubernetes mainline in-tree.

## When to use
- First contact with pods, deployments, ReplicaSets, services, or configmaps: apply one example and inspect the live objects.
- Workshops and onboarding where a minimal manifest beats a full chart.
- Checking the current shape of a manifest field with `kubectl explain`.

## When to avoid
- Production deployments needing probes, resource limits, security contexts, and secret management done properly.
- Pinning a "version" of the examples: clone a specific commit if you need reproducibility.

## Installation and setup

```bash
git clone https://github.com/kubernetes/examples.git
cd examples
kubectl cluster-info   # point kubectl at a learning cluster first
```

## Configuration and usage
Apply, inspect, and clean up a single concept example:

```bash
kubectl apply -f pods/simple-pod.yaml
kubectl get pods
kubectl describe pod nginx
kubectl delete -f pods/simple-pod.yaml
```

A minimal deployment from the examples follows the standard shape:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
        - name: nginx
          image: nginx:1.27
          ports:
            - containerPort: 80
```

## Limitations and trade-offs
- Examples optimise for teaching clarity, not operability: few probes, limits, or security contexts.
- Some directories lag newer Kubernetes API versions.
- No parameterisation; real environments need Kustomize/Helm or IaC.

## Security and trust
- Assume example workloads are unsafe by default (latest tags, root containers, open services).
- Apply only to disposable learning clusters; review YAML before applying anywhere shared.

## Version notes
- Unversioned: no GitHub releases; `latest_stable` is null by design.
- For reproducibility, pin a commit SHA of `kubernetes/examples` when citing an example.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 licence, no releases | GitHub LICENSE | 2026-12-11 |
| `ev-002` | Per-concept example manifests | kubernetes.io/docs/concepts | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Repository README | GitHub repository | 2026-12-11 |

**Unknowns:** Per-example API-version freshness varies; verify against your cluster version.
