---
schema_version: 2.0.0
id: tech:gemini-api
record_revision: 1
kind: cloud_service
name: Google Gemini API
aliases:
  - Gemini Developer API
  - Google GenAI SDK
summary: Google's native multimodal AI platform offering long-context (1M+ token) text, image, audio, video, and code models through the unified google-genai SDK.
primary_category: ai-ml
subcategory: model-providers
tags:
  - managed-saas
  - free-tier
  - api-first
  - llm-api
  - llm-sdk
  - python
  - typescript
  - rag
maintainer:
  name: Google LLC
  type: company
  url: https://ai.google.dev
external_ids:
  context7_id: /googleapis/python-genai
  github_repo: googleapis/python-genai
  purl: pkg:pypi/google-genai
  pypi_package: google-genai
links:
  official_site: https://ai.google.dev
  documentation: https://ai.google.dev/gemini-api/docs
  repository: https://github.com/googleapis/python-genai
  changelog: https://ai.google.dev/gemini-api/docs/changelog
  pricing: https://ai.google.dev/gemini-api/docs/pricing
  security_advisories: https://cloud.google.com/support/bulletins
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Rate-limited free tier for prototyping alongside pay-per-token paid tiers, context caching, and Vertex AI enterprise billing; SDKs are Apache-2.0.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free Tier
      price_usd_month: 0
      summary: Free tier for prototyping with rate-limited access per the model pricing tables.
    - name: Paid (usage-based)
      price_usd_month: null
      summary: Pay-per-token pricing per 1M tokens in USD varies by model and mode, no fixed monthly price.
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
  note: Unified google-genai SDK replaces legacy google-generativeai packages and targets both Gemini Developer API and Vertex AI.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.6.1
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-11-06"}]
fit:
  use_when:
    - statement: You need native multimodal understanding across long videos, audio files, PDFs, and 1M+ token codebases in a single prompt.
      evidence_ids:
        - ev-001
    - statement: You want a unified SDK that transitions smoothly from the Gemini Developer API free tier to GCP Vertex AI enterprise governance.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need downloadable self-hosted weights for air-gapped environments (consider Gemma or Qwen open weights instead).
      evidence_ids:
        - ev-001
    - statement: You use the free developer tier with confidential customer data without reviewing free-tier data-usage terms.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Free-tier developer API terms differ from paid API and Vertex AI zero-training data-governance terms; production PII must use paid/Vertex endpoints.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:openai-api
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Alternative frontier multimodal model provider.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:anthropic-api
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Alternative frontier reasoning and coding model provider.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:vercel-ai-sdk
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The Vercel AI SDK provides a Google provider for calling Gemini models.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:distro
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pyopenssl
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
security:
  execution_model: remote_api
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - network_access
    - api_secret_key
  trust_notes: Use paid API keys or Vertex AI IAM credentials for production customer data; never send sensitive data through free-tier keys.
evidence:
  - id: ev-001
    claim: Google Gemini API supports native multimodal long-context inference and the Apache-2.0 google-genai SDK (3.6.1).
    source_url: https://ai.google.dev/gemini-api/docs
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Gemini API pricing documents free developer quotas, paid token tiers, context caching, and Vertex AI migration.
    source_url: https://ai.google.dev/gemini-api/docs/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official Gemini API changelog documents model, SDK, and API updates over time.
    source_url: https://ai.google.dev/gemini-api/docs/changelog
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official Gemini API models documentation lists available Gemini models and their features.
    source_url: https://ai.google.dev/gemini-api/docs/models
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Gemini API pricing page lists Free Tier and Paid Tier per-1M-token USD pricing by model, with no fixed monthly price.
    source_url: https://ai.google.dev/gemini-api/docs/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: anyio<5.0.0,>=4.8.0 (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: google-auth[requests]<3.0.0,>=2.56.0 (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: pydantic<3.0.0,>=2.12.5 (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: requests<3.0.0,>=2.28.1 (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tenacity for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: tenacity<9.2.0,>=8.2.3 (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: websockets<18.0,>=13.0.0 (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:distro for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: distro<2,>=1.7.0 (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: aiohttp<4.0.0,>=3.10.11; extra == "aiohttp" (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: httpx<1.0.0,>=0.28.1; extra == "httpx" (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: protobuf; extra == "local-tokenizer" (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: pillow; extra == "local-tokenizer-transformers" (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: torch; extra == "local-tokenizer-transformers" (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: transformers; extra == "local-tokenizer-transformers" (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pyopenssl for tech:gemini-api: PyPI requires_dist of google-genai@3.9.0: pyopenssl; extra == "pyopenssl" (source: https://pypi.org/pypi/google-genai/json).'
    source_url: https://pypi.org/pypi/google-genai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact free-tier RPM/RPD quotas and paid per-token prices vary by Gemini Flash/Pro model version.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
    - SSE
    - WebSockets
  auth_methods:
    - api_key
    - oauth2
    - iam_cloud_provider
  free_tier_limits: Rate-limited developer prototyping quota documented on ai.google.dev
  data_portability: Proprietary hosted weights; portable via OpenAI-compatible endpoint or Vertex AI
---

# Google Gemini API

## Overview
The Google Gemini API exposes Google's natively multimodal Gemini models for text, code, images, audio, and video with long context windows (1M+ tokens). The official `google-genai` SDK unifies access across the Gemini Developer API and Google Cloud Vertex AI.

## When to use
- Applications processing full PDFs, audio recordings, video streams, or large repositories without aggressive chunking.
- Cost-sensitive high-throughput pipelines pairing Flash-tier models with context caching and structured JSON schemas.

## When to avoid
- Air-gapped or private on-premises deployments requiring self-hosted weights.
- Production workloads processing confidential data on the free developer tier (always upgrade to Paid or Vertex AI for data-privacy guarantees).

## Installation and setup
```bash
pip install google-genai
# or TypeScript:
npm install @google/genai
```

## Configuration and usage
```python
from google import genai

client = genai.Client()
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="List three causes of connection exhaustion in serverless PostgreSQL.",
)
print(response.text)
```

## Limitations and trade-offs
- Legacy `google-generativeai` packages are superseded by `google-genai`; mixing both creates subtle incompatibilities.
- Long-context prompts over 200K tokens carry higher per-token pricing tiers unless cached.

## Security and trust
- Restrict `GEMINI_API_KEY` to backend services or use Vertex AI Workload Identity Federation in GCP.
- Confirm billing tier data-handling terms before sending end-user PII or proprietary source code.

## Version notes
- `google-genai 3.6.1` (verified 2026-12-01 via PyPI): active unified Python SDK.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Multimodal long-context Gemini API and `google-genai 3.6.1` | ai.google.dev / PyPI | 2026-12-01 |
| `ev-002` | Free tier vs Paid and Vertex AI pricing/terms | Gemini API pricing | 2026-12-01 |
| `ev-003` | Gemini API changelog | Gemini API changelog | 2026-12-11 |
| `ev-004` | Available Gemini models | Gemini models docs | 2026-12-11 |

**Unknowns:** Exact free-tier RPM/RPD quotas and paid per-token prices vary by Gemini Flash/Pro model version.
