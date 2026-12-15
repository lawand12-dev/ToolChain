---
schema_version: "2.0.0"
id: "tech:frp"
record_revision: 2
kind: "developer_tool"
name: "FRP"
aliases: ["Fast Reverse Proxy"]
summary: "High-performance reverse proxy (frps/frpc) exposing local TCP, UDP, HTTP, and HTTPS services through NATs/firewalls to a public server with TLS, authentication, and bandwidth controls."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "reverse-proxy", "cli-first"]
maintainer:
  name: "FRP contributors (fatedier)"
  type: "community"
  url: "https://github.com/fatedier/frp"
external_ids:
  github_repo: "fatedier/frp"
links:
  official_site: "https://gofrp.org/"
  documentation: "https://gofrp.org/docs/"
  repository: "https://github.com/fatedier/frp"
  changelog: "https://github.com/fatedier/frp/releases"
  pricing: null
  security_advisories: "https://github.com/fatedier/frp/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source binaries free to self-host; the public frps host and bandwidth are separate infrastructure costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream maintained by fatedier and contributors; server (frps) and client (frpc) versions should match per deployment."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.72.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-02-29"
fit:
  use_when:
    - statement: "A service sits behind NAT/a home firewall and must be reachable publicly: run frpc beside it and frps on a public host to tunnel TCP/UDP/HTTP(S)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a multi-device mesh VPN/identity network (use WireGuard/Tailscale-class tools) or a full API gateway with routing/policy features."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple, powerful NAT traversal for individual services, traded against running/securing a public proxy that anyone can attempt to reach."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:nginx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "NAT-traversal reverse-proxy alternative to exposing services directly with NGINX when the service has no public address."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openvpn"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Per-service tunnel exposure through NAT/firewalls as an alternative to bringing a whole OpenVPN server to reach private hosts."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openssh"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FRP README documents accessing a LAN computer via SSH, exposing SSH services through frp proxies."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "outbound_network", "shared_token"]
  trust_notes: "frps is a public entry point into private services: require auth tokens/TLS where possible, allow-list proxies/ports, and never expose admin/dangerous services through it."
evidence:
  - id: "ev-001"
    claim: "The fatedier/frp repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/fatedier/frp/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official FRP documentation covers frps/frpc configuration, TCP/UDP/HTTP(S)/STCP proxies, TLS, authentication, and dashboards."
    source_url: "https://gofrp.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official fatedier/frp release v0.72.1 confirms version 0.72.1 exists as a published GitHub release."
    source_url: "https://github.com/fatedier/frp/releases/tag/v0.72.1"
    source_tier: "tier1_official_primary"
    version_scope: "0.72.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official fatedier/frp releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/fatedier/frp/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official FRP README includes a section on accessing a computer in a LAN network via SSH by exposing the SSH service through frp."
    source_url: "https://raw.githubusercontent.com/fatedier/frp/dev/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable FRP release number is not pinned here; check fatedier/frp releases before pinning frps/frpc binaries."
spec:
  interface: "daemon"
  install_methods: ["release binaries (frps/frpc)", "Docker images", "package managers"]
  primary_workflows: ["expose local services through NAT", "HTTP/HTTPS virtual-host proxying", "TCP/UDP port forwarding", "secret (STCP) visitor proxies"]
  config_files: ["frps.toml", "frpc.toml"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# FRP

## Overview
FRP is the Apache-2.0 Fast Reverse Proxy: `frps` runs on a public host and `frpc` runs beside the private service;
frpc dials out to frps and registers TCP/UDP/HTTP/HTTPS (plus encrypted STCP/XTCP) proxies, so services behind NATs
and firewalls become reachable at a public address/port without inbound rules on the LAN.

## When to use
- A service sits behind NAT/a home firewall and must be reachable publicly: run frpc beside it and frps on a public host to tunnel TCP/UDP/HTTP(S).

## When to avoid
- You need a multi-device mesh VPN/identity network (use WireGuard/Tailscale-class tools) or a full API gateway with routing/policy features.

## Installation and setup
Run frps on the public host and frpc next to the service, with matching auth token and a proxy definition:

```bash
./frps -c frps.toml
./frpc -c frpc.toml
```

## Configuration and usage
Server config binds a port/token; client config maps a local service to a remote port:

```toml
# frps.toml
bindPort = 7000
auth.token = "<shared-secret>"
# frpc.toml
serverAddr = "frps.example.org"
serverPort = 7000
auth.token = "<shared-secret>"
[[proxies]]
name = "ssh"
type = "tcp"
localIP = "127.0.0.1"
localPort = 22
remotePort = 6000
```

## Limitations and trade-offs
- A public frps is an attack surface and bandwidth bottleneck; it forwards traffic but does not replace app-layer auth/TLS hardening.
- Per-service tunnelling is not a mesh/identity VPN: device-to-device policy, DNS, and client management are out of scope.

## Security and trust
- Use a strong shared token (and TLS where configured), disable/protect the frps dashboard, and bind only intended remote ports.
- Anything exposed through frp is internet-reachable: put SSH keys/MFA and app auth in front, and monitor frps logs.

## Version notes
- FRP follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning frps/frpc binaries.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The fatedier/frp repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official FRP documentation covers frps/frpc configuration, TCP/UDP/HTTP(S)/STCP proxies, TLS, authentication, and dashboards. | gofrp.org | 2026-12-11 |

**Unknowns:** Latest stable FRP release number is not pinned here; check fatedier/frp releases before pinning frps/frpc binaries.
