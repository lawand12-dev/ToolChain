---
schema_version: "2.0.0"
id: "tech:linkerd"
record_revision: 2
kind: "runtime_toolchain"
name: "Linkerd"
aliases: []
summary: "Ultralight Kubernetes service mesh with a Rust micro-proxy sidecar providing mutual TLS, retries, timeouts, and golden signals by default with a minimal control plane."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "kubernetes", "security", "observability", "metrics"]
maintainer:
  name: "Linkerd community (CNCF)"
  type: "community"
  url: "https://linkerd.io"
external_ids:
  github_repo: "linkerd/linkerd2"
links:
  official_site: "https://linkerd.io"
  documentation: "https://linkerd.io/docs/"
  repository: "https://github.com/linkerd/linkerd2"
  changelog: "https://github.com/linkerd/linkerd2/releases"
  pricing: null
  security_advisories: "https://github.com/linkerd/linkerd2/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source mesh free to self-host; Buoyant commercial support/enterprise offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "Rust", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Linkerd's data plane is the Rust linkerd2-proxy sidecar; the control plane is deliberately small compared with Istio."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.14.10"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Your Kubernetes services need default mTLS, golden-signal metrics, retries/timeouts, and traffic policy without a heavyweight mesh."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need Istio-grade ingress/gateway features, exotic L7 routing, or non-Kubernetes workload meshing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny footprint and secure-by-default behaviour, traded against a narrower feature surface than Istio/Envoy-based meshes."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Linkerd installs a control plane into a Kubernetes cluster and injects its proxy sidecar into meshed workloads."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:istio"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ultralight mesh alternative to Istio: Linkerd prioritises minimal footprint and defaults over maximal configurability."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:consul"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide service mesh connectivity for distributed workloads, with Linkerd using a Rust micro-proxy on Kubernetes and Consul providing a broader service registry and mesh."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_rbac", "namespace_injection_access", "outbound_network"]
  trust_notes: "Meshed proxies hold workload identity certificates: protect the trust anchor/issuer keys, scope AuthorizationPolicy/Authz, and inject only into intended namespaces."
evidence:
  - id: "ev-001"
    claim: "The linkerd/linkerd2 repository publishes Linkerd under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/linkerd/linkerd2"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Linkerd documentation covers installation, proxy injection, mTLS, retries/timeouts, metrics/tracing, and traffic policy."
    source_url: "https://linkerd.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2.14.10 confirmed via GitHub linkerd/linkerd2 release stable-2.14.10 (highest stable-* tag; the newer edge-26.12.x releases are the edge/preview train, not stable). (accessed 2026-12-12)."
    source_url: https://github.com/linkerd/linkerd2/releases/tag/stable-2.14.10
    source_tier: tier1_official_primary
    version_scope: "2.14.10"
    observed_at: '2026-12-12'
unknowns:
  - "Latest stable Linkerd release (stable vs edge channels) is not pinned in this entry; check linkerd/linkerd2 releases before pinning."
spec:
  role: "runtime"
  target_languages: ["YAML (Kubernetes/Linkerd CRDs)"]
  install_methods: ["linkerd CLI (linkerd install)", "Helm charts"]
---

# Linkerd

## Overview
Linkerd is a CNCF ultralight service mesh for Kubernetes: each meshed pod gets the Rust `linkerd2-proxy` sidecar, which provides transparent mutual TLS, client-side retries/timeouts/load-balancing, HTTP/gRPC metrics and tracing, and policy enforcement — with a control plane far smaller than Istio's. Despite the `runtime_toolchain` kind, its honest role is `runtime`: the proxy is part of your workloads' runtime path.

## When to use
- Your Kubernetes services need default mTLS, golden-signal metrics, retries/timeouts, and traffic policy without a heavyweight mesh.

## When to avoid
- You need Istio-grade ingress/gateway features, exotic L7 routing, or non-Kubernetes workload meshing.

## Installation and setup
Install the CLI, apply CRDs and the control plane, run `linkerd check`, then inject workloads by namespace:

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://run.linkerd.io/install | sh
export PATH=$HOME/.linkerd2/bin:$PATH
linkerd install --crds | kubectl apply -f -
linkerd install | kubectl apply -f -
linkerd check
kubectl label namespace my-app linkerd.io/inject=enabled
```

## Configuration and usage
Meshed workloads gain mTLS and metrics automatically; add `Server`/`ServerAuthorization` (or HTTPRoute-based policy) resources to restrict callers:

```yaml
apiVersion: policy.linkerd.io/v1beta3
kind: ServerAuthorization
metadata:
  name: web-allow-api
  namespace: my-app
spec:
  server:
    name: web
    kind: Server
  client:
    unauthorizedMeshClients: true
```

## Limitations and trade-offs
- Feature scope is intentionally narrow: advanced gateways, ext-authz, and multi-cluster patterns may push you to Istio.
- Sidecar injection and trust-anchor rotation are cluster-operational concerns your platform team owns.

## Security and trust
- Guard the issuer/trust-anchor keys like a CA: compromise lets an attacker mint workload identities.
- Default-deny authorisation policies per namespace; audit who can call each `Server` resource.

## Version notes
- Linkerd ships stable and edge channels; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The linkerd/linkerd2 repository publishes Linkerd under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Linkerd documentation covers installation, proxy injection, mTLS, retries/timeouts, metrics/tracing, and traffic policy. | linkerd.io | 2026-12-11 |

**Unknowns:** Latest stable Linkerd release (stable vs edge channels) is not pinned in this entry; check linkerd/linkerd2 releases before pinning.
