---
schema_version: "2.0.0"
id: "tech:ipxe"
record_revision: 2
kind: "developer_tool"
name: "iPXE"
aliases: []
summary: "Open-source network boot firmware implementing PXE extended with additional network boot protocols, for provisioning machines entirely over the network before any local OS exists."
primary_category: "infrastructure-ops"
subcategory: "bare-metal-provisioning"
tags: ["open-source", "self-hosted", "systems-programming", "gpl"]
maintainer:
  name: "iPXE project"
  type: "community"
  url: "https://ipxe.org"
external_ids:
  github_repo: "ipxe/ipxe"
links:
  official_site: "https://ipxe.org"
  documentation: "https://ipxe.org/docs"
  repository: "https://github.com/ipxe/ipxe"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "GPL-licensed open-source firmware free to build and embed; your hardware and network costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "GPL upstream firmware (some portions under GPL-compatible licences); builds track upstream drivers/firmware continuously rather than fixed release trains."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "rolling"
  latest_stable: 2.0.0
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2026-03-06"
fit:
  use_when:
    - statement: "You provision machines by pure network boot and need an enhanced PXE firmware that can fetch boot scripts, kernels, and installers over modern protocols."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your machines reliably boot signed local media and you do not operate DHCP/TFTP/HTTP boot infrastructure, or firmware policy forbids custom network-boot binaries."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full PXE plus richer network-boot features from one firmware image, traded against building/signing ROMs yourself and securing the pre-OS boot path."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:proxmox"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "iPXE commonly chainloads installer or hypervisor images onto physical hosts (for example Proxmox VE installs) before local installation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bare-metal Kubernetes nodes are frequently first booted/provisioned via iPXE scripts before their node OS and kubelet are installed."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:foreman"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "iPXE network boot firmware chainloads installers during PXE-based bare-metal provisioning workflows such as Foreman's."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_boot_access", "firmware_trust_store"]
  trust_notes: "iPXE runs before the OS with full network-boot privileges: serve scripts/images over HTTPS with signing where possible, lock down boot VLANs, and protect the signing trust store."
evidence:
  - id: "ev-001"
    claim: "The ipxe/ipxe repository ships a COPYING.GPLv2 file containing the GNU General Public License version 2 text."
    source_url: "https://github.com/ipxe/ipxe/blob/master/COPYING.GPLv2"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Repository README describes iPXE as the leading open-source network boot firmware providing a full PXE implementation enhanced with additional features, licensed under the GNU GPL with some GPL-compatible portions."
    source_url: "https://github.com/ipxe/ipxe"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:ipxe: versions.latest_stable (source: https://github.com/ipxe/ipxe/releases/tag/v2.0.0).'
    source_url: https://github.com/ipxe/ipxe/releases/tag/v2.0.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ipxe: versions.tracked_majors (source: https://github.com/ipxe/ipxe/releases).'
    source_url: https://github.com/ipxe/ipxe/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "A pinned latest iPXE release is not recorded here (rolling builds); pin a specific iPXE commit/build, ROM targets, and embedded scripts per environment."
spec:
  interface: "cli"
  install_methods: ["build firmware images from source (ISO/USB/EFI targets)", "embed boot scripts into firmware at build time"]
  primary_workflows: ["network-boot machines via PXE/UEFI with scripted boot flows", "chainload kernels/installers over HTTP(S) and SAN boot protocols", "sign and verify boot images under Secure Boot workflows"]
  config_files: ["embedded iPXE boot script", "DHCP/proxyDHCP boot configuration"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# iPXE

## Overview
iPXE is the leading open-source network boot firmware: a full PXE implementation extended with additional features such as HTTP(S) fetching and SAN boot, distributed as a drop-in replacement/extension for legacy PXE ROMs. Machines boot iPXE from NIC/UEFI firmware, run an embedded or fetched boot script, and chainload kernels, installers, or SAN volumes — provisioning before any local disk OS exists. It is GPL-licensed free software, with some portions under GPL-compatible licences.

## When to use
- You provision machines by pure network boot and need an enhanced PXE firmware that can fetch boot scripts, kernels, and installers over modern protocols.

## When to avoid
- Your machines reliably boot signed local media and you do not operate DHCP/TFTP/HTTP boot infrastructure, or firmware policy forbids custom network-boot binaries.

## Installation and setup
Build iPXE firmware images from source for your target (ISO/USB/EFI), optionally embedding a boot script, then serve them via your PXE/HTTPS boot infrastructure:

```bash
make -j4 bin/ipxe.iso SRC=embedded_script=boot.ipxe # verify targets/options in official iPXE docs
```

## Configuration and usage
An embedded script drives the whole pre-OS flow — configure the network, fetch the next stage over HTTPS, and boot it:

```text
#!ipxe
dhcp
imgfetch https://boot.example.com/vmlinuz
imgfetch https://boot.example.com/initrd
boot
```

## Limitations and trade-offs
- You build, sign, and distribute ROMs yourself and own DHCP/proxyDHCP plus HTTP boot hosting.
- Pre-OS code cannot be patched like an OS package: firmware updates mean rebuilding/reflashing or re-serving bootloaders.

## Security and trust
- Anything on the boot network can potentially redirect unprotected network boots: prefer HTTPS image fetching and image signing, and isolate boot VLANs.
- Protect build/signing keys (including any Secure Boot CA material) like release-signing keys.

## Version notes
- iPXE is a rolling upstream; no pinned latest stable release is recorded here — pin a specific build/commit and embedded script per environment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Repository ships COPYING.GPLv2 (GNU GPL v2 text). | github.com/ipxe/ipxe | 2026-12-11 |
| `ev-002` | README: open-source network boot firmware, full PXE implementation enhanced with additional features, GNU GPL licensed. | github.com/ipxe/ipxe | 2026-12-11 |

**Unknowns:** A pinned latest iPXE release is not recorded here (rolling builds); pin a specific iPXE commit/build, ROM targets, and embedded scripts per environment.
