---
schema_version: "2.0.0"
id: "tech:foreman"
record_revision: 3
kind: "developer_tool"
name: "Foreman"
aliases: []
summary: "Lifecycle management system for physical and virtual servers providing bare-metal and cloud provisioning, configuration management, reporting, RBAC, REST API, and Hammer CLI."
primary_category: "infrastructure-ops"
subcategory: "bare-metal-provisioning"
tags: ["open-source", "self-hosted", "api-first", "cli-first", "iac", "security"]
maintainer:
  name: "Foreman project"
  type: "community"
  url: "https://theforeman.org"
external_ids:
  github_repo: "theforeman/foreman"
links:
  official_site: "https://theforeman.org"
  documentation: "https://theforeman.org/manuals/latest/"
  repository: "https://github.com/theforeman/foreman"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Exact licence and pricing terms are not pinned in this record; check official Foreman documentation before standardising on it."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "browser"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community lifecycle-management project; Foreman versions independently of the providers, Smart Proxies, and configuration tools it orchestrates."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '5.0'
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need one lifecycle process to provision bare-metal and cloud/virtual hosts, then configure, report on, and audit them centrally with RBAC."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need hypervisor hosting on a few servers, or a Kubernetes-native platform rather than host lifecycle management."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "One provisioning/config/reporting plane across providers, traded against running Foreman plus Smart Proxies and configuration tooling (Puppet/Salt) yourself."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Foreman-provisioned physical or virtual hosts commonly run Kubernetes nodes; Foreman handles host lifecycle and configuration underneath the cluster."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:proxmox"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Proxmox bundles hypervisor hosting for small clusters, while Foreman provisions and configures hosts across bare metal and cloud providers from one process."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:maas"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provision bare-metal servers at scale; Foreman covers lifecycle across bare metal and clouds, while MAAS focuses on data-center bare-metal commissioning and deployment."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["provider_credentials", "bmc_credentials", "ldap_or_rbac_identity"]
  trust_notes: "Foreman can power, PXE-boot, and reconfigure every enrolled host: enforce RBAC/LDAP, scope API tokens per automation, and audit host changes in Foreman's audit log."
evidence:
  - id: "ev-001"
    claim: "Official Foreman site describes complete lifecycle management for physical/virtual servers: provision bare metal (incl. MaaS) and clouds, Puppet/Salt configuration, Hammer CLI, REST API, RBAC/LDAP, audits, and plugins."
    source_url: "https://theforeman.org"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Foreman site links the manual, plugins, API documentation, quickstart installation, and community/support channels from its main navigation."
    source_url: "https://theforeman.org"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official theforeman/foreman LICENSE file is the GNU General Public License Version 3 text."
    source_url: "https://raw.githubusercontent.com/theforeman/foreman/develop/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: "Official pricing page states: Foreman repository/package is licensed under GNU GPL v3 or newer (with some exceptions) and described as free software per official repository licensing notes. (accessed 2026-12-12)."
    source_url: https://github.com/theforeman/foreman
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official Foreman 5.0 manual is published at theforeman.org/manuals/5.0/."
    source_url: "https://theforeman.org/manuals/5.0/index.html"
    source_tier: "tier1_official_primary"
    version_scope: "5.0"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Foreman release stream is not pinned here; check official Foreman releases/manuals and pin server, Smart Proxy, and plugin versions together."
  - "Exact licence terms are not pinned in this record; verify the licence in the theforeman/foreman repository before redistribution or compliance sign-off."
spec:
  interface: "gui"
  install_methods: ["package repositories per official quickstart (Foreman server)", "Smart Proxies on provisioning networks"]
  primary_workflows: ["provision bare-metal and cloud hosts from one process", "configure hosts via Puppet/Salt ENC, parameters, and host groups", "manage hosts with Hammer CLI and the REST API", "collect configuration reports/facts and audit changes"]
  config_files: ["Foreman server configuration", "host groups, provisioning templates, and parameters"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Foreman

## Overview
Foreman is a complete lifecycle management tool for physical and virtual servers: it provisions bare-metal hosts (including via MaaS) and public/private cloud or virtualised providers through one process, then configures hosts with Puppet/Salt (external node classifier, hiera-like parameters), monitors configuration reports and facts, and records audits. Administration is available through a web UI, the Hammer CLI, and a RESTful API, with RBAC/LDAP authentication and a plugin architecture.

## When to use
- You need one lifecycle process to provision bare-metal and cloud/virtual hosts, then configure, report on, and audit them centrally with RBAC.

## When to avoid
- You only need hypervisor hosting on a few servers, or a Kubernetes-native platform rather than host lifecycle management.

## Installation and setup
Install a Foreman server from the official quickstart repositories for your OS, place Smart Proxies on provisioning networks for DHCP/DNS/TFTP and BMC access, then create a first host:

```bash
hammer host list # verify Hammer commands in the official manual/API docs
hammer host create --name web-1 --compute-resource libvirt --provisioning-template "Kickstart default PXELinux"
```

## Configuration and usage
Host groups carry parameters and templates down to hosts; the ENC feeds Puppet/Salt, and Hammer/API drive the same operations as the UI for automation:

```bash
hammer hostgroup create --name web --parameters environment=production
hammer --csv host info --name web-1.example.com
```

## Limitations and trade-offs
- Provisioning breadth depends on provider/Smart Proxy components you must run and patch yourself.
- Puppet/Salt ENC depth couples host configuration to those tools; teams standardised on Ansible-only flows may prefer a different control plane.

## Security and trust
- Foreman holds provider and BMC credentials powerful enough to rebuild any host: scope RBAC roles tightly and use per-automation API credentials.
- Review audits after provisioning changes; a template edit can silently reimage or reconfigure whole host groups.

## Version notes
- Foreman uses semver-style releases shown on the official site; the exact latest stable release is not pinned here — check official releases and pin server/Smart Proxy/plugin versions together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Lifecycle management: bare-metal/cloud provisioning, Puppet/Salt config, Hammer CLI, REST API, RBAC/LDAP, audits, plugins. | theforeman.org | 2026-12-11 |
| `ev-002` | Site links manual, plugins, API docs, quickstart install, and community/support. | theforeman.org | 2026-12-11 |

**Unknowns:** Latest stable Foreman release stream is not pinned here; check official Foreman releases/manuals and pin server, Smart Proxy, and plugin versions together. Exact licence terms are not pinned in this record; verify the licence in the theforeman/foreman repository before redistribution or compliance sign-off.
