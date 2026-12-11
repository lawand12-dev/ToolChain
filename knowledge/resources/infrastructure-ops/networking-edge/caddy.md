---
schema_version: "2.0.0"
id: "tech:caddy"
record_revision: 1
kind: "developer_tool"
name: "Caddy"
aliases: ["caddyserver", "caddy2"]
summary: "Memory-safe Go web server and reverse proxy with automatic HTTPS via ACME, HTTP/3 support, concise Caddyfile syntax, and zero-downtime JSON admin API."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "reverse-proxy", "go", "self-hosted", "cli-first", "extensible"]
maintainer:
  name: "Caddy Core Team (Stack Holdings)"
  type: "community"
  url: "https://caddyserver.com"
external_ids:
  purl: "pkg:golang/github.com/caddyserver/caddy/v2"
  github_repo: "caddyserver/caddy"
links:
  official_site: "https://caddyserver.com"
  documentation: "https://caddyserver.com/docs/"
  repository: "https://github.com/caddyserver/caddy"
  changelog: "https://github.com/caddyserver/caddy/releases"
  security_advisories: "https://github.com/caddyserver/caddy/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server binary; optional commercial support and sponsorships are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained single-binary Go web server on the v2.x series; v2.11.9 verified on 2026-12-01."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.11.9"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want automatic TLS certificate issuance and renewal (Let's Encrypt, ZeroSSL, or internal CA) with minimal reverse-proxy config."
      evidence_ids: ["ev-002"]
    - statement: "You need a single memory-safe binary supporting HTTP/1.1, HTTP/2, HTTP/3, static file serving, and live JSON API reloads."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require ultra-specialized L7 Envoy xDS service-mesh routing or legacy NGINX C/Lua modules already embedded in your edge tier."
      evidence_ids: ["ev-002"]
    - statement: "You need dynamic runtime plugins without compiling a custom binary via xcaddy."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Drastically simplifies HTTPS operations compared to NGINX + Certbot, while third-party plugins (such as DNS-01 providers) require building a custom binary with xcaddy."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Official Docker image pairs cleanly with Compose services; persist /data and /config volumes to retain ACME certificates."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: ">=1.22"
    conditions: "Written in Go and extended with custom modules compiled using Go and xcaddy."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:traefik"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Caddy and Traefik are alternative automatic-HTTPS reverse proxies."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "network_service"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_bind_80_443", "certificate_storage_write"]
  trust_notes: "Keep the admin API bound to localhost:2019 (default) and never expose it publicly; configure on_demand_tls ask endpoints to prevent certificate exhaustion abuse."
evidence:
  - id: "ev-001"
    claim: "Caddy v2.11.9 is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/caddyserver/caddy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.11.9"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Caddy documentation covers automatic HTTPS, Caddyfile, JSON admin API, HTTP/3, and xcaddy modules."
    source_url: "https://caddyserver.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official site for Caddy describes the product, its features, and intended use."
    source_url: "https://caddyserver.com"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Caddy contains source code, README, and project documentation."
    source_url: "https://github.com/caddyserver/caddy"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
unknowns:
  - "Peak raw throughput versus NGINX or Envoy depends heavily on workload TLS cipher profiles, Go runtime version, and HTTP/3 UDP tuning."
spec:
  interface: "daemon"
  install_methods: ["homebrew", "apt", "dnf", "docker", "xcaddy", "binary_release"]
  primary_workflows: ["reverse_proxy", "automatic_tls", "static_file_serving", "load_balancing"]
  config_files: ["Caddyfile", "caddy.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Caddy

## Overview
Caddy is an Apache-2.0 web server and reverse proxy written in Go that provisions and renews TLS certificates automatically by default. Built on a modular architecture with both a concise `Caddyfile` syntax and a native JSON configuration API, Caddy handles HTTP/1.1, HTTP/2, HTTP/3 (QUIC), OCSP stapling, compression, and zero-downtime configuration reloads in a single static binary.

## When to use
- Fronting self-hosted web apps, APIs, and Docker Compose stacks where automatic Let's Encrypt or internal PKI certificates eliminate manual Certbot cron jobs.
- Serving static frontends alongside `/api/*` reverse-proxy routes with clean, auditable configuration.
- Multi-tenant SaaS custom-domain routing using Caddy's On-Demand TLS backed by an internal allowlist endpoint.

## When to avoid
- Environments heavily invested in Envoy xDS control planes, Kubernetes Gateway API meshes, or existing NGINX OpenResty Lua scripts.
- Teams that refuse to build custom Go binaries via `xcaddy` when needing non-core plugins like DNS-01 ACME challenge providers (Cloudflare, Route53) or rate-limiting modules.

## Installation and setup
Install Caddy locally or run the official container image:

```bash
# macOS / Linux (Homebrew)
brew install caddy

# Debian / Ubuntu official repo or Docker
docker run -d --name caddy \
  -p 80:80 -p 443:443 -p 443:443/udp \
  -v "$PWD/Caddyfile:/etc/caddy/Caddyfile:ro" \
  -v caddy_data:/data \
  -v caddy_config:/config \
  caddy:2.11.9-alpine
```

To include third-party plugins such as the Cloudflare DNS-01 solver, build a custom binary with `xcaddy`:

```bash
xcaddy build v2.11.9 --with github.com/caddy-dns/cloudflare
```

## Configuration and usage
A production `Caddyfile` with automatic HTTPS, compression, security headers, and reverse proxying takes only a few lines:

```caddyfile
api.example.com {
	encode zstd gzip

	header {
		Strict-Transport-Security "max-age=31536000; includeSubDomains"
		X-Content-Type-Options "nosniff"
		-Server
	}

	reverse_proxy app:8080 {
		health_uri /health
		health_interval 15s
	}
}
```

Validate formatting and reload gracefully without dropping connections:

```bash
caddy fmt --overwrite Caddyfile
caddy validate --config Caddyfile
caddy reload --config Caddyfile
```

## Limitations and trade-offs
- Forgetting to mount a persistent `/data` volume in Docker causes Caddy to re-request certificates on every container recreation and hit Let's Encrypt rate limits.
- Multi-instance high-availability deployments require configuring shared storage (such as Redis, S3, or shared filesystem) so nodes coordinate ACME certificate issuance.
- Extending Caddy with community plugins happens at compile time via `xcaddy` rather than loading dynamic shared libraries at runtime.

## Security and trust
- Caddy's admin API listens on `localhost:2019` by default and accepts full configuration changes; never bind it to `0.0.0.0` without strict authentication and network isolation.
- When enabling `on_demand_tls`, always configure a global `ask` HTTP endpoint that verifies allowed hostnames so attackers cannot trigger unbounded certificate requests.
- Written in memory-safe Go, avoiding classic C buffer-overflow vulnerability classes; still monitor `github.com/caddyserver/caddy` advisories and Go stdlib TLS patches.

## Version notes
- `v2.11.9` is the latest verified stable release as of 2026-12-01.
- Caddy v2 uses a completely redesigned modular architecture and `Caddyfile` format compared to legacy v1; do not reuse v1 directives.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.11.9` and `Apache-2.0` license | GitHub releases | 2026-12-01 |
| `ev-002` | Automatic HTTPS, Caddyfile, JSON API, `xcaddy` | caddyserver.com/docs | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Exact throughput comparisons against NGINX and Envoy depend on hardware, TLS offload, and HTTP/3 tuning for a specific workload.
