---
schema_version: "2.0.0"
id: "tech:fluid"
record_revision: 1
kind: "cloud_service"
name: "Fluid"
aliases: []
summary: "Runtime for AI workloads (by Clusy Inc.): runs/resumes Python training, fine-tuning, and simulation jobs on spot GPUs across clouds \u2014 pausing and moving jobs mid-run when capacity is reclaimed \u2014 or on your own connected cloud accounts."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "gpu-inference", "sandbox", "y-combinator"]
maintainer:
  name: "Clusy Inc"
  type: "company"
  url: "https://fluid.sh"
links:
  official_site: "https://fluid.sh"
  documentation: "https://fluid.sh/docs"
  repository: null
  changelog: null
  pricing: "https://fluid.sh/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Fluid Compute billed by the minute (CPU+RAM included): T4 $0.49/hr to H100 80GB $3.00/hr on rate card v8; BYO-cloud plans Free $0 ($300 compute/mo on your accounts), Team $1,200/mo ($10,000/yr), Dedicated custom."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 BYO-cloud: up to $300 compute/month on your own AWS/GCP/Azure/Modal, single-process save/move/resume, no card, no time limit."
    - name: "Team"
      price_usd_month: 1200
      summary: "$1,200/month (or $10,000/year): $20,000 compute/month, distributed training, enterprise cloud connections, shared workspace."
    - name: "Dedicated"
      price_usd_month: null
      summary: "Custom: Fluid deployed in your cloud/cluster/datacenter with your regions, compliance, and hardware rules; SOC 2 Type I on request."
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
    - statement: "Long Python GPU jobs (PyTorch/JAX/TensorFlow) that should survive spot reclaims by saving state (random state included) and resuming on cheaper/different GPUs or clouds."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need committed reserved capacity with no migration, or non-Python workloads Fluid does not save/move (distributed training needs Team)."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Spot-price portability and resume traded against per-minute compute billing and Fluid's save/move machinery in your job loop (multi-node moves live without checkpoints on AWS/GCP)."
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
    claim: "Official site: Fluid is by Clusy Inc, the runtime for AI workloads on spot GPUs with pause/resume across clouds, Fluid Compute or your own cloud; backed by Y Combinator."
    source_url: "https://fluid.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing: per-minute GPU rates (T4 $0.49/hr ... H100 $3.00/hr), Free/Team ($1,200/mo)/Dedicated BYO-cloud plans with compute allowances."
    source_url: "https://fluid.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Fluid in the Winter 2027 batch."
    source_url: "https://www.ycombinator.com/companies/fluid"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:fluid: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:fluid: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:fluid: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:fluid: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:fluid: license.spdx (source: https://fluid.sh/pricing).'
    source_url: https://fluid.sh/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "paas"
  self_hostable: true
  api_styles: ["CLI", "REST API"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type I (Dedicated, on request)"]
  sla_uptime: null
  free_tier_limits: "Free BYO plan includes $300 compute/month on your own cloud accounts"
  data_portability: "Jobs save mid-run and move between GPUs/clouds; your cloud bills/credits apply on BYO plans"
---

# Fluid

## Overview
Runtime for AI workloads (by Clusy Inc.): runs/resumes Python training, fine-tuning, and simulation jobs on spot GPUs across clouds — pausing and moving jobs mid-run when capacity is reclaimed — or on your own connected cloud accounts.

## When to use
- Long Python GPU jobs (PyTorch/JAX/TensorFlow) that should survive spot reclaims by saving state (random state included) and resuming on cheaper/different GPUs or clouds.

## When to avoid
- You need committed reserved capacity with no migration, or non-Python workloads Fluid does not save/move (distributed training needs Team).

## Installation and setup
```bash
fluid run train.py --chip A100 --project demo
```

## Configuration and usage
Pick Fluid Compute (prepaid credit, per-minute rates) or connect your own AWS/GCP/Azure/Modal/Lambda and pay your provider. Check rates/balance with `fluid rates` / `fluid balance`; coding agents (Claude Code, Codex, Cursor) can launch/move jobs via the SKILL.md setup.

## Limitations and trade-offs
- Only computing time is billed (boot/moves/waiting free), rounded up to whole minutes per job.
- At plan compute limits, running/saved jobs continue but no new jobs start until next month or an upgrade.
- Spot-price portability and resume traded against per-minute compute billing and Fluid's save/move machinery in your job loop (multi-node moves live without checkpoints on AWS/GCP).

## Security and trust
- On Dedicated, credentials/checkpoints/records never leave your account/cluster; on BYO plans your cloud keys stay with your provider accounts.
- A coding agent never buys: purchase is owner-only via Stripe checkout on the billing page.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: Fluid is by Clusy Inc, the runtime for AI workloads on spot GPUs with pa... | fluid.sh | 2026-12-12 |
| `ev-002` | Official pricing: per-minute GPU rates (T4 $0.49/hr ... H100 $3.00/hr), Free/Team ($1,2... | fluid.sh | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Fluid in the Winter 2027 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here.
