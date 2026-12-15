---
schema_version: "2.0.0"
id: "tech:openvpn"
record_revision: 2
kind: "developer_tool"
name: "OpenVPN"
aliases: []
summary: "Open-source TLS-based VPN daemon and client providing remote-access and site-to-site tunnels over UDP/TCP with certificate, username/password, or token authentication."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "security", "gpl"]
maintainer:
  name: "OpenVPN Inc."
  type: "company"
  url: "https://openvpn.net/"
external_ids:
  github_repo: "OpenVPN/openvpn"
links:
  official_site: "https://openvpn.net/"
  documentation: "https://openvpn.net/community-resources/"
  repository: "https://github.com/OpenVPN/openvpn"
  changelog: "https://github.com/OpenVPN/openvpn/releases"
  pricing: null
  security_advisories: "https://github.com/OpenVPN/openvpn/security/advisories"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPLv2 open-source daemon/client free to self-host; OpenVPN Access Server and CloudConnexa are separate commercial products."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "android", "ios"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Upstream COPYING states OpenVPN is distributed under GPLv2 (observed GPL-2.0-only for the daemon code, with an OpenSSL linking exception)."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.7.10"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2023-08-23"
fit:
  use_when:
    - statement: "You need a self-hosted TLS VPN for road-warrior remote access or site-to-site tunnels with certificate-based authentication."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want kernel-level simplicity/performance or zero-config mesh networking, where WireGuard-based tools fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Flexible TLS auth and TCP/UDP tunnel modes on every OS, traded against PKI operations (EasyRSA/manual CA) and tun/tcp head-of-line quirks."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:wireguard"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "TLS/PKI VPN alternative to WireGuard's simpler, faster, kernel-native public-key tunnel model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:tailscale"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-operated, single-server VPN alternative to Tailscale's WireGuard mesh with hosted coordination."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openssl"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenVPN builds use the OpenSSL library for encryption, with mbed TLS as the documented alternative."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "ca_private_key_custody", "tun_device_access"]
  trust_notes: "The VPN server's CA key mints trusted clients: keep it offline/protected, prefer tls-crypt and modern ciphers, and revoke client certs promptly on device loss."
evidence:
  - id: "ev-001"
    claim: "The OpenVPN COPYING file states OpenVPN is distributed under GPL license version 2, with an OpenSSL linking exception."
    source_url: "https://github.com/OpenVPN/openvpn/blob/master/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenVPN community resources cover server/client configuration, PKI/EasyRSA setup, and tunnel topologies."
    source_url: "https://openvpn.net/community-resources/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official OpenVPN/openvpn release v2.7.10 confirms latest stable version 2.7.10."
    source_url: "https://github.com/OpenVPN/openvpn/releases/tag/v2.7.10"
    source_tier: "tier1_official_primary"
    version_scope: "2.7.10"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official OpenVPN/openvpn releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/OpenVPN/openvpn/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official OpenVPN INSTALL file lists the OpenSSL library, version 1.1.1 or higher, as necessary for encryption when building OpenVPN."
    source_url: "https://raw.githubusercontent.com/OpenVPN/openvpn/master/INSTALL"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable OpenVPN 2.x release number is not pinned here; check OpenVPN/openvpn releases before pinning server/client versions."
spec:
  interface: "daemon"
  install_methods: ["OS package manager (openvpn)", "source build", "commercial Access Server (separate product)"]
  primary_workflows: ["TLS client-server remote access", "site-to-site tunnelling", "PKI client certificate management", "road-warrior access with pushed routes/DNS"]
  config_files: ["server.conf", "client.conf", "EasyRSA PKI directory"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# OpenVPN

## Overview
OpenVPN is the GPLv2 open-source VPN daemon and client (recorded GPL-2.0-only from the upstream `COPYING`, which grants an OpenSSL linking exception): a TLS-authenticated tunnel over UDP or TCP carrying IP traffic (`tun`) or Ethernet (`tap`) between server and clients. Authentication combines certificates (PKI via EasyRSA or your CA) with optional username/password or token auth, and servers push routes/DNS to clients. The commercial Access Server/CloudConnexa products are separate from this daemon.

## When to use
- You need a self-hosted TLS VPN for road-warrior remote access or site-to-site tunnels with certificate-based authentication.

## When to avoid
- You want kernel-level simplicity/performance or zero-config mesh networking, where WireGuard-based tools fit better.

## Installation and setup
Install the daemon and EasyRSA, generate a CA/server/client PKI, and open the tunnel port on the host firewall:

```bash
sudo apt-get install -y openvpn easy-rsa
sudo systemctl enable --now openvpn@server
sudo ufw allow 1194/udp
```

## Configuration and usage
A minimal UDP `tun` server with certificate auth and pushed DNS/routes (confirm cipher/auth settings against current community guidance):

```conf
port 1194
proto udp
dev tun
ca ca.crt
cert server.crt
key server.key
tls-crypt ta.key
cipher AES-256-GCM
server 10.8.0.0 255.255.255.0
push "redirect-gateway def1 bypass-dhcp"
```

## Limitations and trade-offs
- PKI lifecycle (issue/rotate/revoke client certs) is manual operational work with Apache-2.0-style simplicity nowhere in sight.
- TCP mode avoids UDP blocking but suffers TCP-over-TCP meltdown; prefer UDP where networks allow it.

## Security and trust
- Protect the CA private key offline; compromise forges trusted clients for every server sharing that CA.
- Enable `tls-crypt`, modern AEAD ciphers, and per-client cert revocation; audit connected clients like production access grants.

## Version notes
- OpenVPN follows semver on the 2.x line; the exact latest stable release is not pinned — check GitHub releases and keep server/client pairs compatible.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The OpenVPN COPYING file states OpenVPN is distributed under GPL license version 2, with an OpenSSL linking exception. | github.com | 2026-12-11 |
| `ev-002` | Official OpenVPN community resources cover server/client configuration, PKI/EasyRSA setup, and tunnel topologies. | openvpn.net | 2026-12-11 |

**Unknowns:** Latest stable OpenVPN 2.x release number is not pinned here; check OpenVPN/openvpn releases before pinning server/client versions.
