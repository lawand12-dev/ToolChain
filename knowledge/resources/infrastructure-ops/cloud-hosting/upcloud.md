---
schema_version: "2.0.0"
id: "tech:upcloud"
record_revision: 2
kind: "cloud_service"
name: "UpCloud"
aliases: []
summary: "European IaaS cloud from UpCloud providing virtual servers, managed storage, networking, and Kubernetes through a REST API, upcloud-cli, and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "UpCloud"
  type: "company"
  url: "https://upcloud.com"
external_ids:
  github_repo: "UpCloudLtd/upcloud-cli"
links:
  official_site: "https://upcloud.com/"
  documentation: "https://developers.upcloud.com/"
  repository: "https://github.com/UpCloudLtd/upcloud-cli"
  changelog: "https://github.com/UpCloudLtd/upcloud-cli/releases"
  pricing: "https://upcloud.com/pricing/"
  security_advisories: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud service billed per server size, storage, and add-ons; the upcloud-cli client is open source but current service prices are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Starter
      price_usd_month: null
      summary: Cloud Server plan, billed by the starting hour (maximum 28 days/month); 1–16 GB memory, 1–4 CPU cores, 10–50 GB standard storage.
    - name: Premium
      price_usd_month: null
      summary: Cloud Server plan, billed by the starting hour (maximum 28 days/month); 1–512 GB memory, 1–80 CPU cores, 25–500 GB MaxIOPS storage.
    - name: Cloud Native
      price_usd_month: null
      summary: Cloud Server plan, billed by the starting hour (maximum 28 days/month); 4–512 GB memory, 1–80 CPU cores; compute and storage priced separately.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously under UpCloud branding; upcloud-cli is an open-source client, but the cloud service license is recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 3.37.0
  lts: null
  tracked_majors:
  - major: "3"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "You want fast European cloud VMs with managed storage, networking, and load balancing managed by API, CLI, or Terraform without a hyperscaler catalogue."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a broad hyperscaler catalogue of managed AI, serverless, or industry-specific services under one vendor contract."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Performance-oriented European IaaS and a simple API, traded against a narrower managed-service catalogue than AWS, GCP, or Azure."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The UpCloud Terraform provider manages servers, storage, networks, and firewalls through the UpCloud API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "UpCloud servers commonly host clusters directly or via its managed Kubernetes offering (UKS)."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:digitalocean"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are cloud hosting platforms offering virtual servers; UpCloud is Finland-based while DigitalOcean serves a global customer base."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "UpCloud API tokens can create and delete servers and storage: use per-subaccount/per-project tokens, keep them out of Git, and review firewall rules in code review."
evidence:
  - id: "ev-001"
    claim: "Official UpCloud site describes its cloud servers, pricing, and locations; specific current prices are not pinned in this entry."
    source_url: "https://upcloud.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official UpCloud developer documentation covers the API, upcloud-cli, servers, storage, networking, and managed Kubernetes."
    source_url: "https://developers.upcloud.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official UpCloudLtd/upcloud-cli LICENSE file states the MIT license terms."
    source_url: "https://raw.githubusercontent.com/UpCloudLtd/upcloud-cli/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official UpCloudLtd/upcloud-cli release v3.37.0 confirms upcloud-cli version 3.37.0."
    source_url: "https://github.com/UpCloudLtd/upcloud-cli/releases/tag/v3.37.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.37.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:upcloud: pricing.tiers (source: https://upcloud.com/pricing/).'
    source_url: https://upcloud.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, server plans, and location list change over time; check official UpCloud pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI (upcloud-cli)"]
  auth_methods: ["api_token"]
  regions_summary: "Locations mainly in Europe and the Americas; exact current list belongs on official UpCloud docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Linux VMs and images are portable; managed networking, storage, and firewall wiring need re-provisioning"
---

# UpCloud

## Overview
UpCloud is a proprietary European IaaS cloud: virtual servers with managed block storage, private networking,
firewalls, load balancers, and a managed Kubernetes service, all driven by a REST API, the `upcloud-cli` CLI,
Terraform, and a web console. It positions on fast NVMe-backed VMs and a simpler catalogue than the hyperscalers, with
data centres concentrated in Europe.

## When to use
- You want fast European cloud VMs with managed storage, networking, and load balancing managed by API, CLI, or Terraform without a hyperscaler catalogue.

## When to avoid
- You need a broad hyperscaler catalogue of managed AI, serverless, or industry-specific services under one vendor contract.

## Installation and setup
Create an API token in the UpCloud control panel, store it only in your secret manager, then configure the CLI:

```bash
upcloud-cli server list
upcloud-cli server create --hostname web-1 --plan 1xCPU-2GB
upcloud-cli server list
```

## Configuration and usage
Create servers with an explicit plan, zone, and template image; manage fleets in Terraform where possible:

```bash
upcloud-cli server create --hostname web-1 --zone fi-hel1 --plan 2xCPU-4GB --template ubuntu-24.04
upcloud-cli firewall list --server web-1
```

## Limitations and trade-offs
- Catalogue is deliberately narrower than a hyperscaler: expect to operate more of your database, backup, and security stack yourself.
- Zone and plan availability varies; check the live catalogue before committing capacity or compliance-critical locations.

## Security and trust
- Scope API tokens narrowly per project/automation and rotate them; a token can delete servers and storage.
- Put firewall rules and key-only SSH on every server at creation; fresh VMs are internet-scanned within minutes.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; upcloud-cli releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official UpCloud site describes its cloud servers, pricing, and locations; specific current prices are not pinned in this entry. | upcloud.com | 2026-12-11 |
| `ev-002` | Official UpCloud developer documentation covers the API, upcloud-cli, servers, storage, networking, and managed Kubernetes. | developers.upcloud.com | 2026-12-11 |

**Unknowns:** Exact current prices, server plans, and location list change over time; check official UpCloud pricing and docs before budgeting.
