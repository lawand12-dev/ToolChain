---
schema_version: "2.0.0"
id: "tech:equinix-metal"
record_revision: 1
kind: "cloud_service"
name: "Equinix Metal"
aliases: ["Packet (legacy branding)"]
summary: "Bare-metal IaaS from Equinix providing single-tenant physical servers on demand in Equinix metros, managed through a REST API, CLI, and console without virtualisation layers."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Equinix"
  type: "company"
  url: "https://www.equinix.com"
links:
  official_site: "https://metal.equinix.com/"
  documentation: "https://docs.equinix.com/metal/"
  repository: null
  changelog: null
  pricing: "https://metal.equinix.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary bare-metal cloud billed per server per hour/month plus add-ons; current prices belong on official Equinix Metal pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted bare-metal service rolls continuously; API and CLI clients release independently and are not pinned."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need dedicated single-tenant physical servers provisioned in minutes in a metro, without hypervisor neighbours or noisy-neighbour performance variance."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a broad managed catalogue (serverless, managed databases, SaaS tooling) or per-second elastic virtual machines instead of whole physical hosts."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Predictable bare-metal performance and direct hardware access, traded against whole-server minimums and a metro-by-metro footprint."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Equinix Metal Terraform provider provisions devices, projects, VLANs, and facilities through the Metal API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Metal devices are plain Linux hosts commonly run as container, HPC, or cluster node capacity."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Project API tokens can provision and delete physical servers: scope one token per project, keep facility and OS-image changes in reviewed IaC, and treat outbound network access as production reach."
evidence:
  - id: "ev-001"
    claim: "Official Equinix Metal site describes on-demand bare-metal servers and pricing; specific current prices are not pinned in this entry."
    source_url: "https://metal.equinix.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Equinix Metal documentation covers the API, CLI, device provisioning, operating system images, networking features, and metros."
    source_url: "https://docs.equinix.com/metal/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:equinix-metal: license.spdx (source: https://www.equinix.com/about/legal/terms).'
    source_url: https://www.equinix.com/about/legal/terms
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact device plans, metro availability, and current prices change over time; check official Equinix Metal pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: "Equinix metros in the Americas, Europe, and Asia-Pacific; exact current list belongs on official Equinix Metal docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard OS images and data are portable; metro networking, VLAN, and facility-specific wiring need re-provisioning"
---

# Equinix Metal

## Overview
Equinix Metal is a proprietary bare-metal IaaS offering from Equinix: single-tenant physical servers provisioned on
demand in Equinix metros, managed through a REST API, CLI, and console. There is no hypervisor between your workload
and the hardware, which suits performance-sensitive, compliance-sensitive, or GPU/host-level workloads that cannot
tolerate virtualisation neighbours. Capacity comes in whole devices per facility rather than elastic virtual machines.

## When to use
- You need dedicated single-tenant physical servers provisioned in minutes in a metro, without hypervisor neighbours or noisy-neighbour performance variance.

## When to avoid
- You want a broad managed catalogue (serverless, managed databases, SaaS tooling) or per-second elastic virtual machines instead of whole physical hosts.

## Installation and setup
Create a project and a scoped API token in the console, keep the token only in your secret manager, then verify API
access from the CLI:

```bash
# metal is the Equinix Metal CLI (install from your OS package manager or GitHub releases)
metal projects list
metal devices list -p $PROJECT_ID
```

## Configuration and usage
Provision a device in a named facility with a public IPv4 address and a boot image; manage fleets in Terraform for
repeatability:

```bash
metal device create -p $PROJECT_ID -h web-1 -P c3.small.x86 -O ubuntu_22_04 -f da14
metal devices get -p $PROJECT_ID $DEVICE_ID
```

## Limitations and trade-offs
- Whole-server granularity means small or bursty workloads pay for idle physical capacity that virtualised clouds would pack away.
- Metro footprint and device-type availability vary by facility; committed capacity needs checking against the live catalogue.

## Security and trust
- Treat API tokens as infrastructure-root credentials: one token per project/automation, rotated, never committed to Git.
- Apply host firewalls and key-only SSH from first boot; a bare-metal host has no cloud security group in front of it by default.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; API client releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Equinix Metal site describes on-demand bare-metal servers and pricing; specific current prices are not pinned in this entry. | metal.equinix.com | 2026-12-11 |
| `ev-002` | Official Equinix Metal documentation covers the API, CLI, device provisioning, operating system images, networking features, and metros. | docs.equinix.com | 2026-12-11 |

**Unknowns:** Exact device plans, metro availability, and current prices change over time; check official Equinix Metal pricing and docs before budgeting.
