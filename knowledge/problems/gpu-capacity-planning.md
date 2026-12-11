---
schema_version: "1.0.0"
slug: "gpu-capacity-planning"
title: "GPU Capacity Planning for Inference"
domain: "ai-infrastructure"
summary: "Size GPU fleets from measured tokens/sec per dollar on your models: raw clouds (Lambda, CoreWeave, RunPod), managed endpoints (Baseten, Together), and serverless bursts (Modal)."
symptoms:
  - "Spot GPUs vanish mid-week and serving degrades to a queue."
  - "A flagship GPU runs at 12% utilization burning budget around the clock."
  - "The cheapest $/hour instance is the most expensive per token."
  - "One long-context tenant starves every other request."
pitfalls:
  - title: "Pricing by GPU-hour"
    detail: "What matters is cost per successful request at your latency SLO. A slower cheap GPU with idle gaps costs more than a fast managed endpoint."
  - title: "No burst story"
    detail: "Steady-state sizing plus a serverless/managed overflow beats owning peak capacity. Decide the overflow trigger before the launch spike."
  - title: "Ignoring preemption"
    detail: "Spot and interruptible GPUs need checkpointing, fast requeue, and multi-provider fallback, or deploys become outages."
  - title: "Unbounded context per tenant"
    detail: "KV cache consumption grows with context and concurrency. Cap per-request and per-tenant memory budgets."
recommended_patterns:
  - "Benchmark tokens/sec and cost/request per model on each candidate GPU class."
  - "Run steady state on owned/reserved capacity; burst to managed endpoints or Modal workers."
  - "Provision across at least two providers or pools for spot interruption resilience."
  - "Alert on utilization bands: sustained low utilization shrinks the fleet, saturation adds overflow."
related_resource_ids:
  - "tech:lambda-labs"
  - "tech:coreweave"
  - "tech:runpod"
  - "tech:baseten"
  - "tech:together-ai"
  - "tech:modal"
  - "tech:vllm"
  - "tech:ollama"
verification_checklist:
  - "Cost-per-request measured per provider on production-like traffic."
  - "Spot interruption drill: kill a node, confirm requeue and failover within SLO."
  - "Burst trigger tested end-to-end against managed/serverless overflow."
  - "Per-tenant context/token budgets enforced in the serving layer."
sources:
  - label: "vLLM documentation"
    url: "https://docs.vllm.ai/"
  - label: "Baseten documentation"
    url: "https://docs.baseten.co/"
  - label: "Modal documentation"
    url: "https://modal.com/docs"
last_reviewed_at: "2026-12-11"
---

# GPU Capacity Planning for Inference

## Price the request, not the hour

Cost per token at your concurrency and latency target is the only comparison that matters. Measure it per GPU class and provider with your models, your prompt lengths, and your idle gaps included. The cheapest hourly instance routinely loses.

## Steady state plus overflow

Size owned or reserved capacity for the steady-state band, and pre-wire an overflow path — managed endpoints (Baseten, Together, Fireworks) or serverless workers (Modal) — with an automatic trigger. Owning peak capacity means paying for idle GPUs 95% of the time.

## Design for interruption

Spot capacity disappears. Checkpoint long jobs, make requests idempotent and requeueable, and spread across at least two pools. Test the kill drill before you need it in anger.

## Budget memory like money

KV cache is the scarce resource. Cap context per route and tokens per tenant; a single unbounded-context tenant can evict everyone else's cache and turn a pricing win into an outage.

## Review questions

- What is our measured cost per successful request per provider?
- What utilization band justifies shrinking or growing the fleet?
- When did we last drill a spot-node kill?
- Which tenant could consume unbounded cache today?
