---
schema_version: 2.0.0
id: tech:envoy
record_revision: 3
kind: developer_tool
name: Envoy
aliases:
- envoy-proxy
- envoyproxy
summary: CNCF cloud-native L3/L4 and L7 proxy and API gateway written in C++ with xDS control-plane APIs, used as edge proxy, ingress, and service-mesh data plane.
primary_category: infrastructure-ops
subcategory: networking-edge
tags:
- open-source
- reverse-proxy
- edge-compatible
- kubernetes
- observability
maintainer:
  name: Cloud Native Computing Foundation
  type: foundation
  url: https://www.envoyproxy.io
external_ids:
  purl: pkg:docker/envoyproxy/envoy
  github_repo: envoyproxy/envoy
  context7_id: /envoyproxy/envoy
links:
  official_site: https://www.envoyproxy.io
  documentation: https://www.envoyproxy.io/docs/envoy/latest/
  repository: https://github.com/envoyproxy/envoy
  changelog: https://github.com/envoyproxy/envoy/releases
  security_advisories: https://github.com/envoyproxy/envoy/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source proxy; managed ingress/mesh control planes and support contracts are separate commercial offerings.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- cloud
languages:
- C++
software_status:
  state: active
  replaced_by: null
  note: Envoy v1.40.2 verified on 2026-12-11 from GitHub releases/latest; Apache-2.0 confirmed via GitHub license endpoint; Docker tag envoyproxy/envoy:v1.40.2 verified on Docker Hub.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.40.2
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need a high-performance L7 edge proxy, API gateway, or service-mesh data plane programmable via xDS with rich filters, retries, circuit breaking, and observability.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want a zero-config home-lab reverse proxy with automatic HTTPS; a simpler proxy with a single-file config is a better fit.
    evidence_ids:
    - ev-002
  - statement: Your control plane is already committed to a managed ingress product and you will not operate xDS yourself.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Extreme filter/extensibility and CNCF ecosystem depth, traded against a steep YAML/xDS learning curve and verbose configuration.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:caddy
  relation: alternative_to
  source_version_range: '>=1.40'
  target_version_range: '>=2.0'
  conditions: Edge reverse proxy alternative; Envoy trades Caddy's automatic HTTPS simplicity for xDS programmability and mesh data-plane features.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:kubernetes
  relation: works_with
  source_version_range: '>=1.40'
  target_version_range: '>=1.30'
  conditions: Runs as ingress gateway or sidecar data plane in Kubernetes clusters, configured via Gateway API/xDS control planes.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=1.40'
  target_version_range: null
  conditions: Commonly deployed as a pinned Docker image (envoyproxy/envoy) alongside application containers.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 8.5
  permissions_required:
  - network_listener
  - outbound_network
  - filesystem_read
  trust_notes: Envoy config is fetched from the xDS control plane; authenticate and encrypt the ADS channel (mTLS/SDS) so a compromised control plane cannot reroute traffic or exfiltrate secrets.
evidence:
- id: ev-001
  claim: Envoy v1.40.2 is the latest GitHub release of envoyproxy/envoy (2026-10-27) and the repository is Apache-2.0 licensed.
  source_url: https://github.com/envoyproxy/envoy/releases
  source_tier: tier1_official_primary
  version_scope: 1.40.2
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Envoy docs describe the L3/L4/L7 proxy architecture, xDS APIs, listeners, routes, clusters, and filters.
  source_url: https://www.envoyproxy.io/docs/envoy/latest/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official envoyproxy/envoy release v1.40.2 confirms Envoy version 1.40.2."
  source_url: "https://github.com/envoyproxy/envoy/releases/tag/v1.40.2"
  source_tier: "tier1_official_primary"
  version_scope: "1.40.2"
  observed_at: "2026-12-15"
unknowns:
- Production xDS control-plane choice (Istio, Contour, Gloo, Ambassador, or custom) determines operational burden and is not fixed by Envoy itself.
spec:
  interface: daemon
  install_methods:
  - docker
  - apt_repository
  - brew
  - source_build
  primary_workflows:
  - reverse_proxy
  - api_gateway
  - service_mesh_sidecar
  - edge_routing
  - tls_termination
  config_files:
  - envoy.yaml
  - xDS control-plane streamed config
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Envoy

## Overview
Envoy is a high-performance C++ L3/L4 and L7 proxy originally built at Lyft and now a CNCF graduated project. It terminates TLS, routes and retries HTTP/gRPC traffic, enforces circuit breaking and rate limiting through filters, and receives all configuration dynamically from a control plane over the xDS gRPC APIs — making it the data plane behind Istio, Contour, Gloo, and many API gateways.

## When to use
- Edge/API-gateway deployments needing header-based routing, retries, hedging, WAF/filter chains, and per-route observability.
- Service meshes needing an mTLS sidecar data plane driven by Kubernetes Gateway API.
- gRPC/HTTP transcoding and external-name routing at scale.

## When to avoid
- Simple home/small-team reverse proxying where automatic certificate management and a tiny config file matter more than programmability (use Caddy).
- Environments where no team will operate an xDS control plane.

## Installation and setup
```bash
docker run -d --name envoy \
  -p 8080:8080 -p 9901:9901 \
  -v "$PWD/envoy.yaml:/etc/envoy/envoy.yaml" \
  envoyproxy/envoy:v1.40.2 --config-path /etc/envoy/envoy.yaml
```

Or install via the official apt repository (`apt-get install envoy`) and run `envoy -c /etc/envoy/envoy.yaml`.

## Configuration and usage
Minimal static listener + cluster config (`envoy.yaml`); production uses xDS (`--config-path` with ADS or bootstrap via `xds_cluster`):

```yaml
static_resources:
  listeners:
    - name: listener_0
      address:
        socket_address: { address: 0.0.0.0, port_value: 8080 }
      filter_chains:
        - filters:
            - name: envoy.filters.network.http_connection_manager
              typed_config:
                "@type": type.googleapis.com/envoy.extensions.filters.network.http_connection_manager.v3.HttpConnectionManager
                stat_prefix: ingress_http
                route_config:
                  name: local_route
                  virtual_hosts:
                    - name: local_service
                      domains: ["*"]
                      routes:
                        - match: { prefix: "/" }
                          route: { cluster: local_service }
                http_filters:
                  - name: envoy.filters.http.router
  clusters:
    - name: local_service
      type: STRICT_DNS
      lb_policy: ROUND_ROBIN
      load_assignment:
        cluster_name: local_service
        endpoints:
          - lb_endpoints:
              - endpoint:
                  address:
                    socket_address: { address: host.docker.internal, port_value: 3000 }
admin:
  address:
    socket_address: { address: 127.0.0.1, port_value: 9901 }
```

## Limitations and trade-offs
- Static YAML is unforgiving; production setups should use xDS validation and config dumping (`:9901/config_dump`) to debug.
- No built-in ACME certificate automation; TLS secrets come from SDS/files via your control plane or cert-manager.
- Admin interface on port 9901 must never be exposed publicly.

## Security and trust
- Authenticate the xDS ADS stream and rotate SDS secrets; whoever controls xDS controls routing and can intercept traffic.
- Keep the admin endpoint (`127.0.0.1:9901`) bound locally and track advisories at the GitHub security page.

## Version notes
- `v1.40.2` is the latest verified stable release (2026-10-27, observed 2026-12-11); pin the Docker digest in production.
- Envoy ships minor releases roughly every six weeks with security backports to the latest minor.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.40.2` and `Apache-2.0` license | GitHub envoyproxy/envoy releases + license | 2026-12-11 |
| `ev-002` | Proxy architecture, xDS, listeners/routes/clusters | envoyproxy.io/docs | 2026-12-11 |

**Unknowns:** Control-plane selection (Istio/Contour/Gloo/custom) drives day-2 operations cost and is deployment-specific.
