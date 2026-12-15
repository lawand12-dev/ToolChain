---
schema_version: "2.0.0"
id: "tech:together-ai"
record_revision: 2
kind: "cloud_service"
name: "Together AI"
aliases: ["Together.ai", "Together API"]
summary: "Hosted inference, fine-tuning, and dedicated-endpoint platform for open-weight models with an OpenAI-compatible API and usage-based pricing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm-sdk", "fine-tuning", "open-weights", "python", "typescript"]
maintainer:
  name: "Together AI"
  type: "company"
  url: "https://www.together.ai"
links:
  official_site: "https://www.together.ai"
  documentation: "https://docs.together.ai"
  repository: "https://github.com/togethercomputer/together-python"
  changelog: null
  pricing: "https://www.together.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-as-you-go pricing across serverless inference, dedicated endpoints, and fine-tuning, per official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Dedicated inference on-demand per GPU/hour: NVIDIA HGX H100 $5.49, H200 $5.99, B200 $9.29, B300 $11.49; reserved capacity via contact sales.'
platforms: ["cloud"]
languages: ["Python", "TypeScript", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosts open-weight models plus fine-tuning and dedicated endpoints; per-model terms follow each base model's license."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.0"
  lts: null
  tracked_majors:
    - {"major": "1", "status": "current", "released_at": null, "eol_at": null, "docs_url": "https://docs.together.ai", "snapshot_path": null, "migration_url": null}
fit:
  use_when:
    - {"statement": "You want hosted inference for open-weight models with optional fine-tuning and dedicated endpoints under one vendor.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a proprietary frontier model that Together does not host, or full weight-level control only self-hosting gives.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Serverless per-token cost trades against dedicated-endpoint commit economics at sustained volume.", "evidence_ids": ["ev-003"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenAI-compatible hosted inference alternative for open-weight models.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed inference and dedicated endpoints instead of self-hosted vLLM.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:axolotl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted fine-tuning instead of local Axolotl training runs.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Fine-tuning datasets and prompts leave your environment; scrub secrets/PII before upload and scope API keys per project."
evidence:
  - {"id": "ev-001", "claim": "Together AI offers serverless inference, dedicated endpoints, fine-tuning, and GPU clusters per its official pricing page.", "source_url": "https://www.together.ai/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Together's API is compatible with OpenAI REST APIs and SDKs across chat, completions, vision, image, and speech endpoints.", "source_url": "https://docs.together.ai/docs/inference/openai-compatibility", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Dedicated endpoints offer on-demand per-minute pricing and committed-capacity options per official docs.", "source_url": "https://docs.together.ai/docs/dedicated-endpoints/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-004
    claim: "Official together-python SDK releases list version history; latest stable v1.6.0 released 2026-10-22, and major 1 remains current."
    source_url: https://github.com/togethercomputer/together-python/releases
    source_tier: tier1_official_primary
    version_scope: "1.6.0"
    observed_at: "2026-12-15"
unknowns: ["Hosted model slugs, per-token prices, and fine-tuning base-model availability change and were not pinned here.", "Each hosted model's licence (e.g. Llama Community License) applies separately from Together's service terms."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "SSE"]
  auth_methods: ["api_key"]
---

# Together AI

## Overview
Together AI is a cloud platform for open-weight AI models combining serverless per-token inference, hosted fine-tuning, and dedicated endpoints on reserved GPU capacity. Its REST API is OpenAI-compatible across chat, completions, vision, image, and speech endpoints, so existing OpenAI clients work after changing base URL and API key.

## When to use
- Hosting open-weight models (Llama, Qwen, DeepSeek families) without running your own GPU cluster.
- Fine-tuning an open-weight base model and serving the result from the same vendor account.

## When to avoid
- Frontier proprietary models not in Together's catalog, or workloads where weight-level control matters.
- Air-gapped deployments that cannot send prompts or training data to a third-party cloud.

## Installation and setup
```bash
pip install together
# or point the OpenAI client at https://api.together.xyz/v1
```

## Configuration and usage
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.together.xyz/v1", api_key=os.environ["TOGETHER_API_KEY"])
resp = client.chat.completions.create(
    model="meta-llama/Llama-3.3-70B-Instruct-Turbo",
    messages=[{"role": "user", "content": "Give a three-step rollback plan for a bad deploy."}],
    temperature=0.2,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Open-weight catalog only; each model's license restricts downstream use independently of Together's terms.
- Serverless per-token pricing suits variable load; steady high volume usually favors dedicated endpoints or self-hosting.

## Security and trust
- Keep TOGETHER_API_KEY server-side and create scoped keys per environment.
- Scrub credentials and PII from fine-tuning datasets before upload; treat hosted outputs as untrusted.

## Version notes
- The service is unversioned; no exact latest-stable release is asserted. Confirm model slugs and pricing on the official pricing page at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Together AI pricing | https://www.together.ai/pricing | 2026-12-11 |
| `ev-002` | OpenAI compatibility docs | https://docs.together.ai/docs/inference/openai-compatibility | 2026-12-11 |
| `ev-003` | Dedicated endpoint pricing | https://docs.together.ai/docs/dedicated-endpoints/pricing | 2026-12-11 |

**Unknowns:** Hosted model slugs, per-token prices, and fine-tuning base-model availability change and were not pinned here. Each hosted model's licence (e.g. Llama Community License) applies separately from Together's service terms.
