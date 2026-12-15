---
schema_version: "2.0.0"
id: "tech:emissary"
record_revision: 2
kind: "developer_tool"
name: "Emissary-ingress (Ambassador)"
aliases: []
summary: "CNCF-aligned Kubernetes-native API gateway and ingress controller built on Envoy, configuring routing, TLS, authentication, rate limiting, retries, and observability from Kubernetes CRDs and annotations."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "reverse-proxy", "routing", "kubernetes", "self-hosted", "api-first"]
maintainer:
  name: "Datawire (Emissary-ingress)"
  type: "company"
  url: "https://www.getambassador.io"
external_ids:
  github_repo: "emissary-ingress/emissary"
links:
  official_site: "https://www.emissary-ingress.dev/"
  documentation: "https://www.emissary-ingress.dev/docs/"
  repository: "https://github.com/emissary-ingress/emissary"
  changelog: "https://github.com/emissary-ingress/emissary/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source gateway free to self-host; Ambassador commercial offerings and Kubernetes/cloud are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream (Emissary-ingress, formerly Ambassador); gateway releases track Kubernetes/Envoy versions independently of cluster releases."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-07-18'
    - major: '1'
      status: eol
      released_at: '2020-01-15'
      snapshot_path: "knowledge/versions/tech-emissary/1.md"
      migration_url: "https://api.github.com/repos/emissary-ingress/emissary/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2021-10-19'
      snapshot_path: "knowledge/versions/tech-emissary/2.md"
      migration_url: "https://api.github.com/repos/emissary-ingress/emissary/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2022-06-28'
    - major: '4'
      status: current
      released_at: '2026-03-26'
fit:
  use_when:
    - statement: "You run microservices on Kubernetes and want Envoy-backed ingress/API-gateway routing (mappings/CRDs, TLS, auth, ratelimit, canary headers) declared from the cluster itself."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a full service mesh (mTLS/policy/traffic across east-west — Istio/Linkerd), a managed CDN/WAF edge, or non-Kubernetes proxy deployment."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Kubernetes-native Envoy gateway with CRD-driven routing made simple, traded against running gateway HA/TLS/CRD lifecycle and Envoy-version upgrades yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Emissary-ingress watches Kubernetes Services/Ingress and its own CRDs (Mapping, Listener, AuthService) to configure Envoy routes live."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:envoy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Emissary translates Kubernetes CRDs into Envoyproxy configuration (listeners, clusters, routes, filters) that Envoy enforces."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Emissary-ingress provides metrics support using the Prometheus stack."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_watch_rbac", "tls_certificates", "outbound_network"]
  trust_notes: "Emissary terminates TLS and routes production traffic: scoped watch RBAC, certs from secret storage/cert-manager, and PR review of CRDs/route changes are mandatory."
evidence:
  - id: "ev-001"
    claim: "The emissary-ingress/emissary repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/emissary-ingress/emissary/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Emissary-ingress documentation covers installation, Mappings/CRDs, TLS/Listener config, AuthService/ratelimiting, filters, and Envoy-backed gateway operation."
    source_url: "https://www.emissary-ingress.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official emissary-ingress/emissary release v4.2.0 confirms latest stable version 4.2.0."
    source_url: "https://github.com/emissary-ingress/emissary/releases/tag/v4.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.2.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official emissary-ingress/emissary releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/emissary-ingress/emissary/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official emissary-ingress/emissary releases page lists versioned Emissary-ingress releases used for tracked majors."
    source_url: "https://github.com/emissary-ingress/emissary/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Emissary-ingress repository README lists observability features including comprehensive metrics support using the Prometheus stack."
    source_url: "https://github.com/emissary-ingress/emissary"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Emissary-ingress release, supported Kubernetes/Envoy versions, and OSS-vs-Ambassador-commercial feature boundaries are not pinned here; check official docs/releases."
spec:
  interface: "daemon"
  install_methods: ["Helm charts", "Kubernetes manifests (kubectl apply -f) per official docs"]
  primary_workflows: ["publish Mapping CRDs routing prefixes to Services", "terminate TLS via Listener/host CRDs with certs", "apply AuthService/ratelimit/filter policies at the edge", "observe routes/metrics through Envoy admin and Emissary APIs"]
  config_files: ["Mapping/Listener/AuthService CRDs (YAML)", "Helm values for gateway deployment", "TLS certificate secrets"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Emissary-ingress (Ambassador)

## Overview
Emissary-ingress (the Ambassador gateway) is the Apache-2.0, Envoy-based API gateway/ingress controller for Kubernetes: developers publish `Mapping` CRDs (prefix → Service) plus TLS/auth/ratelimit CRDs, and Emissary translates them into live Envoy listeners/clusters/routes. It brings API-gateway ergonomics (header/canary routing, auth delegation, edge policy) to teams that don't need a full service mesh.

## When to use
- You run microservices on Kubernetes and want Envoy-backed ingress/API-gateway routing (mappings/CRDs, TLS, auth, ratelimit, canary headers) declared from the cluster itself.

## When to avoid
- You need a full service mesh (mTLS/policy/traffic across east-west — Istio/Linkerd), a managed CDN/WAF edge, or non-Kubernetes proxy deployment.

## Installation and setup
Install Emissary via Helm/manifests per official docs with its CRDs and a LoadBalancer/ingress class, then verify Envoy status:

```bash
# Verify current Helm/manifest steps in official Emissary-ingress docs for your cluster version
kubectl get pods -n emissary # example verification; verify namespace/commands in docs
```

## Configuration and usage
Declare routing as cluster CRDs reviewed in Git; keep certificates in Secrets (cert-manager) and reference them from Listener config:

```
# mapping.yaml (example shape only; verify CRD schema in official docs)
apiVersion: getambassador.io/v3alpha1
kind: Mapping
metadata: { name: my-api }
spec:
  prefix: /api/
  service: my-api.my-namespace:80
  timeout_ms: 3000 # verify fields per docs
```

## Limitations and trade-offs
- North-south gateway only: no east-west mTLS/service-mesh policy — pair with Istio/Linkerd if you need mesh features.
- You operate gateway HA, TLS rotation, CRD upgrades, and Envoy version bumps; mis-scoped CRDs are traffic outages.

## Security and trust
- Gateway RBAC/cert access is traffic-root: least-privilege watch roles, protected cert secrets, and default-deny backend exposure behind the gateway.
- Review Mapping/AuthService CRD changes in PRs like production routing code; a broad prefix/auth regex can bypass service auth.

## Version notes
- Emissary-ingress follows semver tied to Envoy/Kubernetes support; the exact latest stable is not pinned — check GitHub releases/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The emissary-ingress/emissary repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Emissary-ingress documentation covers installation, Mappings/CRDs, TLS/Listener config, AuthService/ratelimiting, filters, and Envoy-backed gateway operation. | emissary-ingress.dev | 2026-12-11 |

**Unknowns:** Latest stable Emissary-ingress release, supported Kubernetes/Envoy versions, and OSS-vs-Ambassador-commercial feature boundaries are not pinned here; check official docs/releases.
