---
schema_version: "2.0.0"
id: "tech:openwrt"
record_revision: 2
kind: "runtime_toolchain"
name: "OpenWrt"
aliases: []
summary: "Linux-based operating system for embedded network devices such as routers, replacing vendor firmware with a customisable package system."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [embedded, open-source, cross-platform, systems-programming]
maintainer: {"name": "OpenWrt Project", "type": "community", "url": "https://openwrt.org/"}
external_ids: {"github_repo": "openwrt/openwrt"}
links:
  official_site: "https://openwrt.org/"
  documentation: "https://openwrt.org/docs/start"
  repository: "https://github.com/openwrt/openwrt"
  changelog: "https://github.com/openwrt/openwrt/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-2.0-only licensed open-source operating system.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux]
languages: ["C", "Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community firmware OS for routers and network appliances, built from source or flashed from prebuilt images."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"25.12.6","lts":null,"tracked_majors":[{"major":"21","status":"eol","released_at":"2022-02-28","eol_at":"2023-05-31"},{"major":"22","status":"eol","released_at":"2022-09-06","eol_at":"2024-07-31","snapshot_path":"knowledge/versions/tech-openwrt/22.md","migration_url":"https://endoflife.date/api/v1/products/openwrt/releases/21.02"},{"major":"23","status":"eol","released_at":"2023-10-19","eol_at":"2025-08-31","snapshot_path":"knowledge/versions/tech-openwrt/23.md","migration_url":"https://endoflife.date/api/v1/products/openwrt/releases/21.02"},{"major":"24","status":"eol","released_at":"2025-02-06","eol_at":"2026-09-30","snapshot_path":"knowledge/versions/tech-openwrt/24.md","migration_url":"https://endoflife.date/api/v1/products/openwrt/releases/21.02"},{"major":"25","status":"current","released_at":"2026-03-05"}]}
fit:
  use_when:
    - statement: "You run or build firmware for routers/network devices needing a hackable Linux with opkg packages and UCI config."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You build general embedded Linux products or MCU firmware; Yocto/Buildroot or Zephyr fit those better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep router customisation and package ecosystem versus hardware-support variance across many devices."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr targets constrained MCU firmware; OpenWrt is full Linux for network appliances.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:wireguard"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenWrt documentation covers WireGuard VPN configuration on OpenWrt when the WireGuard packages are installed."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:buildroot"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "OpenWrt and Buildroot both produce embedded Linux systems; OpenWrt is a router-oriented distribution while Buildroot is a toolkit for building custom embedded Linux systems."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Firmware is privileged network-edge code; flash verified images, change defaults, and track security advisories."}
evidence:
  - {"id": "ev-001", "claim": "The openwrt/openwrt repository LICENSE states OpenWrt is distributed under the GNU General Public License version 2.", "source_url": "https://github.com/openwrt/openwrt/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "OpenWrt documentation describes OpenWrt as a Linux operating system targeting embedded devices, replacing stock router firmware.", "source_url": "https://openwrt.org/docs/start", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official openwrt/openwrt release v25.12.6 confirms latest stable version 25.12.6.", source_url: "https://github.com/openwrt/openwrt/releases/tag/v25.12.6", source_tier: "tier1_official_primary", version_scope: "25.12.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official openwrt/openwrt releases page publishes the OpenWrt release history."
    source_url: "https://github.com/openwrt/openwrt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openwrt/openwrt releases page lists versioned OpenWrt releases."
    source_url: "https://github.com/openwrt/openwrt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OpenWrt documentation provides a WireGuard guide for configuring WireGuard VPN on OpenWrt."
    source_url: "https://openwrt.org/docs/guide-user/network/wan/wireguard/start"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Buildroot site describes Buildroot as making embedded Linux easy."
    source_url: "https://buildroot.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable OpenWrt release was not recorded; check openwrt.org releases before flashing devices."
  - "Hardware support status for a specific router model was not recorded."
spec:
  role: "runtime"
  target_languages: ["C", "Shell"]
  install_methods: ["prebuilt_firmware_image", "source_build"]
  supported_specs: ["opkg packages", "UCI configuration"]
  native_targets: ["mips", "arm", "x86_64"]
---

# OpenWrt

## Overview
OpenWrt is a Linux-based operating system for embedded network devices, originally router firmware and now a full build system plus package ecosystem. Devices run a minimal, writeable root filesystem with opkg packages and UCI unified configuration, so a stock router becomes a scriptable Linux network appliance. Hardware support spans hundreds of router models with varying quality.

## When to use
- You run or build firmware for routers/network devices needing a hackable Linux with opkg packages and UCI config.
- Router and network-appliance firmware, custom builds for supported hardware, and network experiments.

## When to avoid
- You build general embedded Linux products or MCU firmware; Yocto/Buildroot or Zephyr fit those better.
- General embedded products (use Yocto/Buildroot) or MCU firmware (use Zephyr/FreeRTOS).

## Installation and setup
Build from source with the feed system (abbreviated update/install steps):
```bash
git clone https://github.com/openwrt/openwrt
cd openwrt
./scripts/feeds update -a
./scripts/feeds install -a
make menuconfig
```

## Configuration and usage
Configure a LAN interface declaratively in UCI (`/etc/config/network` excerpt):
```uci
config interface 'lan'
	option device 'br-lan'
	option proto 'static'
	option ipaddr '192.168.1.1'
	option netmask '255.255.255.0'
```

## Limitations and trade-offs
- Device support quality varies widely; wireless driver quirks are common on some chipsets.
- Building firmware for custom targets needs the full OpenWrt buildroot and long compile times.
- Deep router customisation and package ecosystem versus hardware-support variance across many devices.

## Security and trust
- Flashed firmware runs privileged on the network edge; use signed/verified images and change default credentials.
- Track OpenWrt security advisories and keep devices on supported releases.

## Version notes
- OpenWrt ships numbered stable releases; exact latest stable was not recorded.
- Major releases migrate configuration between versions; back up UCI before sysupgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The openwrt/openwrt repository LICENSE states OpenWrt is distributed under the GNU General Public License version 2. | github.com/openwrt/openwrt/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | OpenWrt documentation describes OpenWrt as a Linux operating system targeting embedded devices, replacing stock router firmware. | openwrt.org/docs/start | 2026-12-11 |

**Unknowns:** The exact latest stable OpenWrt release was not recorded; check openwrt.org releases before flashing devices. Hardware support status for a specific router model was not recorded.
