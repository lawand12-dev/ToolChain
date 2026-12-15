---
schema_version: "2.0.0"
id: "tech:squid"
record_revision: 2
kind: "developer_tool"
name: "Squid"
aliases: []
summary: "Full-featured forward (and reverse) caching proxy handling HTTP/HTTPS filtering, access control, caching, and logging for client networks, with ACLs, authentication, and upstream/parent hierarchies."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "reverse-proxy", "caching", "security", "self-hosted", "gpl"]
maintainer:
  name: "Squid contributors"
  type: "community"
  url: "https://www.squid-cache.org"
external_ids:
  github_repo: "squid-cache/squid"
links:
  official_site: "https://www.squid-cache.org"
  documentation: "https://wiki.squid-cache.org/"
  repository: "https://github.com/squid-cache/squid"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source proxy free to run; servers, filtering feeds, and support are separate costs."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-source upstream releasing numbered trains; exact license variant (only/or-later) is not pinned here — check official source headers before redistributing."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '7.8'
  lts: null
  tracked_majors:
  - major: "7"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "A client network needs a forward proxy with HTTP/HTTPS CONNECT control, domain/URL ACL filtering, authentication, caching, and detailed access logging you operate yourself."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a modern API gateway/reverse proxy, a managed secure-web-gateway SaaS, or simple transparent caching already provided by your CDN/edge."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep, battle-tested forward-proxy control and inspection hooks, traded against squid.conf ACL complexity, TLS-interception risk, and open-relay-grade misconfiguration danger."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:nginx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Forward-proxy alternative to nginx: Squid mediates client egress/filtering/caching where nginx typically serves as origin-side reverse proxy/TLS terminator."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:haproxy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Forward-proxy alternative to HAProxy L7 routing when the job is client-side filtering, CONNECT policy, authentication, and caching rather than backend load balancing."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:envoy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are network proxies; Squid focuses on forward-proxy caching and filtering while Envoy focuses on service-mesh and API gateway proxying."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_service", "outbound_network", "cache_storage_access", "auth_backend_access"]
  trust_notes: "A misconfigured Squid is an open relay and TLS interception point: default-deny ACLs, restrict admin/cachemgr and manager access, protect TLS bump CA keys, and patch parser advisories promptly."
evidence:
  - id: "ev-001"
    claim: "Official Squid site describes Squid as a full-featured caching proxy for HTTP, HTTPS, FTP and more; exact SPDX license variant is not asserted here."
    source_url: "https://www.squid-cache.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Squid wiki/documentation covers forward/reverse proxying, ACLs and http_access policy, CONNECT/TLS handling, authentication, cache hierarchy, and logging/configuration."
    source_url: "https://wiki.squid-cache.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official squid-cache/squid COPYING file contains the GNU General Public License version 2 text."
    source_url: "https://raw.githubusercontent.com/squid-cache/squid/HEAD/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official squid-cache/squid release SQUID_7_8 confirms Squid version 7.8."
    source_url: "https://github.com/squid-cache/squid/releases/tag/SQUID_7_8"
    source_tier: "tier1_official_primary"
    version_scope: "7.8"
    observed_at: "2026-12-15"
unknowns:
  - "Exact SPDX license expression and latest Squid release are not pinned here; check official source/licence files and release notes before redistribution or upgrades."
spec:
  interface: "daemon"
  install_methods: ["OS package managers (apt/dnf)", "source builds", "Docker images"]
  primary_workflows: ["forward-proxy client HTTP/HTTPS with ACL filtering", "authenticate users and enforce http_access policy", "cache/share responses across clients", "log and audit egress requests"]
  config_files: ["squid.conf", "ACL/external helper configuration"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Squid

## Overview
Squid is the long-running open-source caching proxy: primarily a forward proxy enforcing ACL-based access control, authentication, filtering, and logging for HTTP/HTTPS (CONNECT) egress, with optional reverse-proxy/acceleration mode, caching, and parent/upstream hierarchies. Organisations run it to mediate and audit client internet access in ways a reverse proxy or load balancer does not.

## When to use
- A client network needs a forward proxy with HTTP/HTTPS CONNECT control, domain/URL ACL filtering, authentication, caching, and detailed access logging you operate yourself.

## When to avoid
- You need a modern API gateway/reverse proxy, a managed secure-web-gateway SaaS, or simple transparent caching already provided by your CDN/edge.

## Installation and setup
Install Squid from distro packages/source per official docs, write a default-deny `squid.conf`, validate it, then start the service and test from a client:

```bash
sudo apt-get install squid # Debian/Ubuntu example; verify package names per distro/docs
sudo squid -f /etc/squid/squid.conf -k parse
sudo systemctl restart squid
```

## Configuration and usage
Policy lives in ACLs plus ordered `http_access` rules; end with an explicit deny so typos fail closed:

```conf
acl allowed_domains dstdomain .example.com .ubuntu.com
acl clients src 10.0.0.0/8
http_access allow clients allowed_domains
http_access deny all # default-deny; verify current directive syntax in official docs
http_port 3128
```

## Limitations and trade-offs
- `squid.conf` ACL/helper/auth complexity grows quickly, and order-dependent allow/deny rules are easy to get dangerously wrong.
- TLS interception (`ssl_bump`) breaks pinning and concentrates risk in a CA key; without it, HTTPS filtering is mostly CONNECT/domain-level.

## Security and trust
- Never expose an unrestricted Squid to untrusted networks: bind deliberately, authenticate/ACL all use, and disable open manager/cachemgr access.
- Patch Squid advisories promptly — it parses hostile traffic on both sides — and protect any TLS-bump CA and auth-backend credentials like root secrets.

## Version notes
- Squid releases follow numbered trains (e.g. major.minor.patch); the exact latest stable release and license expression are not pinned — check official docs/releases before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Squid site describes Squid as a full-featured caching proxy for HTTP, HTTPS, FTP and more; exact SPDX license variant is not asserted here. | squid-cache.org | 2026-12-11 |
| `ev-002` | Official Squid wiki/documentation covers forward/reverse proxying, ACLs and http_access policy, CONNECT/TLS handling, authentication, cache hierarchy, and logging/configuration. | wiki.squid-cache.org | 2026-12-11 |

**Unknowns:** Exact SPDX license expression and latest Squid release are not pinned here; check official source/licence files and release notes before redistribution or upgrades.
