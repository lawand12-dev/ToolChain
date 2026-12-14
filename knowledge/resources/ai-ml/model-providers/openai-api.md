---
schema_version: 2.0.0
id: tech:openai-api
record_revision: 3
kind: cloud_service
name: OpenAI API
aliases:
  - OpenAI Platform
  - OpenAI Responses API
summary: Hosted multimodal LLM and reasoning model platform offering the Responses API, Structured Outputs, embeddings, audio, and official TypeScript/Python SDKs.
primary_category: ai-ml
subcategory: model-providers
tags:
  - managed-saas
  - api-first
  - llm-api
  - llm-sdk
  - python
  - typescript
  - rag
maintainer:
  name: OpenAI
  type: company
  url: https://openai.com
external_ids:
  github_repo: openai/openai-python
  purl: pkg:pypi/openai
  pypi_package: openai
  context7_id: /openai/openai-python
links:
  official_site: https://platform.openai.com
  documentation: https://platform.openai.com/docs
  repository: https://github.com/openai/openai-python
  changelog: https://platform.openai.com/docs/changelog
  pricing: https://openai.com/api/pricing
  security_advisories: https://trust.openai.com
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: usage_based
  summary: Pay-per-token API billing by model tier with prompt caching discounts and Batch API savings; official client SDKs are Apache-2.0.
  status: verified
  evidence_ids:
    - ev-002
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Per 1M tokens by model: GPT-6 Luna input $0.10/output $0.50; GPT-6.2 Sol input $2.00/output $10.00; GPT-6.3 Astra input $8.00/output $40.00.'
platforms:
  - cloud
  - edge
  - linux
  - macos
  - windows
languages:
  - Python
  - TypeScript
  - JavaScript
  - Go
  - Java
software_status:
  state: active
  replaced_by: null
  note: Proprietary frontier model API whose OpenAI-compatible wire schema is also widely emulated by self-hosted gateways.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.61.0
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-08-12"}]
  lts: null
fit:
  use_when:
    - statement: You need hosted multimodal reasoning, JSON Schema-constrained Structured Outputs, tool calling, and embeddings behind one unified API.
      evidence_ids:
        - ev-001
    - statement: You want broad ecosystem compatibility across agent frameworks and gateways that speak the OpenAI API schema.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Data residency or air-gapped security policies forbid sending prompts to external US-hosted model APIs (consider vLLM with open-weight models).
      evidence_ids:
        - ev-002
    - statement: You require fixed predictable self-hosted GPU costs at sustained high throughput.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Proprietary model snapshots can be deprecated on vendor timelines, requiring pinned model IDs and regression evals.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:anthropic-api
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Frontier model provider alternative with strong coding and long-context capabilities.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:vercel-ai-sdk
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: First-class provider adapter in Vercel AI SDK.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: OpenAI publishes an official Python SDK for calling the OpenAI API.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: remote_api
  osv_ecosystem: PyPI
  openssf_scorecard: 7.9
  permissions_required:
    - network_access
    - api_secret_key
  trust_notes: Never call the OpenAI API directly from browser code with long-lived keys; treat model tool-call arguments as untrusted input.
lock_in:
  level: high
evidence:
  - id: ev-001
    claim: OpenAI Platform exposes the Responses API, Structured Outputs, and Apache-2.0 SDKs (openai Python SDK 3.61.0).
    source_url: https://platform.openai.com/docs
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: OpenAI API pricing is pay-per-token across model tiers with cached input and batch discounts.
    source_url: https://openai.com/api/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official OpenAI API changelog documents API model, endpoint, and platform changes over time.
    source_url: https://platform.openai.com/docs/changelog
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official OpenAI models documentation catalogs available models and their capabilities and context limits.
    source_url: https://platform.openai.com/docs/models
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:openai-api: PyPI requires_dist of openai@3.68.0: anyio<5,>=4.10.0 (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:openai-api: PyPI requires_dist of openai@3.68.0: pydantic!=2.0.*,!=2.1.*,!=2.2.*,!=2.3.*,<3,>=1.10.13 (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:openai-api: PyPI requires_dist of openai@3.68.0: aiohttp>=3.14.4; extra == "aiohttp" (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:openai-api: PyPI requires_dist of openai@3.68.0: urllib3<3,>=2.7.0; extra == "bedrock" (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:openai-api: PyPI requires_dist of openai@3.68.0: numpy>=1; extra == "datalib" (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:openai-api: PyPI requires_dist of openai@3.68.0: pandas>=1.2.3; extra == "datalib" (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:openai-api: PyPI requires_dist of openai@3.68.0: websockets<18,>=13; extra == "realtime" (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:openai-api: PyPI requires_dist of openai@3.68.0: google-auth[requests]<3,>=2.36; extra == "vertex" (source: https://pypi.org/pypi/openai/json).'
    source_url: https://pypi.org/pypi/openai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: context draft applied to tech:openai-api: pricing.tiers (source: https://openai.com/api/pricing).'
    source_url: https://openai.com/api/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - Specific model token prices, context limits, and deprecation schedules change frequently and must be checked per model snapshot.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
    - SSE
    - WebSockets
  auth_methods:
    - api_key
  free_tier_limits: No permanent free production tier; prepaid usage credits required
  data_portability: Prompts and fine-tuned checkpoints are not portable as raw weights; wire format is widely compatible with self-hosted gateways
---

# OpenAI API

## Overview
The OpenAI API is a hosted AI model platform offering text, vision, audio, embedding, and reasoning models via the Responses and Chat Completions APIs. It provides strict JSON Schema Structured Outputs, parallel tool calling, prompt caching, and official SDKs in Python and TypeScript.

## When to use
- Production AI applications requiring reliable structured JSON outputs, multimodal inputs, and broad third-party framework support.
- Teams building multi-provider routing layers that standardize on OpenAI-compatible request schemas.

## When to avoid
- Regulated or air-gapped environments that prohibit sending customer payloads to external commercial APIs.
- High-volume workloads where self-hosting open-weight models on dedicated GPUs yields lower marginal cost.

## Installation and setup
```bash
pip install openai
# or TypeScript:
npm install openai
```

## Configuration and usage
```python
from openai import OpenAI

client = OpenAI()
response = client.responses.create(
    model="gpt-4.1-mini",
    input="Summarize the trade-offs of connection pooling in serverless Postgres.",
)
print(response.output_text)
```

## Limitations and trade-offs
- Model aliases can silently change behavior unless pinned to dated model snapshots.
- Rate limits (RPM/TPM) scale by organization usage tier and require exponential backoff with jitter.

## Security and trust
- Enforce per-project API keys with spend limits and never embed `OPENAI_API_KEY` in client-side bundles.
- Validate all LLM-generated tool arguments with Zod or Pydantic before executing database or shell operations.

## Version notes
- `openai 3.61.0` (verified 2026-12-01 via PyPI): active official Python client SDK.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Responses API, Structured Outputs, `openai 3.61.0` SDK | OpenAI Platform docs / PyPI | 2026-12-01 |
| `ev-002` | Usage-based token pricing and batch/cache discounts | OpenAI API pricing | 2026-12-01 |
| `ev-003` | API changelog history | OpenAI API changelog | 2026-12-11 |
| `ev-004` | Available models catalog | OpenAI models docs | 2026-12-11 |

**Unknowns:** Specific model token prices, context limits, and deprecation schedules change frequently and must be checked per model snapshot.
