---
schema_version: "2.0.0"
id: "tech:exoscale"
record_revision: 2
kind: "cloud_service"
name: "Exoscale"
aliases: []
summary: "European cloud provider offering IaaS compute, storage, block storage, and networking plus SOS object storage and managed Kubernetes through API, CLI, Terraform provider, and console, with regions chiefly in Europe."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first", "containers"]
maintainer:
  name: "Exoscale"
  type: "company"
  url: "https://www.exoscale.com/"
links:
  official_site: "https://www.exoscale.com/"
  documentation: "https://docs.exoscale.com/"
  repository: null
  changelog: null
  pricing: "https://www.exoscale.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed by instance, storage, and network usage; current prices belong on official Exoscale pricing pages and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Hobbyist
      price_usd_month: null
      summary: 'Managed PostgreSQL, MySQL, OpenSearch, and Valkey tier; billed hourly by selected configuration, with daily backups. Limits and resources vary by configuration; PostgreSQL/MySQL include a 2 GB option, OpenSearch a 1-node option, and Valkey '
    - name: Premium
      price_usd_month: null
      summary: Managed PostgreSQL, MySQL, Kafka, ClickHouse, OpenSearch, and Valkey tier; billed hourly by selected configuration, with daily backups. Limits and resources vary by service and configuration; Premium PostgreSQL/MySQL use 2 replicas, and Kaf
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; API/CLI/Terraform provider clients release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want European-hosted IaaS (VMs, block/object storage, private networks, managed Kubernetes) with strong API/CLI/Terraform automation and EU data-residency options."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hyperscaler-breadth catalogue (global managed ML, serverless, and database services everywhere) or premium capacity/regions outside Exoscale's footprint."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "EU-centric, API-clean IaaS with predictable usage billing, traded against a narrower service catalogue and region list than AWS/Azure/GCP."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Exoscale resources can be provisioned through its Terraform provider and API/CLI automation per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:scaleway"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "European cloud alternative to Scaleway for teams comparing IaaS pricing, regions, managed Kubernetes, and API automation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:linode"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Linode is another hourly-billed cloud VPS provider competing with Exoscale compute instances."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "ssh_keys", "outbound_network"]
  trust_notes: "Exoscale API keys can create and delete infrastructure: scope one key per project, store keys only in secret storage, and keep network rules in reviewed IaC."
evidence:
  - id: "ev-001"
    claim: "Official Exoscale site describes cloud computing, storage, networking, and SOS object storage with API/CLI access and European data centres; exact prices/regions are not pinned here."
    source_url: "https://www.exoscale.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Exoscale documentation covers its REST API, exo CLI, Terraform provider, compute instances, security groups, object storage, and managed Kubernetes (SOS/SKS) workflows."
    source_url: "https://docs.exoscale.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Exoscale pricing page lists pay-as-you-go prices for its proprietary hosted cloud computing and storage services."
    source_url: "https://www.exoscale.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current instance types, GPU/accelerator availability, region list, and prices change over time; check official Exoscale docs/pricing before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI", "web console", "Terraform provider"]
  auth_methods: ["api_token", "ssh_keys"]
  regions_summary: "European data-centre regions (e.g. CH/DE/FR); exact current list belongs on official Exoscale docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "VM images, block volumes, and S3-compatible object data are portable; Exoscale networking, security groups, and managed-Kubernetes wiring need re-provisioning elsewhere"
---

# Exoscale

## Overview
Exoscale is a Swiss/European cloud IaaS provider: Elastic Compute instances, Block Storage, SOS object storage, private networking/security groups, and SKS managed Kubernetes, all driven through a clean REST API, the `exo` CLI, Terraform provider, and web console. It targets teams wanting EU-hosted, API-first infrastructure without hyperscaler catalogue sprawl.

## When to use
- You want European-hosted IaaS (VMs, block/object storage, private networks, managed Kubernetes) with strong API/CLI/Terraform automation and EU data-residency options.

## When to avoid
- You need a hyperscaler-breadth catalogue (global managed ML, serverless, and database services everywhere) or premium capacity/regions outside Exoscale's footprint.

## Installation and setup
Create an account and a scoped API key (store it only in secret storage), install the `exo` CLI per official docs, then verify access:

```bash
export EXOSCALE_API_KEY="…" # from secret storage, never committed
export EXOSCALE_API_SECRET="…"
exo --version # example; verify CLI install/flags in official Exoscale docs
```

## Configuration and usage
Provision declaratively and keep security-group/SSH settings in reviewed code rather than console clicks:

```
# Example Terraform shape only; verify provider/resource names in official Exoscale Terraform docs
resource "exoscale_compute_instance" "web" {
  zone        = "<zone>"       # pick from official region/zone list
  instance_pool_id = ""        # verify current fields in provider docs
}
```

## Limitations and trade-offs
- Narrower than hyperscalers: many managed databases, AI, and serverless add-on services are absent or thinner, so stacks are more self-operated.
- Region/zone and instance-type availability varies; check capacity and GPU options per zone before committing architecture.

## Security and trust
- Treat API keys as infrastructure-root: one key per project/automation, rotated, never committed to Git or baked into images.
- Harden fresh instances immediately (default-deny security groups, key-only SSH, patching); public cloud IPs are scanned within minutes.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; `exo` CLI and Terraform provider releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Exoscale site describes cloud computing, storage, networking, and SOS object storage with API/CLI access and European data centres; exact prices/regions are not pinned here. | exoscale.com | 2026-12-11 |
| `ev-002` | Official Exoscale documentation covers its REST API, exo CLI, Terraform provider, compute instances, security groups, object storage, and managed Kubernetes (SOS/SKS) workflows. | docs.exoscale.com | 2026-12-11 |

**Unknowns:** Exact current instance types, GPU/accelerator availability, region list, and prices change over time; check official Exoscale docs/pricing before budgeting.
