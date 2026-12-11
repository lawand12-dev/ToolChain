---
schema_version: 2.0.0
id: tech:nginx
record_revision: 1
kind: developer_tool
name: NGINX
aliases:
- nginx-open-source
summary: High-performance HTTP server, reverse proxy, and load balancer (BSD-2-Clause) known for its event-driven architecture, upstream routing, and TLS termination.
primary_category: infrastructure-ops
subcategory: networking-edge
tags:
- open-source
- reverse-proxy
- self-hosted
- security
maintainer:
  name: NGINX (F5)
  type: company
  url: https://nginx.org
external_ids:
  github_repo: nginx/nginx
  purl: pkg:github/nginx/nginx@release-1.31.11
links:
  official_site: https://nginx.org
  documentation: https://nginx.org/en/docs/beginners_guide.html
  repository: https://github.com/nginx/nginx
  changelog: https://nginx.org/en/CHANGES
  security_advisories: https://github.com/nginx/nginx/security/advisories
license:
  spdx: BSD-2-Clause
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: BSD-2-Clause open-source edition; NGINX Plus/F5 NGINX Instance Manager are commercial.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- C
software_status:
  state: active
  replaced_by: null
  note: Open-source release-1.31.11 verified on GitHub (nginx/nginx) on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.31.11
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
  - statement: You need a proven, low-footprint reverse proxy or load balancer in front of existing HTTP services with precise upstream, caching, and header control.
    evidence_ids:
    - ev-002
  - statement: You terminate TLS and serve static assets at the edge of a self-hosted deployment where Caddy/Traefik automation is unwanted or unavailable.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want fully automatic HTTPS provisioning and zero-config site blocks; Caddy or Traefik remove that operational step.
    evidence_ids:
    - ev-002
  - statement: You need dynamic service discovery/xDS routing for a mesh; Envoy (or NGINX Plus/integrations) fits better than static upstream lists.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Extreme efficiency and configurability, at the cost of manual certificate management and a directive language you must learn and test (nginx -t) before reloads.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:caddy
  relation: alternative_to
  source_version_range: '>=1.31'
  target_version_range: null
  conditions: Caddy automates HTTPS by default; NGINX offers finer-grained, battle-tested proxy/upstream control with manual certificates.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:envoy
  relation: alternative_to
  source_version_range: '>=1.31'
  target_version_range: null
  conditions: Envoy is an API-gateway/service-mesh proxy with dynamic xDS configuration; NGINX is a general-purpose HTTP server and static reverse proxy.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=1.31'
  target_version_range: null
  conditions: The official nginx Docker image is the standard packaging for NGINX in container deployments.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - filesystem_read_write
  - privileged_ports_80_443
  trust_notes: Run workers unprivileged, terminate TLS with managed cert rotation, rate-limit and restrict admin locations, and validate config with nginx -t before every reload.
evidence:
- id: ev-001
  claim: NGINX open source release-1.31.11 is published on GitHub (nginx/nginx) under BSD-2-Clause.
  source_url: https://github.com/nginx/nginx
  source_tier: tier1_official_primary
  version_scope: 1.31.11
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official NGINX beginners guide covers server blocks, location matching, and proxy_pass basics.
  source_url: https://nginx.org/en/docs/beginners_guide.html
  source_tier: tier1_official_primary
  version_scope: 1.31.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official NGINX HTTP proxy module documentation covers proxying, headers, and upstream balancing.
  source_url: https://nginx.org/en/docs/http/ngx_http_proxy_module.html
  source_tier: tier1_official_primary
  version_scope: 1.31.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official NGINX documentation index covers core modules, directives, and configuration reference.
  source_url: https://nginx.org/en/docs/
  source_tier: tier1_official_primary
  version_scope: 1.31.x
  observed_at: '2026-12-11'
unknowns:
- NGINX Plus-only features (active health checks, API-driven config, commercial caching controls) are not in the open-source build verified here.
spec:
  interface: daemon
  install_methods:
  - apt_repository
  - yum_repository
  - docker_image
  - source_build
  - homebrew
  primary_workflows:
  - reverse_proxy
  - load_balancing
  - tls_termination
  - static_file_serving
  config_files:
  - nginx.conf
  - conf.d/*.conf
  - sites-enabled/*
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# NGINX

## Overview
NGINX Open Source is the event-driven HTTP server and reverse proxy that popularized the worker-process model: a small number of workers handle tens of thousands of concurrent connections without threads-per-request overhead. Its domain is `server`/`location` configuration with `proxy_pass` upstreams, load-balancing methods, caching, and TLS termination. The open-source build (BSD-2-Clause) is the ubiquity layer behind much of the web; F5's NGINX Plus adds active health checks and API management on the same codebase.

## When to use
- You need a proven, low-footprint reverse proxy or load balancer in front of existing HTTP services with precise upstream, caching, and header control.
- You terminate TLS and serve static assets at the edge of a self-hosted deployment where Caddy/Traefik automation is unwanted or unavailable.
- You front legacy HTTP backends and need rewrite, buffering, and rate-limiting behavior tuned in configuration.

## When to avoid
- You want fully automatic HTTPS provisioning and zero-config site blocks; Caddy or Traefik remove that operational step.
- You need dynamic service discovery/xDS routing for a mesh; Envoy (or NGINX Plus/integrations) fits better than static upstream lists.

## Installation and setup
Run the pinned official image, or install the matching release from the nginx.org packages:

```bash
docker run -d --name nginx -p 8080:80 -v ./conf.d:/etc/nginx/conf.d:ro nginx:1.31.11
```

## Configuration and usage
A minimal reverse-proxy server block with an upstream pool:

```nginx
upstream app {
    least_conn;
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    keepalive 32;
}
server {
    listen 443 ssl;
    server_name app.example.com;
    ssl_certificate     /etc/letsencrypt/live/app.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/app.example.com/privkey.pem;
    location / {
        proxy_pass http://app;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

## Limitations and trade-offs
- No built-in ACME: certificate issuance/renewal is external (certbot, cloud load balancer, or internal PKI), unlike Caddy.
- Configuration is static per reload: upstream membership changes need a reload or third-party dynamic modules.
- Open-source lacks active health checks and commercial support tooling available in NGINX Plus.

## Security and trust
- Test every change with `nginx -t` and reload gracefully (`nginx -s reload`); a bad config still reloads the old workers but a typo'd new file can break deploys.
- Restrict sensitive locations, add rate limiting (`limit_req_zone`) on auth/API paths, and keep workers running as the unprivileged `nginx` user.

## Version notes
`release-1.31.11` (2026-12-09) is the latest verified open-source mainline release as of 2026-12-11.
Mainline vs stable branches diverge: pin the exact package/image version in production and read the CHANGES file for security fixes before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NGINX open source release-1.31.11 is published on GitHub (nginx/nginx) under BSD-2-Clause. | github.com | 2026-12-11 |
| `ev-002` | Official NGINX beginners guide covers server blocks, location matching, and proxy_pass basics. | nginx.org | 2026-12-11 |
| `ev-003` | Official NGINX HTTP proxy module documentation covers proxying, headers, and upstream balancing. | nginx.org | 2026-12-11 |
| `ev-004` | Official NGINX documentation index covers core modules, directives, and configuration reference. | nginx.org | 2026-12-11 |

**Unknowns:** NGINX Plus-only features (active health checks, API-driven config, commercial caching controls) are not in the open-source build verified here.
