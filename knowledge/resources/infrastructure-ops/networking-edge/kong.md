---
schema_version: "2.0.0"
id: "tech:kong"
record_revision: 1
kind: "developer_tool"
name: "Kong Gateway"
aliases: ["Kong"]
summary: "Cloud-native API gateway built on NGINX/OpenResty for routing, authentication, rate limiting, and plugins, deployable via Docker, Kubernetes, or Kong Konnect."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "reverse-proxy", "api-first", "extensible", "kubernetes"]
maintainer:
  name: "Kong Inc."
  type: "company"
  url: "https://konghq.com"
external_ids:
  github_repo: "Kong/kong"
links:
  official_site: "https://konghq.com/gateway/"
  documentation: "https://docs.konghq.com/gateway/latest/"
  repository: "https://github.com/Kong/kong"
  changelog: "https://github.com/Kong/kong/releases"
  pricing: "https://konghq.com/pricing/"
  security_advisories: "https://github.com/Kong/kong/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Kong Gateway is free to self-host; Kong Konnect and Enterprise features are commercial."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Lua", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Distinguish Apache-2.0 Kong Gateway (this entry) from Kong Enterprise/Konnect commercial offerings."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.9.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-06-05'
    - major: '1'
      status: eol
      released_at: '2018-12-19'
      snapshot_path: "knowledge/versions/tech-kong/1.md"
      migration_url: "https://api.github.com/repos/Kong/kong/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2020-02-27'
      snapshot_path: "knowledge/versions/tech-kong/2.md"
      migration_url: "https://endoflife.date/api/v1/products/kong-gateway/releases/2.8"
      eol_at: '2024-06-24'
    - major: '3'
      status: current
      released_at: '2022-09-12'
fit:
  use_when:
    - statement: "You need an API gateway with declarative routing, consumer/auth plugins, rate limiting, and an Admin API or DB-less config."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a simple reverse proxy with automatic TLS (see Caddy/Traefik), or bare-metal Layer-4 load balancing throughput."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich plugin/API-management surface on NGINX, traded against Lua/plugin complexity and Enterprise feature boundaries."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:nginx"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kong runs on NGINX/OpenResty internally; its data plane inherits NGINX request handling."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kong Gateway deploys on Kubernetes via Helm or the Kubernetes Ingress Controller (KIC)."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "admin_api_access", "outbound_network"]
  trust_notes: "The Kong Admin API can reconfigure production routing: bind it to localhost/private networks only, authenticate consumers per route, and review plugin code as privileged code."
evidence:
  - id: "ev-001"
    claim: "The Kong/kong repository publishes Kong Gateway under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/Kong/kong"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Kong Gateway documentation covers services/routes/consumers, plugins, DB-less declarative config, Admin API, and Kubernetes deployment."
    source_url: "https://docs.konghq.com/gateway/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms Kong/kong latest stable version 3.9.5 (accessed 2026-12-12)."
    source_url: https://github.com/Kong/kong/releases/tag/3.9.5
    source_tier: tier2_registry_advisory
    version_scope: "3.9.5"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kong: versions.tracked_majors (source: https://github.com/Kong/kong/releases).'
    source_url: https://github.com/Kong/kong/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/kong-gateway/releases/2.8). endoflife.date product ''kong-gateway'' (https://endoflife.date/api/v1/products/kong-gateway), latest cycle…'
    source_url: https://endoflife.date/api/v1/products/kong-gateway/releases/2.8
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/Kong/kong/releases?per_page=100&page=1). github releases Kong/kong: major 0 last tag 0.15.0 published 2018-12-19; major 2 first tag 2.0.2 publi…'
    source_url: https://api.github.com/repos/Kong/kong/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable Kong Gateway release number is not pinned in this entry; check Kong/kong releases before pinning."
spec:
  interface: "daemon"
  install_methods: ["Docker image kong/kong", "Helm chart", "Konnect cloud control plane"]
  primary_workflows: ["API routing (services/routes)", "plugin policy (auth/rate limiting)", "declarative DB-less configuration", "consumer management"]
  config_files: ["kong.yaml (DB-less)", "kong.conf"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Kong Gateway

## Overview
Kong Gateway is an Apache-2.0 API gateway built on NGINX/OpenResty: `Services` and `Routes` map public paths to upstream APIs, `Consumers` authenticate via plugins (keys, JWT, OAuth2, and more), and policies such as rate limiting attach at service/route/consumer scope. Configuration is managed via the Admin API, a database, DB-less declarative files, or Kubernetes CRDs/Ingress.

## When to use
- You need an API gateway with declarative routing, consumer/auth plugins, rate limiting, and an Admin API or DB-less config.

## When to avoid
- You only need a simple reverse proxy with automatic TLS (see Caddy/Traefik), or bare-metal Layer-4 load balancing throughput.

## Installation and setup
For evaluation, run DB-less mode with a declarative file mounted; production deployments use Helm/Konnect with pinned versions:

```bash
docker run -d --name kong \
  -e KONG_DATABASE=off -e KONG_DECLARATIVE_CONFIG=/kong/kong.yml \
  -v "$PWD/kong.yml:/kong/kong.yml" \
  -p 8000:8000 -p 8001:8001 kong/kong:latest
```

## Configuration and usage
DB-less files declare services, routes, and plugins version-by-version in Git:

```yaml
_format_version: "3.0"
services:
  - name: orders
    url: http://orders.internal:8080
    routes:
      - name: orders-api
        paths: [/orders]
    plugins:
      - name: rate-limiting
        config: {minute: 100}
```

## Limitations and trade-offs
- Plugin behaviour and Enterprise-only features fragment what "Kong" means; confirm each feature is in the Apache-2.0 build.
- Lua/OpenResty debugging and plugin supply-chain vetting are specialised operational skills.

## Security and trust
- Never expose the Admin API (port 8001 relative) publicly; it can rewrite routing and attach credential plugins.
- Review third-party plugins like production code — they execute on every request with consumer secrets.

## Version notes
- Kong Gateway follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Kong/kong repository publishes Kong Gateway under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Kong Gateway documentation covers services/routes/consumers, plugins, DB-less declarative config, Admin API, and Kubernetes deployment. | docs.konghq.com | 2026-12-11 |

**Unknowns:** Latest stable Kong Gateway release number is not pinned in this entry; check Kong/kong releases before pinning.
