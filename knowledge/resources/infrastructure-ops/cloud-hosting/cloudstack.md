---
schema_version: "2.0.0"
id: "tech:cloudstack"
record_revision: 2
kind: "cloud_service"
name: "Apache CloudStack"
aliases: []
summary: "Apache-2.0 open-source IaaS platform to build and operate your own public, private, or hybrid cloud with compute orchestration, networking, storage, accounts, UI, and a full REST API."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "self-hosted", "api-first", "iac", "containers"]
maintainer:
  name: "Apache Software Foundation"
  type: "foundation"
  url: "https://cloudstack.apache.org"
external_ids:
  github_repo: "apache/cloudstack"
links:
  official_site: "https://cloudstack.apache.org/"
  documentation: "https://docs.cloudstack.org/"
  repository: "https://github.com/apache/cloudstack"
  changelog: "https://github.com/apache/cloudstack/releases"
  pricing: null
  security_advisories: "https://github.com/apache/cloudstack/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform free to run; hypervisor hosts, storage/networking hardware, and operations are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream underpinning public/private clouds; CloudStack releases version independently of the hypervisors and templates it manages."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.23.0.0"
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: "2018-02-05"
fit:
  use_when:
    - statement: "You want to operate your own IaaS cloud (private cloud, service-provider cloud, or hybrid extension) with multi-tenancy, networking, and API-driven VM lifecycle on infrastructure you control."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a handful of VMs on a public cloud, prefer a fully managed Kubernetes platform, or cannot staff hypervisor/storage/network operations."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "A complete, vendor-neutral IaaS stack you own end to end, traded against operating management servers, hypervisor integration, templates, and upgrades yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:openstack"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-source IaaS platform alternative to OpenStack for teams preferring CloudStack's integrated UI/API/turnkey operations over OpenStack's component model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The CloudStack Kubernetes Service / Cluster API provider integrates Kubernetes clusters with CloudStack compute and networking."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "CloudStack provides an API compatible with AWS EC2 and S3 for organizations wishing to deploy hybrid clouds."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloudstack_api_keys", "hypervisor_credentials", "storage_credentials", "outbound_network"]
  trust_notes: "CloudStack admin/root API keys control every tenant VM and network: use scoped API keys per account, protect management-server and hypervisor credentials, and review templates/network offerings like production code."
evidence:
  - id: "ev-001"
    claim: "The apache/cloudstack repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/apache/cloudstack/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Apache CloudStack site/docs describe deploying and managing large VM networks as an IaaS platform with compute orchestration, networking-as-a-service, accounts, UI, CLI, and REST/EC2/S3-compatible APIs."
    source_url: "https://cloudstack.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official apache/cloudstack release 4.23.0.0 publishes CloudStack version 4.23.0.0."
    source_url: "https://github.com/apache/cloudstack/releases/tag/4.23.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.23.0.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official apache/cloudstack releases page publishes the CloudStack release history used for tracked majors."
    source_url: "https://github.com/apache/cloudstack/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache CloudStack site states CloudStack provides an API compatible with AWS EC2 and S3 for hybrid clouds."
    source_url: "https://cloudstack.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable CloudStack release and supported hypervisor/version matrix are not pinned here; check apache/cloudstack releases and official docs before building a cloud on it."
spec:
  service_model: "iaas"
  self_hostable: true
  api_styles: ["REST", "web UI", "CLI", "EC2/S3-compatible APIs"]
  auth_methods: ["api_keys", "oauth2", "sso"]
  regions_summary: "Self-operated zones/regions on your data centres; public-cloud regions belong to operators running CloudStack"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "VM templates/images (QCOW2/VHD/OVA) and your data are portable; CloudStack network offerings, accounts, and API wiring need re-provisioning elsewhere"
---

# Apache CloudStack

## Overview
Apache CloudStack is the Apache-2.0 open-source IaaS platform used by service providers and enterprises to run public, private, and hybrid clouds: compute orchestration over KVM/XenServer/VMware hypervisors, offer­ings/networks/storage, multi-tenant accounts, a web UI, CLI, and a full REST API (with EC2/S3-compatible APIs). It is the turnkey alternative when you want to *be* the cloud provider on hardware you control.

## When to use
- You want to operate your own IaaS cloud (private cloud, service-provider cloud, or hybrid extension) with multi-tenancy, networking, and API-driven VM lifecycle on infrastructure you control.

## When to avoid
- You only need a handful of VMs on a public cloud, prefer a fully managed Kubernetes platform, or cannot staff hypervisor/storage/network operations.

## Installation and setup
Deploy a CloudStack management server with its database and at least one hypervisor host per official installation guide, then create zones, pod/cluster, and primary/secondary storage:

```bash
# Per official CloudStack installation documentation for your distro/hypervisor; verify current steps there
sudo cloudstack-setup-databases cloudstack:secret@127.0.0.1 # example shape only; verify in official docs
# Create zone/pod/cluster and storage via UI/API before deploying the first VM
```

## Configuration and usage
Model zones, network offerings, and VM templates declaratively through the API so the cloud is reproducible, not click-built:

```
# Example API shape only; verify parameter names in official CloudStack API docs
# listTemplates templatefilter=featured
# deployVirtualMachine serviceofferingid=<id> templateid=<id> zoneid=<id> networkids=<id>
```

## Limitations and trade-offs
- You operate management servers, database, hypervisor/storage integration, templates, and upgrades; CloudStack is an operations commitment, not a VM rental.
- Ecosystem and managed add-ons are smaller than OpenStack/hyperscalers; specialised services (managed DB, queues, IAM depth) are build-or-buy on top.

## Security and trust
- Root/domain-admin API keys are cloud-root credentials: scope keys per account, rotate them, and never commit them to Git.
- Isolate management-server networks, patch hypervisors/templates promptly, and review network-offering/template changes — a bad template ships to every tenant.

## Version notes
- CloudStack follows semver with LTS/feature trains; the exact latest stable release is not pinned — check GitHub releases and the supported-hypervisor matrix before upgrading a cloud.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/cloudstack repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Apache CloudStack site/docs describe deploying and managing large VM networks as an IaaS platform with compute orchestration, networking-as-a-service, accounts, UI, CLI, and REST/EC2/S3-compatible APIs. | cloudstack.apache.org | 2026-12-11 |

**Unknowns:** Latest stable CloudStack release and supported hypervisor/version matrix are not pinned here; check apache/cloudstack releases and official docs before building a cloud on it.
