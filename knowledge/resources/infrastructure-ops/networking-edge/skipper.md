---
schema_version: "2.0.0"
id: "tech:skipper"
record_revision: 2
kind: "developer_tool"
name: "Skipper (Zalando)"
aliases: []
summary: "Zalando's HTTP router and reverse proxy ingesting route definitions from Kubernetes ingress, file/DataClient sources, and applying filters, predicates, and load-balancing for edge/API traffic."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "reverse-proxy", "routing", "kubernetes", "self-hosted", "api-first"]
maintainer:
  name: "Zalando"
  type: "company"
  url: "https://github.com/zalando/skipper"
external_ids:
  github_repo: "zalando/skipper"
links:
  official_site: null
  documentation: "https://github.com/zalando/skipper/blob/master/README.md"
  repository: "https://github.com/zalando/skipper"
  changelog: "https://github.com/zalando/skipper/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source proxy free to run; Kubernetes/cloud infrastructure is a separate cost."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT upstream from Zalando; Skipper releases independently of Kubernetes/ingress versions it fronts."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.29.11"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2026-02-08"
fit:
  use_when:
    - statement: "You need a programmable HTTP router/reverse proxy (e.g. Kubernetes Ingress with rich predicates/filters, API-edge routing, canary/header-based rules) you operate yourself."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a fully managed edge/CDN/WAF service, a complete service mesh (Istio/Linkerd), or have no need beyond a simple static reverse proxy."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fine-grained, code-driven routing (routes/filters load-balancing) close to your services, traded against operating proxy HA, TLS, and route-source integrations."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Skipper's Kubernetes ingress/DataClient sources watch Ingress/Gateway resources and endpoints to build live route tables."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:istio"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Standalone ingress/edge-router alternative to Istio for teams wanting routing without adopting a full service mesh."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nginx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both act as HTTP reverse proxies and routers; Skipper is a programmable Kubernetes-aware router while NGINX is a general-purpose web server and proxy."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_watch_rbac", "tls_certificates", "outbound_network"]
  trust_notes: "Skipper routes production traffic and terminates TLS: run it HA with scoped Kubernetes watch RBAC, protect certificates/route sources, and review filter chains — a bad route is an outage or a bypass."
evidence:
  - id: "ev-001"
    claim: "The zalando/skipper repository LICENSE is the MIT License text."
    source_url: "https://github.com/zalando/skipper/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Skipper README/docs cover route syntax (predicates/filters/backends), Kubernetes ingress integration, file/DataClient route sources, load-balancing, and proxy operation."
    source_url: "https://github.com/zalando/skipper/blob/master/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official zalando/skipper release v0.29.11 confirms latest stable version 0.29.11 (accessed 2026-12-12)."
    source_url: "https://github.com/zalando/skipper/releases/tag/v0.29.11"
    source_tier: "tier1_official_primary"
    version_scope: "0.29.11"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official zalando/skipper releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/zalando/skipper/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official NGINX site describes nginx as an HTTP web server, reverse proxy, content cache, and load balancer."
    source_url: "https://nginx.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Skipper release and supported Kubernetes/Gateway-API versions are not pinned here; check zalando/skipper releases/docs before upgrading production routers."
spec:
  interface: "daemon"
  install_methods: ["Docker images", "binaries", "Kubernetes manifests/Helm charts"]
  primary_workflows: ["build routes from Kubernetes ingress/Gateway and file sources", "apply predicates/filters (auth, headers, canary, ratelimit)", "load-balance and retry across service endpoints", "terminate TLS and forward to backends"]
  config_files: ["route files (.eskip) for file DataClient", "Skipper flags (address, kubernetes ingress settings)", "TLS certificates/secrets"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Skipper (Zalando)

## Overview
Skipper is Zalando's MIT-licensed HTTP router/reverse proxy (Go): routes are expressed as predicates + filters + backends and loaded from files, DataClients, or Kubernetes Ingress/Gateway resources with live endpoint discovery. Built for Zalando's API edge, it gives programmable routing — header/path/method matching, auth/ratelimit/canary filters, load-balancing — without adopting a full service mesh.

## When to use
- You need a programmable HTTP router/reverse proxy (e.g. Kubernetes Ingress with rich predicates/filters, API-edge routing, canary/header-based rules) you operate yourself.

## When to avoid
- You want a fully managed edge/CDN/WAF service, a complete service mesh (Istio/Linkerd), or have no need beyond a simple static reverse proxy.

## Installation and setup
Run Skipper (Helm/manifests/image per official docs) with Kubernetes ingress watching enabled and TLS configured, then verify route loading:

```bash
skipper -version # example; verify binary/flags in official Skipper docs
curl -s localhost:9021/routes | head # routez/metrics endpoints; verify in official docs
```

## Configuration and usage
Express routing declaratively; filters do the edge work (auth, rewrites, canary) before traffic reaches backends:

```
# Example eskip route shape only; verify syntax/filters in official Skipper docs
api_canary: Path("/api/") && Header("X-Canary", "true")
  -> setRequestHeader("X-Backend", "canary") -> "https://api-canary.internal";
api: Path("/api/") -> "https://api.internal";
```

## Limitations and trade-offs
- You operate the edge: HA replicas, TLS/cert rotation, route-source RBAC, and observability are yours; Skipper is not a managed CDN/WAF.
- Filter/route expressiveness invites sprawling edge logic in repo files — keep routes reviewed/tested like service code.

## Security and trust
- Skipper holds TLS private keys and traffic-wide routing power: strict RBAC for its Kubernetes watches, secret-sourced certs, and PR review of route/filter changes.
- Default-deny backend exposure: Skipper should be the only public path in, with auth filters applied before backends where required.

## Version notes
- Skipper follows semver; the exact latest stable release is not pinned — check GitHub releases and pin Skipper/Kubernetes-ingress versions per environment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The zalando/skipper repository LICENSE is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | Official Skipper README/docs cover route syntax (predicates/filters/backends), Kubernetes ingress integration, file/DataClient route sources, load-balancing, and proxy operation. | github.com | 2026-12-11 |

**Unknowns:** Latest stable Skipper release and supported Kubernetes/Gateway-API versions are not pinned here; check zalando/skipper releases/docs before upgrading production routers.
