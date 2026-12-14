---
schema_version: "2.0.0"
id: "tech:runware"
record_revision: 1
kind: "cloud_service"
name: "Runware"
aliases: []
summary: "AI inference platform with one API for 400K+ models (image, video, audio, LLM, 3D) across hosted/partner/community/your own uploads, plus serverless GPU containers and reserved/bare-metal compute on its own Sonic Pods hardware."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "gpu-inference", "llm-api"]
maintainer:
  name: "Runware"
  type: "company"
  url: "https://runware.ai"
links:
  official_site: "https://runware.ai"
  documentation: "https://runware.ai/docs"
  repository: null
  changelog: null
  pricing: "https://runware.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-as-you-go per generation/token on one endpoint (same auth/billing for every model); serverless GPUs from $1.99/GPU-hour (RTX PRO 6000, by the second, as low as $0.63/hr reserved), bare-metal clusters custom."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pay per generation/token by model: e.g., Gemini Nano Banana 3 $0.0336/image, HappyWan video $0.05/second at 480p, MiniMax M4 $0.80 per 1M input tokens.'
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
    - statement: "You need many image/video/audio/LLM/3D models behind one key/endpoint with per-generation billing, or serverless GPUs for your own containers/models without provisioning."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You require the models/data to run entirely on your own infrastructure (note Runware claims inputs/outputs are never used for training, ZDR on Enterprise), or fixed monthly seat pricing."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "One addressing/billing scheme for 400K+ models and preloaded routing traded against per-generation/per-second metering at provider-negotiated closed-model rates."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: resource:mcp-specification
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:cursor
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:codex
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official homepage: on-demand model APIs for 400K+ models plus serverless/reserved compute on Sonic Pods; pay-as-you-go, serverless RTX PRO 6000 $1.99/GPU-hour."
    source_url: "https://runware.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing: AI API priced per generation or per token on one endpoint; serverless/reserved GPU rates by the second."
    source_url: "https://runware.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official docs entrypoint covers model APIs, MCP/CLI/skills, and model schemas for the single-endpoint platform."
    source_url: "https://runware.ai/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:runware: license.spdx (source: https://runware.ai/pricing).'
    source_url: https://runware.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with resource:mcp-specification for tech:runware: Search-driven official Runware MCP integration docs: ''Connect your AI agent to Runware over the Model Context Protocol.'' (source:…'
    source_url: https://runware.ai/docs/tools/mcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:cursor for tech:runware: Search-driven official Runware MCP integration docs: ''Run any Runware task from inside Claude, Cursor, Codex, and other MCP clients.'' (source:…'
    source_url: https://runware.ai/docs/tools/mcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:codex for tech:runware: Search-driven official Runware MCP integration docs: ''Run any Runware task from inside Claude, Cursor, Codex, and other MCP clients.'' (source: https://runware.ai/docs/tools/mcp).'
    source_url: https://runware.ai/docs/tools/mcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No Y Combinator company page was found at ycombinator.com/companies/runware, so no y-combinator tag is applied (Residency001 affiliation not verified on a YC page)."
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "WebSocket", "MCP", "SSE/webhooks"]
  auth_methods: ["api_key", "oauth2"]
  regions_summary: "EU & US data residency"
  compliance_certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"]
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Pay-as-you-go; no training on your data, ZDR available on Enterprise"
---

# Runware

## Overview
AI inference platform with one API for 400K+ models (image, video, audio, LLM, 3D) across hosted/partner/community/your own uploads, plus serverless GPU containers and reserved/bare-metal compute on its own Sonic Pods hardware.

## When to use
- You need many image/video/audio/LLM/3D models behind one key/endpoint with per-generation billing, or serverless GPUs for your own containers/models without provisioning.

## When to avoid
- You require the models/data to run entirely on your own infrastructure (note Runware claims inputs/outputs are never used for training, ZDR on Enterprise), or fixed monthly seat pricing.

## Installation and setup
```bash
# Get a key (https://runware.ai/signup), then POST tasks to https://api.runware.ai/v1:
curl -X POST https://api.runware.ai/v1 -H "Authorization: Bearer $RUNWARE_API_KEY" -d '[{"taskType":"imageInference","model":"runware:400@1","positivePrompt":"machinery","width":1024,"height":1024}]'
```

## Configuration and usage
Batch modalities in one array-of-tasks request over REST or WebSockets, with SSE streaming or per-task webhooks. MCP at mcp.runware.ai (OAuth 2.1), a CLI, and agent skills are also offered; switching models is a string change.

## Limitations and trade-offs
- Closed/partner model prices are negotiated rates in the catalog; exact cost is per model/request (see pricing page).
- Serverless GPU rates vary by hardware; reserved/bare-metal capacity is term-committed.
- One addressing/billing scheme for 400K+ models and preloaded routing traded against per-generation/per-second metering at provider-negotiated closed-model rates.

## Security and trust
- Runware states inputs/outputs are never used for training and Enterprise can enable Zero Data Retention; SOC 2 Type II, ISO 27001, GDPR listed, EU & US data residency.
- Use scoped keys and SSO/SAML on Enterprise; uploaded models' privacy terms are on the pricing/docs pages.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official homepage: on-demand model APIs for 400K+ models plus serverless/reserved compu... | runware.ai | 2026-12-12 |
| `ev-002` | Official pricing: AI API priced per generation or per token on one endpoint; serverless... | runware.ai | 2026-12-12 |
| `ev-003` | Official docs entrypoint covers model APIs, MCP/CLI/skills, and model schemas for the s... | runware.ai | 2026-12-12 |

**Unknowns:** No Y Combinator company page was found at ycombinator.com/companies/runware, so no y-combinator tag is applied (Residency001 affiliation not verified on a YC page). Proprietary service license terms were not pinned here.
