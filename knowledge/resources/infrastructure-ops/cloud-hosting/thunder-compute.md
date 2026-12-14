---
schema_version: "2.0.0"
id: "tech:thunder-compute"
record_revision: 2
kind: "cloud_service"
name: "Thunder Compute"
aliases: []
summary: "GPU cloud billed by the minute/second: persistent SSH GPU instances (A6000 to H100) and isolated sandboxes for agents/short jobs, with snapshots and no egress fees."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "gpu-inference", "cli-first", "api-first", "y-combinator"]
maintainer:
  name: "Thunder Compute"
  type: "company"
  url: "https://www.thundercompute.com"
links:
  official_site: "https://www.thundercompute.com"
  documentation: "https://www.thundercompute.com/docs"
  repository: null
  changelog: null
  pricing: "https://www.thundercompute.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Per-minute GPU instances: RTX A6000 $0.35/hr, L40 $0.79/hr, A100 80GB $1.09/hr, H100 SXM $3.20/hr. Sandboxes billed per second; no egress fees."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'GPU instances billed per minute by GPU/hour: RTX A6000 $0.35/hr, L40 $0.79/hr, A100 80GB $1.09/hr, H100 SXM $3.20/hr; sandboxes billed per second.'
platforms: ["cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted GPU cloud rolls continuously; instances are billed per minute only while running, snapshots billed separately."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need GPU machines by the hour (training, inference, fine-tuning) that you can SSH into in minutes, without hyperscaler pricing."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want short isolated sandbox jobs billed per second, with snapshots to keep disk between runs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require committed-use/reserved capacity contracts or a specific hyperscaler region/compliance footprint not listed here."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple per-minute GPU pricing and no egress fees, traded against on-demand availability (a GPU type can be sold out)."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:runpod"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Thunder Compute rents persistent SSH GPU instances billed by the minute or second, while RunPod rents on-demand GPUs by the hour for training, inference and ephemeral pods."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["account_credentials", "ssh_keys", "outbound_https"]
  trust_notes: "Workloads and data run on vendor instances; use scoped API tokens/SSH keys and snapshot/delete disks you no longer need."
evidence:
  - id: "ev-001"
    claim: "Official site/docs describe persistent GPU instances ready to SSH into in minutes, plus sandboxes for short isolated jobs with or without GPU."
    source_url: "https://www.thundercompute.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists per-GPU-hour rates: A6000 $0.35, L40 $0.79, A100 80GB $1.09, H100 SXM $3.20; snapshots $0.05/GB/mo, egress $0.00/GB."
    source_url: "https://www.thundercompute.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Thunder Compute in the Summer 2024 batch."
    source_url: "https://www.ycombinator.com/companies/thunder-compute"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:thunder-compute: license.spdx (source: https://www.thundercompute.com/pricing).'
    source_url: https://www.thundercompute.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms, regions, and reserved/volume pricing were not pinned here."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST API", "CLI", "SSH"]
  auth_methods: ["account_login", "api_key", "ssh_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Snapshots/instance disks are provider-hosted; workloads are standard VMs/SSH machines"
---

# Thunder Compute

## Overview
Thunder Compute is a GPU cloud billed by the minute. Persistent instances (RTX A6000, L40, A100 80GB, H100 SXM) are ready to SSH into in minutes, and sandboxes provide short, isolated jobs billed per second with or without a GPU. Instance disks and snapshots keep data between runs, and there are no data-egress fees.

## When to use
- You need GPU machines by the hour (training, inference, fine-tuning) that you can SSH into in minutes, without hyperscaler pricing.
- You want short isolated sandbox jobs billed per second, with snapshots to keep disk between runs.

## When to avoid
- You require committed-use/reserved capacity contracts or a specific hyperscaler region/compliance footprint not listed here.

## Installation and setup
Create an account, launch an instance from the console or CLI, and connect over SSH:

```bash
# Launch at https://console.thundercompute.com — see docs at thundercompute.com/docs (CLI quickstart)
```

## Configuration and usage
Pick GPU type/count, vCPUs, RAM, and disk; instances bill per minute only while running (extra vCPU $0.04/hr, disk first 100 GB per GPU included, snapshots $0.05/GB/mo). Published list prices checked Dec 11, 2026 on the pricing page: A6000 $0.35/hr, L40 $0.79/hr, A100 80GB $1.09/hr, H100 SXM $3.20/hr per GPU.

## Limitations and trade-offs
- Simple per-minute GPU pricing and no egress fees, traded against on-demand availability (a GPU type can be sold out).
- No clean monthly plans are published; costs follow actual runtime, extra vCPUs, disk, and snapshots.

## Security and trust
- Workloads and data run on vendor instances; use scoped credentials/SSH keys.
- Stop instances and delete snapshots you no longer need to stop billing and reduce data exposure.

## Version notes
- The hosted platform is `unversioned` here; GPU catalogue and prices change over time and are not pinned beyond the fetched page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GPU instances and sandboxes | thundercompute.com/pricing | 2026-12-12 |
| `ev-002` | Per-GPU-hour rates, snapshots, $0 egress | thundercompute.com/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2024 company page | ycombinator.com/companies/thunder-compute | 2026-12-12 |

**Unknowns:** Proprietary service license terms, regions, and reserved/volume pricing were not pinned here.
