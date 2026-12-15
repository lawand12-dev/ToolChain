---
schema_version: "2.0.0"
id: "tech:strongswan"
record_revision: 2
kind: "developer_tool"
name: "strongSwan"
aliases: []
summary: "Open-source IPsec/IKEv2 VPN stack for Linux and other platforms providing site-to-site and remote-access tunnels, strongSwan `swanctl`/charon daemon configuration, certificates, and EAP authentication."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "security", "self-hosted", "cli-first", "gpl"]
maintainer:
  name: "strongSwan contributors"
  type: "community"
  url: "https://www.strongswan.org"
external_ids:
  github_repo: "strongswan/strongswan"
links:
  official_site: "https://www.strongswan.org"
  documentation: "https://docs.strongswan.org/"
  repository: "https://github.com/strongswan/strongswan"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: GPL-2.0-or-later
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source VPN stack free to run; servers, certificates/PKI operations, and commercial support are separate costs."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "android", "ios", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-source upstream releasing 5.x/6.x trains; exact license variant (only/or-later) is not pinned here — check official source headers before redistributing."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.2.0"
  lts: null
  tracked_majors:
    - major: '5'
      status: unknown
      released_at: "2021-07-06"
    - major: '6'
      status: current
      released_at: "2024-12-03"
fit:
  use_when:
    - statement: "You need standards-based IPsec/IKEv2 site-to-site tunnels or remote-access VPN integrated with Linux networking, certificates, RADIUS/EAP, and scriptable swanctl control."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You prefer WireGuard simplicity, a managed VPN service, or cannot operate PKI/firewalling and IKE policy yourself."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Interoperable IPsec/IKEv2 power (algorithms, EAP, MOBIKE, PKI) traded against substantially more configuration and cryptographic-policy surface than WireGuard."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:wireguard"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "IKEv2/IPsec alternative to WireGuard for tunnels needing certificate/EAP authentication, legacy peer interop, or dynamic addressing features."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openvpn"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Kernel IPsec VPN alternative to OpenVPN/TLS remote-access stacks when peers/networks are IPsec-native and IKEv2 client support fits."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openssl"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use the OpenSSL command for PKCS#12 container generation in the documented strongSwan pki workflow."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["root_daemon", "network_admin", "pki_private_keys", "firewall_configuration"]
  trust_notes: "charon runs privileged with PKI private keys and firewall rights: protect CA/host keys, pin strong cipher suites, constrain child SAs to needed subnets, and patch IKE parsers promptly."
evidence:
  - id: "ev-001"
    claim: "Official strongSwan site describes the open-source IPsec/IKEv2 VPN solution for Linux and other platforms; exact SPDX license variant is not asserted here."
    source_url: "https://www.strongswan.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official strongSwan documentation covers swanctl/charon configuration, IKEv2/IPsec connections, certificates, EAP authentication, roadwarrior/site-to-site setups, and plugins."
    source_url: "https://docs.strongswan.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official strongswan/strongswan release 6.2.0 corresponds to recorded latest stable version 6.2.0."
    source_url: "https://github.com/strongswan/strongswan/releases/tag/6.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official strongswan/strongswan releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/strongswan/strongswan/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official LICENSE file in the strongswan/strongswan repository states strongSwan is free software under the GNU General Public License version 2 or later, with exceptions for the des, md4, and md5 plugins."
    source_url: "https://raw.githubusercontent.com/strongswan/strongswan/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official strongSwan README notes the pki tool is not able to create PKCS#12 containers so openssl must be used, showing an openssl pkcs12 -export example."
    source_url: "https://raw.githubusercontent.com/strongswan/strongswan/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact SPDX license expression and latest strongSwan release are not pinned here; check official source/licence files and release notes before redistribution or upgrades."
spec:
  interface: "daemon"
  install_methods: ["OS package managers (apt/dnf)", "source builds", "Docker images"]
  primary_workflows: ["configure IKEv2/IPsec site-to-site tunnels with swanctl", "issue roadwarrior remote-access VPN", "manage certificates/EAP authentication", "load connections and monitor SAs at runtime"]
  config_files: ["swanctl.conf", "strongswan.conf", "ipsec.conf (legacy)", "/etc/swanctl/conf.d/*.conf"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# strongSwan

## Overview
strongSwan is the open-source IPsec/IKEv2 VPN stack (charon daemon plus `swanctl` control) for Linux/Unix and clients on major platforms. It implements site-to-site and remote-access (roadwarrior) tunnels with certificate/EAP authentication, MOBIKE, and a broad plugin/cipher surface — the standards-based choice when peers, compliance, or addressing demand real IPsec rather than WireGuard simplicity.

## When to use
- You need standards-based IPsec/IKEv2 site-to-site tunnels or remote-access VPN integrated with Linux networking, certificates, RADIUS/EAP, and scriptable swanctl control.

## When to avoid
- You prefer WireGuard simplicity, a managed VPN service, or cannot operate PKI/firewalling and IKE policy yourself.

## Installation and setup
Install strongSwan from your OS packages (or source per official docs), place CA/host certificates with restrictive permissions, then start charon/swanctl:

```bash
sudo apt-get install strongswan strongswan-swanctl # Debian/Ubuntu example; verify package names per distro/docs
sudo systemctl enable --now strongswan
sudo swanctl --version # verify current CLI surface in official docs
```

## Configuration and usage
Declare connections in `swanctl.conf` (or conf.d snippets) — local/remote endpoints, identity, child SA selectors constrained to real subnets:

```conf
connections {
  site-to-site {
    vips = 10.2.0.2
    remote_addrs = 203.0.113.10
    children { net { remote_ts = 10.1.0.0/24 } }
    version = 2
    proposals = aes256gcm16-prfsha256-ecp256
  }
}
```

## Limitations and trade-offs
- IKE/IPsec policy space (proposals, lifetimes, NAT-T, MOBIKE, EAP methods, plugins) is large; mis-matched peers and wide child selectors are the classic failure modes.
- PKI lifecycle is yours: certificate expiry/rotation and CA protection need operational ownership WireGuard keys avoid.

## Security and trust
- Run the daemon privileged only as needed, keep private keys root-only, prefer IKEv2 with strong AEAD/ECDH suites, and disable weak proposals/plugins.
- Constrain child SAs and firewall rules to required subnets; a tunnel that can route everywhere turns one compromised peer into network-wide access.

## Version notes
- strongSwan releases follow its numbered trains (5.x/6.x); the exact latest stable release and license expression are not pinned — check official docs/releases before upgrading gateways.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official strongSwan site describes the open-source IPsec/IKEv2 VPN solution for Linux and other platforms; exact SPDX license variant is not asserted here. | strongswan.org | 2026-12-11 |
| `ev-002` | Official strongSwan documentation covers swanctl/charon configuration, IKEv2/IPsec connections, certificates, EAP authentication, roadwarrior/site-to-site setups, and plugins. | docs.strongswan.org | 2026-12-11 |

**Unknowns:** Exact SPDX license expression and latest strongSwan release are not pinned here; check official source/licence files and release notes before redistribution or upgrades.
