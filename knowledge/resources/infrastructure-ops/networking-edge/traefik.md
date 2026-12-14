---
schema_version: 2.0.0
id: tech:traefik
record_revision: 2
kind: developer_tool
name: Traefik Proxy
aliases:
  - traefik
  - traefik-proxy
summary: Cloud-native Go reverse proxy, ingress controller, and edge router with dynamic Docker/Kubernetes service discovery, automatic ACME TLS, and HTTP/3.
primary_category: infrastructure-ops
subcategory: networking-edge
tags:
  - open-source
  - self-hosted
  - reverse-proxy
  - go
  - containers
  - kubernetes
maintainer:
  name: Traefik Labs
  type: company
  url: https://traefik.io
external_ids:
  github_repo: traefik/traefik
  context7_id: /traefik/traefik
links:
  official_site: https://traefik.io
  documentation: https://doc.traefik.io/traefik/
  repository: https://github.com/traefik/traefik
  changelog: https://github.com/traefik/traefik/releases
  pricing: https://traefik.io/pricing
  security_advisories: https://github.com/traefik/traefik/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: freemium
  summary: Traefik Proxy is MIT-licensed open source; Traefik Hub API management and enterprise governance are commercial offerings.
  status: verified
  evidence_ids:
    - ev-002
  tiers:
    - name: Traefik Proxy
      price_usd_month: 0
      summary: Open Source ingress controller, reverse proxy and load balancer.
    - name: Traefik Hub API Gateway
      price_usd_month: null
      summary: Pricing on request (GET PRICING).
    - name: Traefik Hub API Management
      price_usd_month: null
      summary: Includes all Traefik Proxy & API Gateway capabilities; pricing on request (GET PRICING).
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Go
software_status:
  state: active
  replaced_by: null
  note: Traefik v3.8 (released Nov 2026) is the active line; v3.7 receives security support and v2.11 reached EOL in Sept 2026.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.8.0
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: '2026-11-23'
      eol_at: null
      snapshot_path: null
      migration_url: https://doc.traefik.io/traefik/migration/v2-to-v3/
    - major: '2'
      status: eol
      released_at: '2024-02-12'
      eol_at: '2026-09-07'
      snapshot_path: null
      migration_url: https://doc.traefik.io/traefik/migration/v2-to-v3/
fit:
  use_when:
    - statement: You route dynamic Docker Compose or Kubernetes services and want zero-reload container-label discovery, Gateway API support, and Prometheus/OpenTelemetry metrics.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You want a minimal single-server static-site or reverse-proxy config file where Caddy's concise Caddyfile is simpler to maintain.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Label-driven dynamic configuration excels in container fleets while becoming verbose and harder to audit compared to static config files on single-host deployments.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:caddy
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Compare Traefik's Docker/Kubernetes dynamic discovery and Gateway API focus against Caddy's minimal single-node Caddyfile ergonomics.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:docker
    relation: integrates_with
    source_version_range: '>=3.0'
    target_version_range: null
    conditions: Reads container routing labels dynamically via the Docker provider.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:kubernetes
    relation: integrates_with
    source_version_range: '>=3.0'
    target_version_range: null
    conditions: Supports Kubernetes Ingress, IngressRoute CRD, and Kubernetes Gateway API.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: network_service
  osv_ecosystem: Go
  openssf_scorecard: 6.4
  permissions_required:
    - network_bind_80_443
    - optional_docker_socket_or_k8s_rbac
  trust_notes: Avoid mounting the raw Docker socket directly without a read-only socket proxy; never expose the Traefik dashboard without authentication.
evidence:
  - id: ev-001
    claim: Official Traefik release policy confirms v3.8 active support (Nov 23, 2026), v3.7 security support, and v2.11 security EOL on Sept 7, 2026.
    source_url: https://doc.traefik.io/traefik/deprecation/releases/
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: '2026-12-02'
  - id: ev-002
    claim: Traefik Proxy repository is MIT licensed.
    source_url: https://github.com/traefik/traefik/blob/master/LICENSE.md
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-02'
  - id: ev-003
    claim: Official changelog or releases page for Traefik Proxy lists versioned releases and changes.
    source_url: https://github.com/traefik/traefik/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official documentation for Traefik Proxy describes setup, features, and usage workflows.
    source_url: https://doc.traefik.io/traefik/
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:traefik: pricing.tiers (source: https://traefik.io/pricing).'
    source_url: https://traefik.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - Commercial Traefik Hub API gateway / MCP governance tier pricing requires direct vendor confirmation.
spec:
  interface: daemon
  install_methods:
    - docker
    - helm
    - binary
  primary_workflows:
    - reverse_proxy
    - kubernetes_ingress
    - automatic_tls
    - load_balancing
  config_files:
    - traefik.yml
    - dynamic.yml
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Traefik Proxy

## overview
Traefik Proxy is an MIT-licensed cloud-native Go reverse proxy, edge router, and Kubernetes ingress controller that discovers services dynamically from Docker, Kubernetes Gateway API, Consul, and file providers while managing automatic ACME TLS certificates.

## when-to-use
Use Traefik Proxy for containerized fleets and Kubernetes clusters where services start and stop dynamically and you want automatic routing discovery, OpenTelemetry tracing, and Gateway API compliance without reloading config files.

## when-to-avoid
Avoid Traefik for small single-host deployments where Caddy's 5-line Caddyfile achieves automatic HTTPS and static file serving with far less YAML/label boilerplate.

## installation-and-setup
Deploy via the official `traefik:v3` container image or the official Traefik Helm chart (`traefik/traefik-helm-chart`) on Kubernetes.

## configuration-and-usage
Separate static startup config (`traefik.yml`: entrypoints, providers, certResolvers) from dynamic routing rules (Docker labels, Kubernetes Gateway API/IngressRoute CRDs, or watched YAML files).

## limitations-and-trade-offs
Dynamic service discovery eliminates manual reload steps in container platforms, though complex middleware chains encoded in Docker Compose labels can become difficult to read without YAML file providers.

## security-and-trust
Keep the Traefik API dashboard disabled or behind strong authentication, use a read-only Docker socket proxy instead of mounting `/var/run/docker.sock` directly, and migrate off EOL v2.11 immediately.

## version-notes
Traefik `3.8` (released November 23, 2026) is the active line; `3.7` remains on security support; `2.11` reached security End of Life on September 7, 2026.

## sources-and-unknowns
Primary sources: `https://doc.traefik.io/traefik/deprecation/releases/`, `https://doc.traefik.io/traefik/`, and `https://github.com/traefik/traefik`. Unknowns: commercial Traefik Hub pricing.

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official documentation | Official docs | 2026-12-11 |
