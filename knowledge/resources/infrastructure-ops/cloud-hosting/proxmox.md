---
schema_version: "2.0.0"
id: "tech:proxmox"
record_revision: 2
kind: "developer_tool"
name: "Proxmox VE"
aliases: ["Proxmox Virtual Environment"]
summary: "Open-source server virtualization platform tightly integrating KVM/QEMU virtual machines and LXC containers with clustering, HA, storage, and a web GUI and CLI."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "self-hosted", "cli-first"]
maintainer:
  name: "Proxmox Server Solutions GmbH"
  type: "company"
  url: "https://www.proxmox.com"
links:
  official_site: "https://www.proxmox.com/en/proxmox-ve"
  documentation: "https://pve.proxmox.com/wiki/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "AGPL-3.0 open-source platform free to run; optional paid subscriptions buy enterprise repository access and support, priced by Proxmox."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: PREMIUM
      price_usd_month: null
      summary: €1,100/year per socket; unlimited support tickets, 2-hour response time, and 24/7 support (available from October 19, 2026).
    - name: STANDARD
      price_usd_month: null
      summary: €550/year per socket; 10 support tickets per year, 4-hour response time, and 24/7 support (available by the end of 2026).
    - name: BASIC
      price_usd_month: null
      summary: €370/year per socket; 3 support tickets per year and 1-business-day response time.
    - name: COMMUNITY
      price_usd_month: null
      summary: €120/year per CPU socket; access to the stable Enterprise Repository, without enterprise technical support entitlement.
platforms: ["linux", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proxmox VE is self-hosted software recorded as developer_tool per catalog brief; enterprise subscription status is separate from the open-source licence."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.3"
  lts: null
  tracked_majors:
    - major: "9"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You run a small on-premises cluster and want KVM VMs and LXC containers with clustering, HA, and backups from one web GUI/CLI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hyperscaler-style multi-tenant IaaS API product, or a Kubernetes-native container platform rather than hypervisor-level VMs."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Bare-metal VM/container hosting with no per-socket licence trap, traded against operating hardware, storage, and networking yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Proxmox VMs commonly host Kubernetes control-plane and worker nodes on self-operated clusters."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Docker typically runs inside Proxmox VMs or LXC guests; Proxmox itself provides the VM/container layer underneath."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openstack"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are open-source virtualization and cloud infrastructure platforms, Proxmox VE for integrated KVM and LXC clusters and OpenStack for private cloud services."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["root_or_pve_admin", "ssh_console_access", "outbound_network"]
  trust_notes: "The Proxmox web GUI/API is hypervisor-root: enforce MFA/2FA where enabled, restrict the GUI to management networks, and separate PVEAdmin roles from root@pam usage."
evidence:
  - id: "ev-001"
    claim: "Proxmox VE source is released under the GNU Affero General Public License v3; enterprise support is an optional paid subscription."
    source_url: "https://pve.proxmox.com/wiki/Main_Page"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Proxmox VE documentation covers KVM VMs, LXC containers, clustering, HA, storage, networking, and the qm/pct/pvesh CLIs."
    source_url: "https://pve.proxmox.com/wiki/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 9.3 confirmed via Official Proxmox downloads page, Latest Releases: 'Proxmox VE 9.3 ISO Installer'. (accessed 2026-12-12)."
    source_url: https://www.proxmox.com/en/downloads
    source_tier: tier1_official_primary
    version_scope: "9.3"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:proxmox: pricing.tiers (source: https://www.proxmox.com/en/products/proxmox-virtual-environment/pricing).'
    source_url: https://www.proxmox.com/en/products/proxmox-virtual-environment/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Latest stable Proxmox VE release number and subscription prices are not pinned here; check proxmox.com before pinning."
spec:
  interface: "browser"
  install_methods: ["bare-metal ISO install", "Debian package repositories on existing Debian"]
  primary_workflows: ["KVM VM lifecycle", "LXC container management", "clustering and high availability", "snapshots and backup scheduling"]
  config_files: ["/etc/pve/* (cluster filesystem)", "/etc/network/interfaces"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Proxmox VE

## Overview
Proxmox Virtual Environment (VE) is an AGPL-3.0 open-source server virtualization platform built on Debian: it integrates the KVM hypervisor and Linux Containers (LXC) with clustering, high availability, software-defined storage, networking, and a web GUI plus `qm`/`pct` CLIs. Recorded as a `developer_tool` here per catalog brief; operationally it is self-hosted hypervisor infrastructure, and optional paid subscriptions buy enterprise updates/support rather than the licence to run it.

## When to use
- You run a small on-premises cluster and want KVM VMs and LXC containers with clustering, HA, and backups from one web GUI/CLI.

## When to avoid
- You need a hyperscaler-style multi-tenant IaaS API product, or a Kubernetes-native container platform rather than hypervisor-level VMs.

## Installation and setup
Install from the Proxmox VE ISO on bare metal (or onto Debian via the documented repositories), then open the web GUI on port 8006 and set root credentials:

```bash
qm list
pct list
pvesh get /nodes
```

## Configuration and usage
Create guests and inspect them from the CLI; production changes belong behind IaC/API review where the API is used:

```bash
qm create 101 --name web-1 --memory 2048 --cores 2 --net0 virtio,bridge=vmbr0
qm start 101
pct create 201 local:vztmpl/debian-12-standard_12.2-1_amd64.tar.zst --hostname app-1
```

## Limitations and trade-offs
- You operate hardware, Ceph/ZFS/local storage, and networking yourself; there is no hyperscaler SLA underneath.
- LXC guests are not a substitute for VMs where kernel isolation or Windows guests are required.

## Security and trust
- The GUI/API can create root shells on every node: bind management access to trusted networks and audit `pveum` users/roles.
- Keep the free community repository and paid enterprise repository distinction explicit in patch policy and compliance records.

## Version notes
- Proxmox VE releases roll on upstream Debian/KVM cadence here as `semver`-style majors; the exact latest stable release is not pinned — check proxmox.com releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Proxmox VE source is released under the GNU Affero General Public License v3; enterprise support is an optional paid subscription. | pve.proxmox.com | 2026-12-11 |
| `ev-002` | Official Proxmox VE documentation covers KVM VMs, LXC containers, clustering, HA, storage, networking, and the qm/pct/pvesh CLIs. | pve.proxmox.com | 2026-12-11 |

**Unknowns:** Latest stable Proxmox VE release number and subscription prices are not pinned here; check proxmox.com before pinning.
