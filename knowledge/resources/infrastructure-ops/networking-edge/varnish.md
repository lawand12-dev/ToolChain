---
schema_version: "2.0.0"
id: "tech:varnish"
record_revision: 2
kind: "developer_tool"
name: "Varnish Cache"
aliases: []
summary: "High-performance HTTP reverse-proxy cache accelerating web backends with VCL-defined routing, caching, and edge logic, VMOD extensions, and hit-ratio/memory tuning in front of origin servers."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "reverse-proxy", "caching", "performance", "self-hosted"]
maintainer:
  name: "Varnish Software / contributors"
  type: "community"
  url: "https://varnish-cache.org"
external_ids:
  github_repo: "varnishcache/varnish"
links:
  official_site: "https://varnish-cache.org"
  documentation: "https://varnish-cache.org/docs/"
  repository: "https://github.com/varnishcache/varnish"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-2-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-2-Clause open-source cache free to run; Varnish Enterprise/support and origin infrastructure are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "BSD-2-Clause upstream; Varnish releases follow numbered trains and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 9.1.0
  lts: null
  tracked_majors:
    - major: "9"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "A dynamic web origin is cacheable enough that a dedicated VCL-programmable HTTP cache in front will raise hit ratio and shield the origin — and you can operate VCL/cache policy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Traffic is mostly uncacheable/private, you need a general TLS-terminating application gateway, or a CDN edge already solves the caching problem closer to users."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Extreme HTTP-cache throughput and programmable VCL edge behaviour, traded against Varnish-only caching semantics, memory sizing, and purge/surrogate design."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:nginx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dedicated HTTP-cache alternative to nginx proxy_cache when hit ratio, VCL programmability, and origin shielding outweigh nginx's general gateway/TLS role."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:haproxy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Cache-centric reverse-proxy alternative to HAProxy L7 load balancing when HTTP response caching, not connection routing, is the bottleneck."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:memcached"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both cache data to reduce backend load; Varnish caches HTTP responses at the edge while Memcached stores key-value objects in memory."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_service", "cache_storage_access", "backend_access", "vcl_deployment_rights"]
  trust_notes: "VCL is code on the request path and cache keys decide what users see: review VCL/VMODs in Git, restrict purge/ACLMGT endpoints, and never cache private responses by accident."
evidence:
  - id: "ev-001"
    claim: "The varnishcache/varnish repository LICENSE is the BSD 2-Clause License text."
    source_url: "https://github.com/varnishcache/varnish/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Varnish Cache documentation covers VCL, caching/purging (ban), backends/directors, VMODs, parameters, varnishstat/varnishlog tooling, and operations."
    source_url: "https://varnish-cache.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Varnish releases page lists Varnish 9.1.0 (LTS) dated 2026-09-23."
    source_url: "https://varnish-cache.org/releases/"
    source_tier: "tier1_official_primary"
    version_scope: "9.1.0"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Varnish release and Enterprise/open-source feature split are not pinned here; check varnishcache/varnish releases and official docs before upgrading."
spec:
  interface: "daemon"
  install_methods: ["OS packages (deb/rpm)", "source builds", "Docker images", "official repository packages"]
  primary_workflows: ["serve/cache HTTP responses per VCL policy", "route to backend directors/health pools", "purge/ban stale objects", "instrument with varnishstat/varnishlog/varnishtop"]
  config_files: ["default.vcl", "varnishd parameters (-p)", "/etc/varnish/*.vcl"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Varnish Cache

## Overview
Varnish Cache is the BSD-2-Clause high-performance HTTP reverse-proxy cache: requests hit varnishd first, and only misses go to backends (directors) per a VCL program defining routing, caching lifetimes, headers, and edge behaviour (with VMOD extensions). It accelerates cacheable web properties by absorbing repeat/dynamic-but-cacheable load and shielding origins, rather than acting as a general TLS/application gateway.

## When to use
- A dynamic web origin is cacheable enough that a dedicated VCL-programmable HTTP cache in front will raise hit ratio and shield the origin — and you can operate VCL/cache policy.

## When to avoid
- Traffic is mostly uncacheable/private, you need a general TLS-terminating application gateway, or a CDN edge already solves the caching problem closer to users.

## Installation and setup
Install varnishd from distro/official packages, point `default.vcl`'s backend at your origin, start it, and check hit statistics:

```bash
sudo apt-get install varnish # Debian/Ubuntu example; verify package source in official docs
sudo systemctl restart varnish
varnishstat -1 | head -20 # verify current tool flags in official docs
```

## Configuration and usage
VCL decides backend, cacheability, and TTL per request/response; keep private/cookie-bearing responses out unless you deliberately model them:

```vcl
vcl 4.1;
backend default {
    .host = "127.0.0.1";
    .port = "8080";
}
sub vcl_recv { set req.backend_hint = default; }
sub vcl_backend_response {
    if (std.healthy(req.backend_hint) && beresp.ttl > 0s) { set beresp.ttl = 60s; }
}
```

## Limitations and trade-offs
- Cache hit ratio is a design project: cookies, personalisation, and purge/ban keys determine whether Varnish helps or serves stale/wrong content.
- Memory/file storage sizing and VMOD/VCL complexity are operational costs; a CDN may deliver the same win with less origin-side machinery.

## Security and trust
- Treat VCL/VMOD deployment as production code deploy: peer review, syntax-check (`varnishd -C`), and staged reloads only.
- Lock down purge/ban and management interfaces, vary cache keys by auth/tenant where needed, and default to not caching authenticated/private responses.

## Version notes
- Varnish releases follow numbered trains; the exact latest stable release is not pinned — check GitHub releases/package repos and pin varnishd plus VMOD versions per environment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The varnishcache/varnish repository LICENSE is the BSD 2-Clause License text. | github.com | 2026-12-11 |
| `ev-002` | Official Varnish Cache documentation covers VCL, caching/purging (ban), backends/directors, VMODs, parameters, varnishstat/varnishlog tooling, and operations. | varnish-cache.org | 2026-12-11 |

**Unknowns:** Latest stable Varnish release and Enterprise/open-source feature split are not pinned here; check varnishcache/varnish releases and official docs before upgrading.
