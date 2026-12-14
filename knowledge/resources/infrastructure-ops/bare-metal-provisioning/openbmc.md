---
schema_version: "2.0.0"
id: "tech:openbmc"
record_revision: 2
kind: "developer_tool"
name: "OpenBMC"
aliases: []
summary: "Open-source BMC firmware stack for baseboard management controllers providing remote power, boot, media, and hardware management across heterogeneous server platforms."
primary_category: "infrastructure-ops"
subcategory: "bare-metal-provisioning"
tags: ["open-source", "self-hosted", "systems-programming"]
maintainer:
  name: "OpenBMC project"
  type: "community"
  url: "https://openbmc.org"
external_ids:
  github_repo: "openbmc/openbmc"
links:
  official_site: "https://openbmc.org"
  documentation: "https://github.com/openbmc/openbmc/wiki"
  repository: "https://github.com/openbmc/openbmc"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Exact licence and pricing terms are not pinned in this record; check the OpenBMC repository and official site before adopting vendor builds."
  status: "unknown"
  evidence_ids: ["ev-001"]
software_status:
  state: "active"
  replaced_by: null
  note: "Linux Foundation collaborative project; BMC firmware stacks version independently per-vendor even when built from the same OpenBMC upstream."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "2.18.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-12-04'
    - major: '1'
      status: eol
      released_at: '2016-06-20'
      snapshot_path: "knowledge/versions/tech-openbmc/1.md"
      migration_url: "https://api.github.com/repos/openbmc/openbmc/releases?per_page=100&page=1"
    - major: '2'
      status: current
      released_at: '2021-02-19'
fit:
  use_when:
    - statement: "You need an open, vendor-neutral BMC firmware stack for remote power/boot/media control and hardware management across heterogeneous servers."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your servers ship vendor BMC firmware you must support contractually, or you cannot validate/replace BMC firmware on managed hardware."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "One open BMC stack across enterprise/HPC/telco/cloud hardware, traded against per-platform image builds, entity-manager data, and firmware validation work."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kubernetes bare-metal nodes are power-cycled, reimaged, and rescued through their BMCs; OpenBMC is the firmware layer provisioning tools talk to."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:proxmox"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Proxmox hosts on physical servers rely on BMC firmware (OpenBMC-class) for out-of-band power, console, and media operations below the hypervisor."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:foreman"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Foreman-driven bare-metal provisioning power-cycles and reimages hosts via their BMC; OpenBMC is that BMC firmware layer."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["bmc_admin_credentials", "management_network_access"]
  trust_notes: "BMC firmware is root-equivalent below the OS: isolate BMC management networks, rotate BMC credentials/certificates, and patch BMC firmware separately from host updates."
evidence:
  - id: "ev-001"
    claim: "Official OpenBMC site describes the project's open-source BMC firmware stack working across heterogeneous systems, including enterprise, HPC, telco, and cloud-scale data centers."
    source_url: "https://openbmc.org"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenBMC site announces OpenBMC release availability and directs users to the community wiki at github.com/openbmc/openbmc/wiki for features and participation."
    source_url: "https://openbmc.org"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms openbmc/openbmc latest stable version 2.18.0 (accessed 2026-12-12)."
    source_url: https://github.com/openbmc/openbmc/releases/tag/2.18.0
    source_tier: tier2_registry_advisory
    version_scope: "2.18.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Official pricing page states: OpenBMC distribution source is publicly available to clone from official repository with LICENSE file in repo; individual component licences vary across the Yocto/systemd stack. (accessed 2026-12-12)."
    source_url: https://github.com/openbmc/openbmc
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:openbmc: versions.tracked_majors (source: https://github.com/openbmc/openbmc/releases).'
    source_url: https://github.com/openbmc/openbmc/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/openbmc/openbmc/releases?per_page=100&page=1). github releases openbmc/openbmc: major 0 last tag v0.8.1 published 2016-05-25; major 2 first tag…'
    source_url: https://api.github.com/repos/openbmc/openbmc/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable OpenBMC release is not pinned here; check official OpenBMC release notes/wiki and pin the BMC image per platform/vendor build."
  - "Exact licence terms are not pinned in this record; verify licences in the openbmc/openbmc repository before redistribution or compliance sign-off."
spec:
  interface: "daemon"
  install_methods: ["vendor BMC firmware images built on OpenBMC", "Yocto-based OpenBMC image builds per project documentation"]
  primary_workflows: ["remote server power, reboot, and console access via BMC", "firmware update and hardware inventory/health management", "expose hardware management interfaces to provisioning tools"]
  config_files: ["BMC network and user-account configuration", "entity-manager hardware configuration data"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# OpenBMC

## Overview
OpenBMC is an open-source firmware stack for baseboard management controllers (BMCs) from the Linux Foundation community project: one codebase intended to work across heterogeneous enterprise, HPC, telco, and cloud-scale systems instead of each vendor's proprietary BMC firmware. The BMC sits below the host OS and provides out-of-band power control, console/media access, sensor and inventory data, and firmware update — the layer provisioning systems drive when they PXE-boot, repair, or recycle physical machines.

## When to use
- You need an open, vendor-neutral BMC firmware stack for remote power/boot/media control and hardware management across heterogeneous servers.

## When to avoid
- Your servers ship vendor BMC firmware you must support contractually, or you cannot validate/replace BMC firmware on managed hardware.

## Installation and setup
BMC firmware is platform-specific: obtain or build the OpenBMC image for your exact server/BMC hardware (vendor builds or Yocto-based project builds), then update the BMC following the vendor/project update procedure:

```bash
# Flash/update BMC firmware only via the platform vendor or OpenBMC wiki procedure for your board
# Verify management-network reachability and credentials after update before returning host to service
```

## Configuration and usage
Provisioning tools and operators drive the BMC over the management network for power actions, virtual media installs, and inventory checks, independently of host OS state:

```text
# Operator/provisioner -> BMC: power on/off/reset, attach install media, read sensors/inventory
# Host OS state does not matter: the BMC answers even while the server is powered off or hung
```

## Limitations and trade-offs
- Firmware is per-platform: board support, entity-manager data, and vendor validation decide whether a given server brand can run OpenBMC at all.
- BMC bugs are fleet bugs below the OS: failed updates can strand hosts out-of-band until physically recovered.

## Security and trust
- BMCs are root-equivalent infrastructure: put BMCs on isolated management networks with unique per-host credentials/certificates.
- Patch and inventory BMC firmware separately from host OS patching, and monitor for default/expired BMC accounts.

## Version notes
- OpenBMC publishes numbered releases (the official site announces current releases); the exact latest stable release is not pinned here — check release notes/wiki and pin the BMC image per platform.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Open-source BMC firmware stack across heterogeneous enterprise/HPC/telco/cloud systems. | openbmc.org | 2026-12-11 |
| `ev-002` | Site announces releases and links the openbmc/openbmc community wiki. | openbmc.org | 2026-12-11 |

**Unknowns:** Latest stable OpenBMC release is not pinned here; check official OpenBMC release notes/wiki and pin the BMC image per platform/vendor build. Exact licence terms are not pinned in this record; verify licences in the openbmc/openbmc repository before redistribution or compliance sign-off.
