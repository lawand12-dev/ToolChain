---
schema_version: "1.0.0"
slug: "local-kubernetes-gitops"
title: "Local Kubernetes That Matches Production"
domain: "infrastructure"
summary: "Use kind or K3s locally, Helm for packaging, and Argo CD or Flux GitOps reconciliation so local clusters reproduce the probes, RBAC, and drift behavior production will show."
symptoms:
  - "The app works on Docker Compose locally and fails in Kubernetes on probes, DNS, or RBAC."
  - "Every laptop has a hand-built cluster that nobody can reproduce for a new hire."
  - "Manual kubectl edits in the cluster vanish or, worse, persist unnoticed."
  - "Helm releases drift from Git because someone hot-fixed with kubectl apply."
pitfalls:
  - title: "Compose-only local development"
    detail: "Compose cannot surface service discovery, rollout, probe, or policy failures. The first real cluster test becomes the production deploy."
  - title: "Two GitOps controllers"
    detail: "Running Argo CD and Flux on one cluster creates competing reconcilers fighting over the same resources. Pick one per cluster."
  - title: "Ephemeral cluster, precious state"
    detail: "kind clusters are disposable; data seeded by hand inside them cannot be recreated. Seed from Git or scripts, never by hand."
  - title: "Chart values scattered"
    detail: "Environment differences buried in chart defaults make local-vs-prod diffs unreviewable. Keep per-environment values in Git."
recommended_patterns:
  - "Use kind for fast, disposable CI-grade clusters and K3s when a persistent local cluster is worth the weight."
  - "Package the workload once as a Helm chart; keep environment values in versioned files."
  - "Reconcile with exactly one controller (Argo CD or Flux) from Git, locally and in production alike."
  - "Forbid manual edits: drift is corrected by Git, and a denylist of unmanaged resources is reviewed monthly."
related_resource_ids:
  - "tech:kind"
  - "tech:k3s"
  - "tech:kubernetes"
  - "tech:helm"
  - "tech:argo-cd"
  - "tech:fluxcd"
  - "tech:docker"
verification_checklist:
  - "A new machine reaches a reconciled cluster from the repo alone, following the README."
  - "Editing a value in Git rolls the change; hand-editing the cluster is reverted by the controller."
  - "Deleting the namespace and re-syncing restores the workload with no manual steps."
  - "CI spins a kind cluster and runs the same Helm install used locally."
sources:
  - label: "kind documentation"
    url: "https://kind.sigs.k8s.io/"
  - label: "Argo CD local setup docs"
    url: "https://argo-cd.readthedocs.io/en/latest/try_argo_cd_locally/"
  - label: "Flux documentation"
    url: "https://fluxcd.io/flux/"
last_reviewed_at: "2026-12-11"
---

# Local Kubernetes That Matches Production

## Match the semantics, not the logo

The point of a local cluster is reproducing production behavior: probes gating readiness, CoreDNS-based discovery, RBAC denying default-deny mistakes, and rollouts pacing traffic. kind gives conformance-tested throwaway clusters for that; K3s gives a persistent lightweight distribution when reinstalling add-ons every session costs more than its footprint.

## One chart, Git-held values

Helm packages the workload once. Environments differ only in values files stored in Git, so a reviewer can diff local against production completely. Chart defaults must never be the only place a production setting lives.

## One reconciler, Git as truth

Argo CD or Flux reconciles the cluster from Git with the same loop used in production. Manual changes are drift and get reverted; that friction is the feature. Pick one controller per cluster — two reconcilers owning the same resources will fight.

## Throwaway by design

Treat the cluster as reproducible output of the repo: chart, values, and a bootstrap script. If losing the cluster loses information, that information belongs in Git or a fixtures script, not in etcd.

## Review questions

- Can a new hire bootstrap a working cluster from the repo alone?
- What currently lives in the cluster that is not in Git?
- Which controller owns each namespace, and is there exactly one?
- Does CI test the same chart install developers run locally?
