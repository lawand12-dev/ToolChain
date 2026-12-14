---
schema_version: "2.0.0"
id: "tech:isoquant"
record_revision: 1
kind: "cloud_service"
name: "Isoquant"
aliases: []
summary: "Inference cloud whose auto-research agents continuously optimize the full serving stack (kernels, memory, decoding, caching, scheduling) for your workload, serving open models at very high throughput/low latency plus dedicated tuned endpoints."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["managed-saas", "gpu-inference", "llm-api", "y-combinator"]
maintainer:
  name: "Isoquant"
  type: "company"
  url: "https://isoquant.ai"
links:
  official_site: "https://isoquant.ai"
  documentation: "https://isoquant.ai/docs"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Inference billed per million tokens at model rates listed on isoquant.ai/companies; no fixed monthly subscription price is published there."
  status: "unknown"
  evidence_ids: ["ev-002","ev-009"]
  tiers:
    - name: Usage-based tokens
      price_usd_month: null
      summary: USD per 1M tokens by model on the official companies page; monthly total depends on usage, so price_usd_month is null.
platforms: ["cloud"]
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
    - statement: "You serve latency-sensitive open-model workloads (e.g. Kimi, DeepSeek, Qwen, GLM, Nemotron) and want continuously tuned inference instead of a generic endpoint."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need self-hosted inference you operationally control end-to-end, or published per-token list pricing before any conversation."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Workload-tuned speed/efficiency traded against opaque pricing and dependence on Isoquant's optimization loop and hardware choices."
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
    claim: "Official site: ultra-fast inference optimized for your workload, dedicated continuously optimized endpoints, model catalog, SOC 2 in progress."
    source_url: "https://isoquant.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs site hosts the Isoquant API reference (loaded client-side) linked as API reference from the homepage."
    source_url: "https://isoquant.ai/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator page lists Isoquant in Fall 2026 as a self-optimizing inference cloud tuned per customer workload/hardware."
    source_url: "https://www.ycombinator.com/companies/isoquant"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:isoquant: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:isoquant: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:isoquant: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:isoquant: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:isoquant: license.spdx (source: https://isoquant.ai/terms).'
    source_url: https://isoquant.ai/terms
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: pricing model set to usage_based from official pricing page (source: https://isoquant.ai/companies). Isoquant''s official companies page lists USD-per-1M-token prices for served models such as DeepSeek V4.1 Flash 1017 Fast and GLM-5.3…'
    source_url: https://isoquant.ai/companies
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Per-token or dedicated-endpoint dollar prices were not published on fetched pages."
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Hosted endpoints only on fetched pages; dedicated deployments are tuned with Isoquant"
---

# Isoquant

## Overview
Inference cloud whose auto-research agents continuously optimize the full serving stack (kernels, memory, decoding, caching, scheduling) for your workload, serving open models at very high throughput/low latency plus dedicated tuned endpoints.

## When to use
- You serve latency-sensitive open-model workloads (e.g. Kimi, DeepSeek, Qwen, GLM, Nemotron) and want continuously tuned inference instead of a generic endpoint.

## When to avoid
- You need self-hosted inference you operationally control end-to-end, or published per-token list pricing before any conversation.

## Installation and setup
```bash
# Get an API key from the console, then call the API per the reference docs:
# https://console.isoquant.ai/auth/login  |  https://isoquant.ai/docs
```

## Configuration and usage
Send requests to Isoquant's hosted inference API for supported models, or book a custom dedicated endpoint tuned to your workload and hardware.

## Limitations and trade-offs
- No published per-token prices on fetched pages.
- SOC 2 is listed as 'in progress' on the official site, not completed.
- Workload-tuned speed/efficiency traded against opaque pricing and dependence on Isoquant's optimization loop and hardware choices.

## Security and trust
- Workloads/prompts go to Isoquant's hosted API; confirm data-handling terms before sending sensitive traffic.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: ultra-fast inference optimized for your workload, dedicated continuously... | isoquant.ai | 2026-12-12 |
| `ev-002` | Official docs site hosts the Isoquant API reference (loaded client-side) linked as API ... | isoquant.ai | 2026-12-12 |
| `ev-003` | Official Y Combinator page lists Isoquant in Fall 2026 as a self-optimizing inference c... | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Per-token or dedicated-endpoint dollar prices were not published on fetched pages. Proprietary service license terms were not pinned here.
