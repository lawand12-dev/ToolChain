---
schema_version: "2.0.0"
id: "tech:openstack"
record_revision: 2
kind: "cloud_service"
name: "OpenStack"
aliases: []
summary: "Open-source IaaS cloud platform composing Nova compute, Neutron networking, Cinder storage, Keystone identity, and Horizon dashboard into self-operated private or public clouds."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "self-hosted", "api-first", "extensible"]
maintainer:
  name: "OpenStack community (OpenInfra Foundation)"
  type: "foundation"
  url: "https://openstack.org/"
external_ids:
  github_repo: "openstack/openstack"
links:
  official_site: "https://www.openstack.org/"
  documentation: "https://docs.openstack.org/"
  repository: "https://github.com/openstack/openstack"
  changelog: "https://releases.openstack.org/"
  pricing: null
  security_advisories: "https://opendev.org/security"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform; hardware, operations staff, and vendor support contracts are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "OpenStack ships semiannual codenamed releases; pin a specific release and follow its upgrade path rather than tracking latest blindly."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: '2026.2'
  lts: null
  tracked_majors:
    - major: "2026"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You need an on-premises or sovereign IaaS cloud with provider APIs (Nova, Neutron, Cinder) that your team operates yourself."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a vendor-hosted cloud with managed SLAs, or a small team cannot staff 24/7 platform operations for the control plane."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full IaaS control and vendor independence, traded against operating Keystone, Nova, Neutron, and upgrades as a product."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The OpenStack Terraform provider manages networks, servers, and volumes through the OpenStack APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenStack Magnum provisions Kubernetes clusters, and Nova hosts the VMs Kubernetes nodes run on."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ansible"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ansible can automate OpenStack deployment and configuration tasks through its OpenStack modules."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["openstack_api_token", "cloud_admin_or_project_role", "outbound_network"]
  trust_notes: "Cloud-admin and application credentials are root-grade: scope projects/roles, protect Keystone tokens, and treat Horizon admin access as production control-plane access."
evidence:
  - id: "ev-001"
    claim: "The openstack/openstack repository publishes OpenStack under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/openstack/openstack"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenStack documentation covers Nova, Neutron, Cinder, Keystone, Horizon, Magnum, deployment, and release lifecycles."
    source_url: "https://docs.openstack.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official OpenStack releases page lists the 2026.2 Hibiscus release."
    source_url: "https://releases.openstack.org/"
    source_tier: "tier1_official_primary"
    version_scope: "2026.2"
    observed_at: "2026-12-15"
unknowns:
  - "Latest OpenStack codenamed release number is not pinned here; check releases.openstack.org and the release lifecycle before pinning."
spec:
  service_model: "iaas"
  self_hostable: true
  api_styles: ["REST", "CLI (openstackclient)", "Dashboard (Horizon)"]
  auth_methods: ["keystone_password", "token", "federated_identity"]
  regions_summary: "Self-operated anywhere you run it; multi-region means federating or replicating separate OpenStack control planes"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "VM images, volumes, and API-first resources are portable; Keystone identities, Neutron topology, and Magnum clusters need re-provisioning"
---

# OpenStack

## Overview
OpenStack is the Apache-2.0, community-governed IaaS platform for building private and public clouds on your own hardware. Core services compose into a cloud: Nova (compute), Neutron (networking), Cinder (block storage), Swift (object storage), Glance (images), Keystone (identity), Horizon (dashboard), and Magnum (Kubernetes clusters) — all exposed over REST APIs and operated via `openstackclient`, Terraform, or a vendor distribution such as Kolla-Ansible deployments.

## When to use
- You need an on-premises or sovereign IaaS cloud with provider APIs (Nova, Neutron, Cinder) that your team operates yourself.

## When to avoid
- You want a vendor-hosted cloud with managed SLAs, or a small team cannot staff 24/7 platform operations for the control plane.

## Installation and setup
Production installs use a deployment tool for a pinned release (for example Kolla-Ansible); day-to-day client auth is a `clouds.yaml` plus the OpenStack CLI:

```bash
pipx install python-openstackclient
openstack server list
openstack image list
```

## Configuration and usage
Clients select a cloud profile; operators manage projects, networks, and flavours through the same APIs:

```yaml
clouds:
  prod:
    auth:
      auth_url: https://keystone.example.org:5000/v3
      project_name: platform
    region_name: RegionOne
    interface: public
```

## Limitations and trade-offs
- You are the cloud provider: HA control planes, storage backends, and per-release upgrades are your operational burden.
- Service sprawl is real — debugging a VM touches Nova, Neutron, Cinder, Keystone, and the hypervisor together.

## Security and trust
- Restrict cloud-admin roles to a break-glass group; project credentials should never reach cluster-wide scope.
- Horizon and Keystone are high-value targets: enforce MFA-backed federation where possible and patch on the release cadence.

## Version notes
- OpenStack ships semiannual codenamed releases on a `major_minor` cadence here; the exact latest stable release is not pinned — check the releases site before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The openstack/openstack repository publishes OpenStack under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official OpenStack documentation covers Nova, Neutron, Cinder, Keystone, Horizon, Magnum, deployment, and release lifecycles. | docs.openstack.org | 2026-12-11 |

**Unknowns:** Latest OpenStack codenamed release number is not pinned here; check releases.openstack.org and the release lifecycle before pinning.
