---
schema_version: "2.0.0"
id: "tech:luminal"
record_revision: 3
kind: "cloud_service"
name: "Luminal"
aliases: ["Luminal AI"]
summary: "Compiled inference serving API that serves models on GPUs/accelerators with per-token pricing, paired with an open-source Rust inference compiler SDK (dual MIT/Apache-2.0)."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["managed-saas", "gpu-inference", "llm-api", "compiler", "rust", "y-combinator"]
maintainer:
  name: "Luminal AI"
  type: "company"
  url: "https://www.luminal.com"
external_ids:
  github_repo: "luminal-ai/luminal"
links:
  official_site: "https://www.luminal.com"
  documentation: "https://www.luminal.com/docs"
  repository: "https://github.com/luminal-ai/luminal"
  changelog: null
  pricing: "https://www.luminal.com/pricing"
  security_advisories: null
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "usage_based"
  summary: "Pay-as-you-go per token, no subscription or minimum commitment; e.g. DeepSeek Fast $0.4275/M input, $1.71/M output. Minimum top-up $50, credit does not expire."
  status: "verified"
  evidence_ids: ["ev-003"]
  tiers:
    - name: Pay as you go
      price_usd_month: null
      summary: 'Usage-based: text is billed per million tokens and images per returned image; no subscription or minimum commitment. Default limits: 80 text requests/minute, no default token-per-minute cap, 10 requests/second burst; images: 60 requests/min'
platforms: ["cloud", "linux", "macos", "browser"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted serving API is proprietary; the luminal-ai/luminal compiler SDK is dual-licensed MIT OR Apache-2.0."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: '0.2'
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want a hosted per-token inference API on compiled kernels without operating GPU serving infrastructure."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "You want to experiment with the open-source Rust inference compiler locally via torch.compile backend or its tensor API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-hosted serving stack under a single OSI license for the hosted service itself."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Compiled serving can be faster/cheaper per token, traded against hosted-model availability and provider rate limits."
      evidence_ids: ["ev-003"]
relationships:
  - target_id: "tech:vllm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Luminal serves models on GPUs through a compiled inference API with per-token pricing, while vLLM is a high-throughput GPU serving engine using PagedAttention and continuous batching."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:tensorrt-llm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Luminal is a compiled inference engine while TensorRT-LLM optimizes LLM inference for NVIDIA GPUs."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:text-generation-inference"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Luminal and Text Generation Inference both serve large language models, with different compilation and serving approaches."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_https"]
  trust_notes: "Prompts and completions traverse the hosted API; the open-source compiler can be run locally for workloads that cannot leave your machines."
evidence:
  - id: "ev-001"
    claim: "Official site describes Luminal compiled inference serving; pricing page documents per-token/per-image API accounts."
    source_url: "https://www.luminal.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "GitHub repo luminal-ai/luminal carries LICENSE-APACHE and LICENSE-MIT (dual MIT OR Apache-2.0) and describes a high-performance inference compiler in Rust."
    source_url: "https://github.com/luminal-ai/luminal"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official pricing page lists live per-million-token rates (e.g. DeepSeek Fast $0.4275 input / $1.71 output per M), $50 minimum top-up, and default 80 RPM text limit."
    source_url: "https://www.luminal.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Y Combinator directory page lists Luminal in the Summer 2025 batch."
    source_url: "https://www.ycombinator.com/companies/luminal"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official luminal-ai/luminal release 0.2 confirms latest stable version 0.2."
    source_url: "https://github.com/luminal-ai/luminal/releases/tag/0.2"
    source_tier: "tier1_official_primary"
    version_scope: "0.2"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:luminal: pricing.tiers (source: https://www.luminal.com/pricing).'
    source_url: https://www.luminal.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Hosted service license terms beyond the open-source SDK were not pinned here; check luminal.com terms."
  - "Full live model catalogue and contract-specific rates change; only the published page rates above were recorded."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard token/image API shapes; prompts and usage history are provider-hosted"
---

# Luminal

## Overview
Luminal is a compiled inference serving platform: models are compiled for GPUs and other accelerators and served over a per-token API from one prepaid balance and API key set. Its pricing page lists live text rates (for example DeepSeek Fast / Slow modes) and per-image rates with no subscription and no minimum commitment beyond a $50 top-up. The `luminal-ai/luminal` Rust inference compiler SDK is open source under dual MIT OR Apache-2.0 licenses; the hosted service itself is proprietary.

## When to use
- You want a hosted per-token inference API on compiled kernels without operating GPU serving infrastructure.
- You want to experiment with the open-source Rust inference compiler locally via torch.compile backend or its tensor API.

## When to avoid
- You require a fully self-hosted serving stack under a single OSI license for the hosted service itself.

## Installation and setup
Create an account, add credit (minimum $50 top-up), and use your API key against the hosted endpoints. To use the compiler locally, depend on it from git per the README (the crates.io version is noted as out of date):

```bash
git clone https://github.com/luminal-ai/luminal
```

## Configuration and usage
Call the text API with your key; charges are per token from the response usage field, with cached prompt prefixes billed at the cache-hit rate:

```bash
curl https://www.luminal.com/docs  # see Text API guide for model selection and examples
```

## Limitations and trade-offs
- Compiled serving can be faster/cheaper per token, traded against hosted-model availability and provider rate limits.
- Default limits are modest (80 RPM shared across text models); higher limits require contacting Luminal.

## Security and trust
- Prompts and completions traverse the hosted API; keep API keys in secret storage.
- The open-source compiler can be run locally for workloads that cannot leave your machines.

## Version notes
- The hosted platform is `unversioned` here; the compiler SDK rolls from source and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Compiled inference serving API | luminal.com/pricing | 2026-12-12 |
| `ev-002` | SDK dual MIT OR Apache-2.0, Rust compiler | github.com/luminal-ai/luminal | 2026-12-12 |
| `ev-003` | Per-token rates, $50 top-up, 80 RPM default | luminal.com/pricing | 2026-12-12 |
| `ev-004` | YC Summer 2025 company page | ycombinator.com/companies/luminal | 2026-12-12 |

**Unknowns:** Hosted service license terms beyond the SDK, and contract-specific rates, were not pinned here.
