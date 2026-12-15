---
schema_version: "2.0.0"
id: "tech:maas"
record_revision: 3
kind: "developer_tool"
name: "MAAS (Canonical)"
aliases: ["Metal as a Service"]
summary: "Canonical bare-metal provisioning platform that discovers, commissions, and deploys physical servers with cloud-style workflows, APIs, and infrastructure-as-code integrations."
primary_category: "infrastructure-ops"
subcategory: "bare-metal-provisioning"
tags: ["open-source", "self-hosted", "iac", "api-first", "ci-cd", "security"]
maintainer:
  name: "Canonical"
  type: "company"
  url: "https://canonical.com"
external_ids:
  github_repo: "canonical/maas"
links:
  official_site: "https://canonical.com/maas"
  documentation: "https://canonical.com/maas/docs"
  repository: "https://github.com/canonical/maas"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0 open-source software free to run; your server hardware, networking, and data-center costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "browser"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "AGPL-3.0 upstream from Canonical; MAAS versions independently of the operating-system images it deploys to machines."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.8.1"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-12-14"}]
fit:
  use_when:
    - statement: "You operate bare-metal servers and want automated discovery, commissioning, and OS deployment through APIs that match cloud provisioning workflows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only run virtual machines and do not need physical-machine lifecycle, BMC power control, or PXE-based deployment."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Cloud-style bare-metal ramp from a single rack to large data centers, traded against operating region/rack controllers and provisioning networks yourself."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MAAS integrates with Terraform (and Ansible/Juju), so bare metal can be provisioned with the same IaC workflows used for cloud machines."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MAAS-commissioned bare-metal hosts commonly become Kubernetes control-plane or worker nodes; MAAS stops at OS deployment and Kubernetes is installed above it."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:foreman"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provision bare metal at data-center scale; MAAS combines commissioning and deployment with networking/storage, while Foreman adds host configuration management."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["bmc_credentials", "pxe_boot_network_access", "outbound_network"]
  trust_notes: "MAAS controls BMC power and network boot for every managed host: vault BMC credentials per rack, isolate provisioning VLANs, and audit who can commission or release machines."
evidence:
  - id: "ev-001"
    claim: "The canonical/maas repository LICENSE states MAAS is copyright Canonical Ltd. and released under the GNU Affero General Public License version 3 (AGPLv3)."
    source_url: "https://github.com/canonical/maas/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official MAAS repository README describes scaling from a single rack to large data centers, integrating with Terraform/Ansible/Juju so bare metal is provisioned like cloud machines, with docs at canonical.com/maas/docs."
    source_url: "https://github.com/canonical/maas"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 3.8.1 confirmed via GitHub canonical/maas tags: highest plain semver tag is 3.8.1 (3.7.6 maintenance tag appears newer by tag date on the tags page; 3.8.1 is the highest version). (accessed 2026-12-12)."
    source_url: https://github.com/canonical/maas/tags
    source_tier: tier1_official_primary
    version_scope: "3.8.1"
    observed_at: '2026-12-12'
unknowns:
  - "Latest stable MAAS release and supported Ubuntu/OS image versions are not pinned here; check official MAAS releases and documentation before pinning a controller version."
spec:
  interface: "gui"
  install_methods: ["snap package (region and rack controllers on Ubuntu)"]
  primary_workflows: ["discover and commission bare-metal machines", "deploy operating-system images to commissioned hosts", "manage machines via web UI, CLI, and API", "provision fleets from Terraform/Ansible/Juju workflows"]
  config_files: ["MAAS region/rack controller configuration", "machine commissioning and deployment scripts"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# MAAS (Canonical)

## Overview
MAAS (Metal as a Service) is Canonical's AGPL-3.0 bare-metal provisioning platform: region and rack controllers discover physical servers through BMC/IPMI-style management, commission them over the provisioning network, and deploy operating-system images with the same API-driven workflows used for cloud machines. It scales from a single lab rack to highly available multi-rack data-center deployments with fine-grained access control, and integrates with Terraform, Ansible, and Juju so infrastructure code treats metal and cloud alike.

## When to use
- You operate bare-metal servers and want automated discovery, commissioning, and OS deployment through APIs that match cloud provisioning workflows.

## When to avoid
- You only run virtual machines and do not need physical-machine lifecycle, BMC power control, or PXE-based deployment.

## Installation and setup
Install MAAS region and rack controllers as snaps on Ubuntu servers attached to the provisioning network (per official docs), then enrol rack controllers and BMCs:

```bash
snap install maas
maas version # verify exact controller commands in official MAAS docs
```

## Configuration and usage
Commissioning runs hardware tests and enlists machines; deployment then installs the selected image and applies cloud-init configuration, all drivable from the UI, CLI, or Terraform:

```bash
maas $PROFILE machines create hostname=node-1
maas $PROFILE machine deploy $SYSTEM_ID distro_series=noble
```

## Limitations and trade-offs
- You operate controllers, DHCP/PXE/DNS on provisioning VLANs, and image mirrors yourself; MAAS cannot fix bad BMC firmware or broken switching.
- Commissioning is only as trustworthy as BMC credentials and firmware: stale BMCs silently fail enrolment or power control.

## Security and trust
- Treat BMC credentials as fleet-root secrets: vault them, rotate per rack, and restrict MAAS admin roles.
- Keep provisioning traffic on isolated VLANs; anything that can PXE-boot a host owns that host before its OS starts.

## Version notes
- MAAS releases follow semver-style streams independent of the OS images deployed; the exact latest stable release is not pinned — check official MAAS releases/docs and pin controller versions per environment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MAAS LICENSE is AGPLv3 (Canonical copyright). | github.com/canonical/maas | 2026-12-11 |
| `ev-002` | README: single rack to large data centers; Terraform/Ansible/Juju integration for bare-metal provisioning. | github.com/canonical/maas | 2026-12-11 |

**Unknowns:** Latest stable MAAS release and supported Ubuntu/OS image versions are not pinned here; check official MAAS releases and documentation before pinning a controller version.
