---
schema_version: "1.0.0"
slug: "llm-provider-routing"
title: "LLM Provider Routing Without Outage Roulette"
domain: "ai-engineering"
summary: "Route LLM traffic through a gateway with ordered fallbacks, per-provider budgets, and eval-gated model swaps so one provider outage or price change cannot take the product down."
symptoms:
  - "A single provider's 5xx errors or rate-limit window turns into user-visible failures."
  - "A quiet model price or context change doubles the monthly inference bill."
  - "Swapping the default model ships untested prompt behavior to production."
  - "Nobody can say which model, provider, or prompt version produced a bad answer."
pitfalls:
  - title: "Hard-coding one provider SDK everywhere"
    detail: "Provider-specific request shapes, retries, and error codes leak through the codebase, making failover a rewrite instead of a config change."
  - title: "Unordered or invisible fallbacks"
    detail: "When a fallback model silently answers, quality drops without alarms. Fallbacks need logging, metrics, and eval coverage like the primary path."
  - title: "Client-side API keys"
    detail: "Gateway keys embedded in shipped clients can be extracted and abused; provider credentials belong server-side behind the gateway."
  - title: "No per-route budget"
    detail: "A retry loop or runaway agent turns a provider hiccup into unbounded spend. Cap attempts, tokens, and cost per request."
recommended_patterns:
  - "Put one gateway (OpenRouter or a self-hosted router) between the app and providers with an ordered fallback list."
  - "Log provider, model, prompt version, tokens, and cost on every call and alert on fallback rate."
  - "Gate model and prompt changes with a golden-set eval (Ragas for retrieval, experiment tracking for chat) before promotion."
  - "Cap retries with backoff and a per-request cost ceiling; treat fallback responses as a degraded-mode signal."
related_resource_ids:
  - "tech:openrouter"
  - "tech:groq"
  - "tech:together-ai"
  - "tech:amazon-bedrock"
  - "tech:vertex-ai"
  - "tech:openai-api"
  - "tech:anthropic-api"
  - "tech:helicone"
  - "tech:langfuse"
  - "tech:braintrust"
  - "tech:ragas"
verification_checklist:
  - "Kill the primary provider in staging and confirm the fallback answers with alerts firing."
  - "Confirm every prod response is traceable to provider, model, and prompt version."
  - "Confirm a deliberate bad prompt change fails the eval gate before deploy."
  - "Confirm per-request token and cost caps stop a retry storm."
sources:
  - label: "OpenRouter provider routing docs"
    url: "https://openrouter.ai/docs/guides/routing/provider-selection"
  - label: "OpenRouter uptime optimization guide"
    url: "https://openrouter.ai/docs/guides/best-practices/uptime-optimization"
  - label: "Helicone documentation"
    url: "https://docs.helicone.ai/"
last_reviewed_at: "2026-12-11"
---

# LLM Provider Routing Without Outage Roulette

## Put a gateway between the app and providers

One routing layer owns provider selection, ordered fallbacks, and credential custody. The application calls a single OpenAI-compatible interface with a primary model plus named fallbacks, chosen per route by latency, cost, and quality requirements. Direct SDK calls stay available for providers whose data-residency or IAM story requires first-party paths (Bedrock, Vertex AI), behind the same internal interface.

## Route explicitly, fall back loudly

Fallback is a product decision, not an accident. Declare the order, cap attempts per provider, and emit a metric every time a non-primary model answers. A rising fallback rate is an incident signal even while users see successful responses, because the answering model is not the one the evals covered.

## Budget every request

Rate limits and bills both come from request volume. Enforce per-request token ceilings, a maximum number of provider attempts, and exponential backoff with jitter. Agent loops need an additional total-cost ceiling per run; without one, a broken tool poisons spend multiplicatively.

## Gate model swaps with evals

Swapping the default model or routing policy is a behavior change. Run the golden set against the candidate configuration (retrieval metrics via Ragas, end-answer experiments via Braintrust or Langfuse datasets) and promote only on a measured win or a documented cost saving with no quality regression beyond an agreed margin.

## Review questions

- Which provider outage would users notice first, and what answers instead?
- Can support look up the exact model and prompt version behind any reported answer?
- What stops a retry loop from spending unbounded budget?
- When did a fallback last fire in production, and why?
