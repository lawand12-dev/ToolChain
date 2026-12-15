---
schema_version: "2.0.0"
id: "tech:groq"
record_revision: 2
kind: "cloud_service"
name: "Groq"
aliases: ["GroqCloud", "Groq API"]
summary: "Hosted LLM inference API on Groq LPU hardware, offering OpenAI-compatible chat completions focused on very low latency and usage-based billing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm-sdk", "python", "typescript", "gpu-inference"]
maintainer:
  name: "Groq, Inc."
  type: "company"
  url: "https://groq.com"
links:
  official_site: "https://groq.com"
  documentation: "https://console.groq.com/docs"
  repository: "https://github.com/groq/groq-python"
  changelog: null
  pricing: "https://console.groq.com/docs/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-token billing for hosted inference; free developer-tier usage is documented in the console docs."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Per-1M-token usage pricing varies by model; e.g. GPT OSS 120B /bin/bash.33 input / /bin/bash.71 output, GPT OSS 20B /bin/bash.17 input / /bin/bash.36 output.
platforms: ["cloud"]
languages: ["Python", "TypeScript", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted inference only; the available model catalog and rate limits change over time and are documented in the Groq console."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need very fast hosted inference for interactive chat or agent loops and prefer an OpenAI-compatible endpoint.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "You need full control over weights, quantization, or GPU placement, which requires self-hosting an engine such as vLLM.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Model choice is limited to the Groq-hosted catalog rather than the full first-party catalogs of frontier vendors.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Drop-in OpenAI-compatible hosted inference alternative.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed LPU inference instead of self-hosted vLLM GPU serving.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vercel-ai-sdk", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Callable from Vercel AI SDK through OpenAI-compatible providers.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Prompts are processed on Groq-hosted hardware; do not send secrets in prompts and keep the API key server-side."
evidence:
  - {"id": "ev-001", "claim": "Groq provides fast LLM inference through its cloud API documented at console.groq.com.", "source_url": "https://console.groq.com/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Groq's API is mostly compatible with OpenAI client libraries by changing the base URL and API key.", "source_url": "https://console.groq.com/docs/openai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Groq pricing is usage-based per model and documented in the official console pricing docs.", "source_url": "https://console.groq.com/docs/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-004"
    claim: "Groq documentation describes fast LLM inference through its cloud API with OpenAI-compatible endpoints."
    source_url: "https://console.groq.com/docs/overview"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Groq documentation lists available models for its cloud API."
    source_url: "https://console.groq.com/docs/models"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Currently hosted model slugs, per-token prices, and rate limits change frequently and were not pinned in this entry.", "Groq's throughput claims must be benchmarked on your own prompt lengths."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "SSE"]
  auth_methods: ["api_key"]
---

# Groq

## Overview
Groq is a hosted inference service running open-weight and select models on Groq Language Processing Units (LPUs), exposed through an API largely compatible with OpenAI client libraries. Its selling point is low time-to-first-token and high tokens-per-second for interactive workloads; teams point an existing OpenAI client at `https://api.groq.com/openai/v1` with a Groq API key.

## When to use
- Latency-sensitive chat, coding assistants, and agent loops where hosted throughput beats self-hosting a GPU engine.
- Quick evaluation of open-weight models without provisioning GPUs.

## When to avoid
- Workloads requiring specific fine-tuned weights, custom quantization, or data-residency guarantees only self-hosting provides.
- Pipelines exceeding the hosted catalog's per-model context limits.

## Installation and setup
```bash
pip install groq
# or point the OpenAI client at https://api.groq.com/openai/v1
```

## Configuration and usage
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=os.environ["GROQ_API_KEY"])
resp = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[{"role": "user", "content": "Explain database connection pooling in two sentences."}],
    temperature=0.2,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted catalog only: model selection, context windows, and rate limits are whatever Groq currently serves.
- Per-token pricing can exceed raw GPU spot cost at sustained high volume, where self-hosting may win.

## Security and trust
- Keep GROQ_API_KEY in server environment variables, never in client bundles.
- Validate model-produced tool arguments before executing them; speed does not change injection risk.

## Version notes
- The service is unversioned; no exact latest-stable release is asserted. Re-check hosted model slugs and pricing in the Groq console at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GroqDocs overview | https://console.groq.com/docs | 2026-12-11 |
| `ev-002` | OpenAI compatibility docs | https://console.groq.com/docs/openai | 2026-12-11 |
| `ev-003` | Groq pricing docs | https://console.groq.com/docs/pricing | 2026-12-11 |

**Unknowns:** Currently hosted model slugs, per-token prices, and rate limits change frequently and were not pinned in this entry. Groq's throughput claims must be benchmarked on your own prompt lengths.
