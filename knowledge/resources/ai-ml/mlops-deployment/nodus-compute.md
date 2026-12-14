---
schema_version: "2.0.0"
id: "tech:nodus-compute"
record_revision: 1
kind: "cloud_service"
name: "Nodus Compute"
aliases: []
summary: "Compute platform that runs training/RL, agent sandboxes, and inference on shared GPU capacity \u2014 including your own idle machines via BYOCompute \u2014 with checkpoint-resume for interrupted runs."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["managed-saas", "gpu-inference", "fine-tuning", "y-combinator"]
maintainer:
  name: "Nodus Compute"
  type: "company"
  url: "https://www.nodus-compute.ai"
links:
  official_site: "https://www.nodus-compute.ai"
  documentation: "https://www.nodus-compute.ai/docs"
  repository: null
  changelog: null
  pricing: "https://nodus-compute.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hourly pay-as-you-go by configuration: official pricing page lists CPU+RAM supply from $0.0075/hr (1 vCPU/1 GiB) up; GPU rates are listed per configuration on the same page (loaded dynamically). Reserved compute is quoted via the site."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'GPU compute USD/hour (Nodus supply): H100 SXM $2.600, A100 80GB $1.090, L40S $0.793, H200 SXM $3.593, B200 $5.500; CPU/memory from $0.0075/hr.'
platforms: ["cloud", "linux"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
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
    - statement: "You have idle GPUs (or want on-demand GPU capacity) and want training, RL, agent sandboxes, and inference scheduled onto compatible shared hardware with resume-from-checkpoint."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need dedicated single-tenant GPUs with fixed hardware isolation, or a general CPU cloud rather than GPU-centric scheduling."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Higher utilization and lower cost per GPU-hour from shared capacity, traded against multi-tenant scheduling behaviour and BYOCompute sharing of idle capacity to other teams (for credits)."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:boxes-dev
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site: one place to run training, agent sandboxes, and inference, plus BYOCompute/Liquid Capacity and reserved compute."
    source_url: "https://www.nodus-compute.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists CPU+memory supply rates per hour (e.g. 1 vCPU/1 GiB $0.0075/hr, 4 vCPU/16 GiB $0.1054/hr) and GPU configurations."
    source_url: "https://nodus-compute.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Nodus Compute in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/nodus-compute"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:nodus-compute: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:nodus-compute: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:nodus-compute: collection yc-agent-runtime-startups co-listing (catalog index) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:nodus-compute: collection yc-agent-runtime-startups co-listing (catalog index) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:nodus-compute: license.spdx (source: https://nodus-compute.ai/pricing).'
    source_url: https://nodus-compute.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current GPU hourly prices load dynamically and were not pinned here."
  - "Proprietary platform license terms were not pinned here."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST API", "console"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Checkpoints allow interrupted runs to resume; enrolled BYO machines remain yours"
---

# Nodus Compute

## Overview
Compute platform that runs training/RL, agent sandboxes, and inference on shared GPU capacity — including your own idle machines via BYOCompute — with checkpoint-resume for interrupted runs.

## When to use
- You have idle GPUs (or want on-demand GPU capacity) and want training, RL, agent sandboxes, and inference scheduled onto compatible shared hardware with resume-from-checkpoint.

## When to avoid
- You need dedicated single-tenant GPUs with fixed hardware isolation, or a general CPU cloud rather than GPU-centric scheduling.

## Installation and setup
```bash
# Create an account in the Nodus console, then follow the quickstart:
# https://www.nodus-compute.ai/docs/getting-started/
```

## Configuration and usage
Bring code for training, agents, or inference; Nodus places work on compatible GPUs. BYOCompute runs jobs on your own machines first; Liquid Capacity lends eligible idle compute for credits.

## Limitations and trade-offs
- GPU hourly prices load dynamically on the pricing page; only CPU+memory rates were pinned here.
- Shared-capacity scheduling differs from owning reserved capacity outright.
- Higher utilization and lower cost per GPU-hour from shared capacity, traded against multi-tenant scheduling behaviour and BYOCompute sharing of idle capacity to other teams (for credits).

## Security and trust
- Your jobs run on Nodus-operated or enrolled machines; review the security page and pool terms before enrolling hardware.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: one place to run training, agent sandboxes, and inference, plus BYOCompu... | www.nodus-compute.ai | 2026-12-12 |
| `ev-002` | Official pricing page lists CPU+memory supply rates per hour (e.g. 1 vCPU/1 GiB $0.0075... | nodus-compute.ai | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Nodus Compute in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Exact current GPU hourly prices load dynamically and were not pinned here. Proprietary platform license terms were not pinned here.
