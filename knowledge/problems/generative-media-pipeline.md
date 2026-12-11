---
schema_version: "1.0.0"
slug: "generative-media-pipeline"
title: "Generative Media Pipelines That Ship"
domain: "ai-engineering"
summary: "Compose image/video/avatar generation (Runway, Luma, HeyGen, Synthesia, Stable Diffusion, FLUX) behind durable job queues with cost caps, content moderation, and human approval."
symptoms:
  - "A marketing demo generates media interactively; production jobs time out and duplicate charges."
  - "One prompt style costs 50x another and nobody notices until the bill."
  - "Generated assets with faces or brands ship without review and breach policy."
  - "Regenerating last month's hero image is impossible: prompts were never stored."
pitfalls:
  - title: "Synchronous generation in request handlers"
    detail: "Video and image jobs take seconds to minutes. Accept, enqueue, notify — never hold HTTP requests (or user sessions) open."
  - title: "No prompt/seed/version ledger"
    detail: "Without recorded model, prompt, seed, and parameters, assets are irreproducible and support cannot answer 'how was this made?'"
  - title: "Unmoderated output"
    detail: "Faces, logos, and text in generated media carry legal and brand risk. Moderate inputs and outputs, and route public-facing assets through human approval."
  - title: "Retry storms"
    detail: "Provider retries without idempotency keys duplicate generation spend. Deduplicate jobs and cap attempts per asset."
recommended_patterns:
  - "Run generation as durable async jobs with cost ceilings per asset and per tenant."
  - "Store prompt, model version, seed, and parameters with every asset for reproducibility."
  - "Moderate prompts and outputs; require human approval before publishing avatar/face content."
  - "Cache approved assets and reuse; treat generation as a metered resource like compute."
related_resource_ids:
  - "tech:runway"
  - "tech:luma"
  - "tech:heygen"
  - "tech:synthesia"
  - "tech:stable-diffusion"
  - "tech:flux"
  - "tech:diffusers"
  - "tech:elevenlabs"
verification_checklist:
  - "Job ledger reproduces any asset from prompt, seed, model, and parameters."
  - "Cost cap stops a runaway tenant in staging drill."
  - "Moderation blocks a seeded policy-violating prompt and output."
  - "Retry of a completed job does not double-charge."
sources:
  - label: "Runway API documentation"
    url: "https://docs.dev.runwayml.com/"
  - label: "HeyGen API documentation"
    url: "https://docs.heygen.com/"
  - label: "Hugging Face Diffusers"
    url: "https://huggingface.co/docs/diffusers/"
last_reviewed_at: "2026-12-11"
---

# Generative Media Pipelines That Ship

## Async jobs, metered like compute

Generation providers bill per asset or per second, and jobs run long. Accept work into a durable queue, process with provider-specific workers, and notify on completion. Put per-asset and per-tenant cost ceilings in the queue layer where retries cannot bypass them.

## Ledger everything

Prompt, negative prompt, model and version, seed, dimensions, and parameters travel with the asset forever. That ledger is what makes reproducibility, brand audits, and cost attribution possible months later.

## Moderate in both directions

Screen prompts for policy and outputs for faces, trademarks, and unsafe content before anything becomes publishable. Avatar and voice-clone pipelines (HeyGen, Synthesia, ElevenLabs) additionally need consent records for the people depicted or cloned.

## Approve before publish

Interactive demos tolerate raw generation; production marketing does not. Human approval gates with side-by-side prompt/asset review, plus asset expiry and takedown paths, keep legal exposure proportionate.

## Review questions

- Can support reproduce any shipped asset from the ledger?
- What stops one tenant from spending the month's budget today?
- Where does moderation reject, and what does it log?
- Do retries create duplicate charges anywhere?
