---
schema_version: "2.0.0"
id: "tech:perplexity"
record_revision: 2
kind: "cloud_service"
name: "Perplexity API"
aliases: ["Sonar API", "Perplexity Sonar API"]
summary: "Hosted search-grounded LLM API (Sonar family) that answers with live-web citations and usage-based per-token pricing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "rag"]
maintainer:
  name: "Perplexity AI"
  type: "company"
  url: "https://www.perplexity.ai"
links:
  official_site: "https://www.perplexity.ai"
  documentation: "https://docs.perplexity.ai"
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
  summary: "Usage-based per-token pricing for Sonar models; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Orchestrator API billed per token at each model's published rates, no per-request fees (e.g., decider models $0.01-$0.02 per 1M input tokens); flex 0.5x / priority 2x service tiers.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Sonar family with search-grounded responses; model slugs and prices change over time."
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
    - {"statement": "You want LLM answers grounded in live web search with citations without building your own retrieval pipeline", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a simple hosted chat-completions API and accept a managed third-party data path.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need private documents indexed and retrieved under your own tenancy controls, or full control over retrieval ranking.", "evidence_ids": ["ev-001"]}
    - {"statement": "You require a specific open-weight model you can self-host or fine-tune weights-level.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Search grounding and citations come with less control over sources, ranking, and data retention than a self-built RAG stack.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted chat-completions API alternative with built-in web search and citations rather than a general model catalogue.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed search-grounded Sonar API instead of Together's open-weight inference and fine-tuning platform.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:groq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Groq serves hosted LLM inference APIs; Perplexity instead returns search-grounded answers with citations.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Prompts leave your environment and queries may be logged by the provider; send only data approved for third-party processing and scope API keys per project."
evidence:
  - {"id": "ev-001", "claim": "Perplexity API documentation describes Sonar models and a chat-completions API with search-grounded, cited answers.", "source_url": "https://docs.perplexity.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Perplexity's official site presents its API/Sonar offering for developers building search-grounded AI applications.", "source_url": "https://www.perplexity.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Perplexity API pricing documentation lists model and usage pricing for the API."
    source_url: "https://docs.perplexity.ai/docs/getting-started/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:perplexity: pricing.tiers (source: https://docs.perplexity.ai/docs/getting-started/pricing).'
    source_url: https://docs.perplexity.ai/docs/getting-started/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact Sonar model slugs, per-token prices, and retention terms change and were not pinned here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Perplexity API

## Overview
The Perplexity API exposes Perplexity's Sonar family of hosted models through a chat-completions style HTTP API. Unlike a plain completion endpoint, Sonar models are designed to search the web and return answers with source citations, which suits question-answering and research-style features that need provenance without operating a retrieval stack.

## When to use
- Applications that need cited, current-information answers from a hosted LLM API.
- Prototypes and features where built-in web grounding is worth less control over source selection.

## When to avoid
- Private-corpus RAG where documents must stay in your own index and tenancy boundary.
- Workloads needing a specific self-hostable open-weight model or weight-level fine-tuning.

## Installation and setup
No local service to install; call the HTTPS API with an API key, optionally via the OpenAI Python client pointed at Perplexity.
```bash
pip install openai
```

## Configuration and usage
Point an OpenAI-compatible client at the Perplexity endpoint:
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.perplexity.ai", api_key=os.environ["PERPLEXITY_API_KEY"])
resp = client.chat.completions.create(
    model="sonar",
    messages=[{"role": "user", "content": "Summarise today's release notes with citations."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Built-in search controls source choice and ranking; you cannot fully reproduce or audit its retrieval pipeline.
- Model slugs, prices, and search behaviour change over time, so pin prompts and run citation-quality evals.

## Security and trust
- Keep PERPLEXITY_API_KEY server-side and create scoped keys per environment.
- Treat returned citations and answer text as untrusted; verify important claims against the cited sources before acting on them.

## Version notes
- Hosted service is unversioned; confirm current Sonar model slugs and pricing on the official docs and pricing pages at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Perplexity API docs | https://docs.perplexity.ai | 2026-12-11 |
| `ev-002` | Perplexity official site | https://www.perplexity.ai | 2026-12-11 |

**Unknowns:** Exact Sonar model slugs, per-token prices, and retention terms change and were not pinned here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
