---
schema_version: "2.0.0"
id: "tech:wireguard"
record_revision: 2
kind: "developer_tool"
name: "WireGuard"
aliases: []
summary: "Modern VPN protocol and kernel/userspace implementations using Noise-based cryptography, simple key-and-peer configuration, and fast handshakes for encrypted tunnels."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "security", "systems-programming", "cross-platform"]
maintainer:
  name: "Jason Donenfeld"
  type: "individual"
  url: "https://www.zx2c4.com"
links:
  official_site: "https://www.wireguard.com"
  documentation: "https://www.wireguard.com/quickstart/"
  repository: "https://git.zx2c4.com/wireguard-tools"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only open-source protocol implementations; servers and bandwidth are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android", "cloud"]
languages: ["C", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "WireGuard is in the Linux kernel mainline; wireguard-go and platform apps are the userspace implementations. Recorded as developer_tool per catalog brief."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "rolling"
  latest_stable: "1.0.20260223"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need a simple, fast, modern site-to-site or remote-access VPN with static keys and minimal configuration surface."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need identity-aware coordination, dynamic policy, or NAT-traversal orchestration — that layer is Tailscale/headscale territory."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny auditable protocol and excellent performance, traded against manual key/peer provisioning at any scale."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:tailscale"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tailscale builds its overlay tunnels on the WireGuard protocol while adding coordination, ACLs, and identity."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:headscale"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Headscale coordinates a Tailscale-compatible mesh whose tunnels are built on the WireGuard protocol."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openvpn"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide encrypted VPN tunnels; WireGuard uses a small Noise-based design with static keys, OpenVPN uses a TLS-based client and server configuration."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener (UDP)", "private_key_storage", "root_or_network_admin"]
  trust_notes: "Private keys are the network's identity: generate them offline per peer, restrict config file permissions to root, and rotate peers by removing their public keys."
evidence:
  - id: "ev-001"
    claim: "Official WireGuard site presents the WireGuard protocol and implementations (kernel and wireguard-go) as GPL-2.0-licensed open source."
    source_url: "https://www.wireguard.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official WireGuard quick-start documentation covers wg/wg-quick interfaces, key generation, peer configuration, and AllowedIPs routing."
    source_url: "https://www.wireguard.com/quickstart/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 1.0.20260223 confirmed via Newest tag (v1.0.20260223) in the official wireguard-tools repo on git.zx2c4.com (author's site); the kernel component has been in-tree upstream since 5.6 with no unified newer release. (accessed 2026-12-12)."
    source_url: https://git.zx2c4.com/wireguard-tools/tag/?h=v1.0.20260223
    source_tier: tier1_official_primary
    version_scope: "1.0.20260223"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest WireGuard kernel/tools release numbers are not pinned in this partially verified entry; check wireguard.com and your distro packages."
spec:
  interface: "cli"
  install_methods: ["apt install wireguard (wireguard-tools + kernel module)", "wireguard-go userspace build", "platform apps (macOS/Windows/iOS/Android)"]
  primary_workflows: ["site-to-site tunnel", "remote-access VPN", "key and peer configuration (wg)", "configuration with wg-quick"]
  config_files: ["/etc/wireguard/<interface>.conf"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# WireGuard

## Overview
WireGuard is a modern VPN protocol (and in-kernel Linux implementation) designed for simplicity: Noise-based `Curve25519`/`ChaCha20-Poly1305` cryptography, static public-key peer identities, `AllowedIPs` cryptokey routing, and a handful of configuration knobs. `wg` manages interfaces at runtime; `wg-quick` applies full config files like `/etc/wireguard/wg0.conf`.

## When to use
- You need a simple, fast, modern site-to-site or remote-access VPN with static keys and minimal configuration surface.

## When to avoid
- You need identity-aware coordination, dynamic policy, or NAT-traversal orchestration — that layer is Tailscale/Headscale territory.

## Installation and setup
Install `wireguard-tools` on Linux (the kernel module is mainline since Linux 5.6), generate the server keypair, and restrict config permissions:

```bash
apt-get install -y wireguard-tools
wg genkey | tee private.key | wg pubkey > public.key
install -m 600 /dev/null /etc/wireguard/wg0.conf
```

## Configuration and usage
Each peer trusts the other's public key; `AllowedIPs` both routes to the peer and restricts its source addresses:

```ini
[Interface]
PrivateKey = <server private key>
Address = 10.8.0.1/24
ListenPort = 51820

[Peer]
PublicKey = <laptop public key>
AllowedIPs = 10.8.0.2/32
```

```bash
wg-quick up wg0
wg show
```

## Limitations and trade-offs
- No built-in user identity, directory integration, or key distribution: provisioning is scripts/GitOps you write yourself.
- Static keys and IP-based routing need care when peers roam or share NAT addresses.

## Security and trust
- Private keys on a server config are network-root secrets: `chmod 600`, root-owned, backed up encrypted, never committed.
- Remove departed peers' public keys promptly; WireGuard has no central revocation list.

## Version notes
- WireGuard rolls with the kernel and wireguard-tools (`rolling` here); exact latest versions are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official WireGuard site presents the protocol and implementations (kernel and wireguard-go) as GPL-2.0-licensed open source. | wireguard.com | 2026-12-11 |
| `ev-002` | Official WireGuard quick-start documentation covers wg/wg-quick interfaces, key generation, peer configuration, and AllowedIPs routing. | wireguard.com | 2026-12-11 |

**Unknowns:** Exact latest WireGuard kernel/tools release numbers are not pinned in this partially verified entry; check wireguard.com and your distro packages.
