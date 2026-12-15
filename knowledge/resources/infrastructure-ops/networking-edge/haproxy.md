---
schema_version: "2.0.0"
id: "tech:haproxy"
record_revision: 2
kind: "developer_tool"
name: "HAProxy"
aliases: []
summary: "High-performance Layer 4/7 load balancer and reverse proxy written in C, forwarding requests with TLS termination, ACL-based routing, stick tables, and health checks."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "reverse-proxy", "performance", "security"]
maintainer:
  name: "HAProxy community / HAProxy Technologies"
  type: "company"
  url: "https://www.haproxy.org"
external_ids:
  github_repo: "haproxy/haproxy"
links:
  official_site: "https://www.haproxy.org"
  documentation: "https://docs.haproxy.org/"
  repository: "https://github.com/haproxy/haproxy"
  changelog: "https://github.com/haproxy/haproxy/releases"
  pricing: null
  security_advisories: "https://github.com/haproxy/haproxy/security/advisories"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only open-source proxy is free to self-host; HAProxy Enterprise/A-One commercial offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "The free Community Edition (GPL-2.0) is recorded here; HAProxy Technologies' Enterprise distribution is a separate commercial product."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.5.0"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need a proven, extremely fast Layer-4/7 load balancer with fine-grained ACLs, TLS handling, and rich metrics in one C binary."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want automatic HTTPS and zero-config service discovery out of the box, or GPL-2.0 terms are unacceptable to your policy."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature performance and control with a single flat config file, traded against manual certificate/service wiring and GPL-2.0 obligations."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:nginx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Load-balancer-first alternative to NGINX: HAProxy specialises in L4/L7 balancing, ACL routing, and health-checked backends."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:envoy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Simpler static-config alternative to Envoy: HAProxy lacks xDS/service-mesh control planes in favour of one daemon."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:traefik"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Layer 7 proxies and load balancers, with HAProxy specialising in high-performance balancing and Traefik emphasising service discovery configuration."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "tls_certificate_access", "outbound_network"]
  trust_notes: "HAProxy terminates TLS and sees all traffic: protect private keys, restrict the stats socket/UI, and validate haproxy.cfg in CI before reloads."
evidence:
  - id: "ev-001"
    claim: "The haproxy/haproxy repository publishes HAProxy under the GPL-2.0-only license on GitHub."
    source_url: "https://github.com/haproxy/haproxy"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official HAProxy documentation covers configuration, load-balancing algorithms, ACLs, TLS, backends, health checks, and management."
    source_url: "https://docs.haproxy.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 3.5.0 confirmed via Official HAProxy homepage Latest versions table: newest stable branch 3.5, latest version 3.5.0 (3.6-dev0 is dev). (accessed 2026-12-12)."
    source_url: https://www.haproxy.org/
    source_tier: tier1_official_primary
    version_scope: "3.5.0"
    observed_at: '2026-12-12'
unknowns:
  - "Latest stable HAProxy release (and which branch is LTS) is not pinned in this entry; check haproxy.org/GitHub releases before pinning."
spec:
  interface: "daemon"
  install_methods: ["OS packages (apt/yum)", "Docker image haproxy", "source build"]
  primary_workflows: ["load balancing and health checks", "TLS termination", "ACL-based routing", "stats and metrics exposure"]
  config_files: ["haproxy.cfg"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# HAProxy

## Overview
HAProxy is a GPL-2.0 C daemon providing Layer-4 and Layer-7 load balancing and reverse proxying: frontends accept traffic, ACLs route it, backends health-check pools of servers, and stick tables track per-client state. TLS termination/offload, HTTP/2, and one of the richest metrics surfaces in the proxy category come from a single `haproxy.cfg`.

## When to use
- You need a proven, extremely fast Layer-4/7 load balancer with fine-grained ACLs, TLS handling, and rich metrics in one C binary.

## When to avoid
- You want automatic HTTPS and zero-config service discovery out of the box, or GPL-2.0 terms are unacceptable to your policy.

## Installation and setup
Install from your OS vendor (prefer current HAProxy release packages over stale distro builds) or run the official image:

```bash
apt-get install -y haproxy
haproxy -v
haproxy -f haproxy.cfg -tc
```

## Configuration and usage
Validate config before every reload; a minimal frontend/backend with health checks:

```haproxy
frontend http-in
  bind *:80
  default_backend app

backend app
  balance roundrobin
  option httpchk
  server app1 10.0.0.11:8080 check
  server app2 10.0.0.12:8080 check
```

## Limitations and trade-offs
- Certificates, service discovery, and reload orchestration are do-it-yourself compared with Caddy/Traefik automation.
- The flat config merges split across files need naming discipline in larger deployments.

## Security and trust
- Restrict the runtime API/stats socket to operators only; it can drain servers and change weights live.
- Keep TLS keys readable only by the haproxy user and renew them through your normal certificate pipeline.

## Version notes
- HAProxy ships feature and LTS branches; the exact latest stable release is not pinned in this entry — check haproxy.org downloads.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The haproxy/haproxy repository publishes HAProxy under the GPL-2.0-only license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official HAProxy documentation covers configuration, load-balancing algorithms, ACLs, TLS, backends, health checks, and management. | docs.haproxy.org | 2026-12-11 |

**Unknowns:** Latest stable HAProxy release (and which branch is LTS) is not pinned in this entry; check haproxy.org/GitHub releases before pinning.
