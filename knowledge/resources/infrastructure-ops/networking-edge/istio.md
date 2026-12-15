---
schema_version: "2.0.0"
id: "tech:istio"
record_revision: 2
kind: "runtime_toolchain"
name: "Istio"
aliases: []
summary: "Kubernetes service mesh using Envoy sidecars and a control plane for traffic management, mTLS, telemetry, and policy across microservices."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "kubernetes", "self-hosted", "observability", "security"]
maintainer:
  name: "Istio community (CNCF)"
  type: "community"
  url: "https://istio.io"
external_ids:
  github_repo: "istio/istio"
links:
  official_site: "https://istio.io"
  documentation: "https://istio.io/latest/docs/"
  repository: "https://github.com/istio/istio"
  changelog: "https://github.com/istio/istio/releases"
  pricing: null
  security_advisories: "https://github.com/istio/istio/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source control plane/data plane components; managed vendor distributions are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Istio deploys Envoy sidecar proxies per workload (ambient mode changes this model); the mesh requires a Kubernetes cluster."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.32.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2021-01-15"
fit:
  use_when:
    - statement: "Your Kubernetes services need fine-grained traffic control, automatic mTLS, rich telemetry, and authorisation policies without app code changes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You run few simple services where plain Kubernetes Services/ingress suffice, or sidecar resource/latency overhead is unacceptable."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Powerful traffic/security/telemetry control, traded against operational complexity, CRD sprawl, and proxy resource cost."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Istio installs into a Kubernetes cluster and proxies workloads via injected Envoy sidecars (or ambient ztunnel)."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:envoy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Istio's data plane is the Envoy proxy, configured by the Istiod control plane via xDS APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Istio components expose metrics endpoints that Prometheus scrapes to collect mesh metrics."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_admin_or_operator_rbac", "outbound_network"]
  trust_notes: "Istiod and injected proxies hold cluster-wide traffic privileges: install via reviewed profiles, scope mesh policies, and treat VirtualService/DestinationRule changes as production network code."
evidence:
  - id: "ev-001"
    claim: "The istio/istio repository publishes Istio under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/istio/istio"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Istio documentation covers installation profiles, traffic management, security/mTLS, telemetry, and operations."
    source_url: "https://istio.io/latest/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official istio/istio release 1.32.1 confirms latest stable version 1.32.1."
    source_url: "https://github.com/istio/istio/releases/tag/1.32.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.32.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official istio/istio releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/istio/istio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Istio Prometheus integration guide states each Istio component exposes an endpoint that emits metrics for Prometheus to scrape."
    source_url: "https://istio.io/latest/docs/ops/integrations/prometheus/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Istio release number is not pinned in this entry; check istio/istio releases and upgrade-path docs before pinning."
spec:
  role: "runtime"
  target_languages: ["YAML (Kubernetes/Istio CRDs)"]
  install_methods: ["istioctl install", "Helm charts", "operator (istio-operator)"]
---

# Istio

## Overview
Istio is a CNCF service mesh for Kubernetes: the Istiod control plane distributes configuration via xDS to Envoy proxies (sidecars or ambient nodes) fronting every workload, enabling header/weight-based routing, retries/faults, automatic mutual TLS, telemetry, and authorisation policies without application changes. Its power comes with significant configuration and upgrade surface.

## When to use
- Your Kubernetes services need fine-grained traffic control, automatic mTLS, rich telemetry, and authorisation policies without app code changes.

## When to avoid
- You run few simple services where plain Kubernetes Services/ingress suffice, or sidecar resource/latency overhead is unacceptable.

## Installation and setup
Use the `demo` profile only for evaluation; production installs pick a profile (default/remote) and pin the Istio version in GitOps/Helm values.

```bash
curl -L https://istio.io/downloadIstio | sh -
cd istio-*/ && export PATH=$PWD/bin:$PATH
istioctl install --set profile=demo -y
kubectl label namespace default istio-injection=enabled
```

## Configuration and usage
Split traffic by subset with VirtualService/DestinationRule; enable strict peer authentication when you are ready for enforced mTLS:

```yaml
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: reviews
spec:
  hosts: ["reviews"]
  http:
    - route:
        - destination: { host: reviews, subset: v1 }
          weight: 90
        - destination: { host: reviews, subset: v2 }
          weight: 10
---
apiVersion: networking.istio.io/v1
kind: DestinationRule
metadata:
  name: reviews
spec:
  host: reviews
  subsets:
    - name: v1
      labels: { version: v1 }
    - name: v2
      labels: { version: v2 }
```

## Limitations and trade-offs
- Sidecar/ztunnel resource overhead and latency must be budgeted per workload; very small services may not justify a mesh.
- CRD/configuration sprawl (VirtualServices, gateways, policies) needs ownership and GitOps discipline.

## Security and trust
- Enforce `PeerAuthentication` STRICT mode progressively, rotate mesh certificates, and scope Gateway exposure deliberately.
- Audit authorisation policies; an overly permissive mesh silently widens every service's attack surface.

## Version notes
- Istio follows semver with minor-release upgrade discipline; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The istio/istio repository publishes Istio under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Istio documentation covers installation profiles, traffic management, security/mTLS, telemetry, and operations. | istio.io | 2026-12-11 |

**Unknowns:** Latest stable Istio release number is not pinned in this entry; check istio/istio releases and upgrade-path docs before pinning.
