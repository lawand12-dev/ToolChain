---
schema_version: "2.0.0"
id: "tech:routerplus"
record_revision: 1
kind: "cloud_service"
name: "RouterPlus"
aliases: []
summary: "LLM gateway giving one API key and prepaid balance access to many providers' models over OpenAI- and Anthropic-compatible APIs at listed per-token prices with no markup."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "routing", "y-combinator"]
maintainer:
  name: "RouterPlus"
  type: "company"
  url: "https://routerplus.com"
links:
  official_site: "https://routerplus.com"
  documentation: "https://app.routerplus.com/docs"
  repository: null
  changelog: null
  pricing: "https://app.routerplus.com/docs/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Prepaid credits (purchases start at $10) billed at each provider's listed per-token/per-unit price with no RouterPlus markup; signup grants no free credit, and the first $100 of purchases is matched."
  status: "verified"
  evidence_ids: ["ev-003"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pass-through billing: you pay the provider''s published per-token price (USD per million tokens) per model; RouterPlus adds no per-token markup and no fee line.'
platforms: ["cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Gateway rolls continuously; docs state signup alone adds no credit, purchases start at $10, and first $100 in credit purchases is matched dollar-for-dollar (max $100/account)."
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
    - statement: "You want one key/balance across OpenAI, Anthropic, and other providers, callable from either OpenAI-format or Anthropic-format SDKs without rewriting calls per provider."
      evidence_ids: ["ev-001"]
    - statement: "You need pre-output failover, per-request cost in usage.cost, spend caps, and an audit trail per attempt (GET /v1/generation)."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You require zero vendor transit/logging of prompt content and cannot use BYOK/dedicated endpoints or direct provider contracts."
      evidence_ids: ["ev-001"]
    - statement: "You only call one provider/model, so a gateway adds a hop without routing or failover benefit."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "One prepaid balance, dual API surfaces, and no-markup listed prices, traded against gateway transit/retention of request content and per-token catalog price churn."
      evidence_ids: ["ev-003"]
    - statement: "Pre-output failover to another provider, traded against paying for failed attempts that occur before your answer starts (included in usage.cost per docs)."
      evidence_ids: ["ev-003"]
relationships:
  - target_id: tech:posthog
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:supabase
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:unsloth
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:archil
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:assistant-ui
    relation: works_with
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "prepaid_balance", "outbound_https"]
  trust_notes: "Prompts transit RouterPlus and (for non-dedicated endpoints) request content is kept up to 30 days for debugging per the overview docs; use BYOK/dedicated endpoints and spend caps for sensitive traffic, and treat the single API key as a multi-provider master credential."
evidence:
  - id: "ev-001"
    claim: "Official RouterPlus docs describe an LLM gateway: one API key and prepaid balance for many providers over OpenAI-compatible and Anthropic-compatible APIs, with failover before output starts and usage.cost on every billed response."
    source_url: "https://app.routerplus.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official RouterPlus pricing docs state you pay the provider's per-token price with no markup/fee line, prepaid credits start at $10, and every response carries usage.cost in USD."
    source_url: "https://app.routerplus.com/docs/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official YC page lists RouterPlus (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/routerplus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:posthog for tech:routerplus: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:supabase for tech:routerplus: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:unsloth for tech:routerplus: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:archil for tech:routerplus: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:assistant-ui for tech:routerplus: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:routerplus: license.spdx (source: https://app.routerplus.com/docs/pricing).'
    source_url: https://app.routerplus.com/docs/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No monthly subscription tiers exist to pin; per-model prices live in the public catalog (app.routerplus.com/api/models.json) and change per model."
  - "Request-log content retention (up to 30 days for non-dedicated endpoints per docs) and BYOK/dedicated-endpoint terms should be confirmed in the data-policy docs for regulated workloads."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["OpenAI-compatible REST (chat/responses/images/video)", "Anthropic-compatible REST (messages)", "streaming", "server tools"]
  auth_methods: ["api_key", "byok", "bedrock_identity"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "OpenAI/Anthropic SDK compatibility makes exit a base-URL/key change; prepaid balance, routing policies, and request logs are RouterPlus-managed."
---

# RouterPlus

## Overview
RouterPlus is an LLM gateway: one API key and one prepaid balance unlock models from many providers through both an OpenAI-compatible API (POST /v1/chat/completions, /v1/responses) and an Anthropic-compatible API (POST /v1/messages), with translation of requests, streams, and errors between them. Any model works on either API — model choice is not tied to the format you call. Requests fail over between providers before output reaches you, every billed response states its USD debit in usage.cost, and server tools (web search, Parallel research/decisions) run inside the gateway.

## When to use
- You want one key/balance across OpenAI, Anthropic, and other providers, callable from either OpenAI-format or Anthropic-format SDKs without rewriting calls per provider.
- You need pre-output failover, per-request cost in usage.cost, spend caps, and an audit trail per attempt (GET /v1/generation).

## When to avoid
- You require zero vendor transit/logging of prompt content and cannot use BYOK/dedicated endpoints or direct provider contracts.
- You only call one provider/model, so a gateway adds a hop without routing or failover benefit.

## Installation and setup
Sign up, complete Clerk authentication/email verification, save the first API key, and buy credits in Billing (purchases start at $10; the first $100 is matched). Changing SDK base URL and key is the migration path per the docs.

```bash
export TM_API_KEY=tm_vk_...
curl -N https://api.routerplus.com/v1/chat/completions \
  -H "Authorization: Bearer $TM_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"claude-haiku-4-5","stream":true,"max_tokens":60,"messages":[{"role":"user","content":"hello"}]}'
```

## Configuration and usage
Call https://api.routerplus.com/v1/chat/completions (OpenAI surface) or https://api.routerplus.com/v1/messages (Anthropic surface) with the same key as Bearer or x-api-key. Set spend caps/rate limits per key in the console; unknown model ids 404 rather than silently substituting.

```bash
export TM_API_KEY=tm_vk_...
curl -N https://api.routerplus.com/v1/chat/completions \
  -H "Authorization: Bearer $TM_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"claude-haiku-4-5","stream":true,"max_tokens":60,"messages":[{"role":"user","content":"hello"}]}'
```

## Limitations and trade-offs
- No free signup credit: requests need a funded balance, and a $0 balance returns 429 insufficient_quota even for $0/discounted models per pricing docs.
- usage.cost includes pre-output failover attempts, so multi-provider retries can cost more than the successful attempt alone.
- Per-model/per-tool prices are catalog-driven (including reported-cost image/video models); budget by catalog rows, not a flat subscription.

## Security and trust
- One key reaches every provider on the account: scope keys per app, set monthly spend caps, and rotate on staff changes.
- Docs state metering records metadata only, while request logs keep non-dedicated-endpoint content up to 30 days — confirm data-policy/BYOK terms for regulated prompts.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | app.routerplus.com/docs | 2026-12-12 |
| `ev-003` | Per-token no-markup pricing, $10 credit purchases, first-$100 match, usage.cost per response | app.routerplus.com/docs/pricing | 2026-12-12 |
| `ev-004` | YC listing for RouterPlus (per triage verification) | ycombinator.com/companies/routerplus | 2026-12-12 |

**Unknowns:** No monthly subscription tiers exist to pin; per-model prices live in the public catalog (app.routerplus.com/api/models.json) and change per model. Request-log content retention (up to 30 days for non-dedicated endpoints per docs) and BYOK/dedicated-endpoint terms should be confirmed in the data-policy docs for regulated workloads. Hosted service license identifier recorded as unknown per record policy.
