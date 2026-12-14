---
schema_version: 2.0.0
id: tech:anthropic-api
record_revision: 2
kind: cloud_service
name: Anthropic Claude API
aliases:
  - Claude API
  - Anthropic Messages API
summary: Hosted frontier AI platform for Claude models featuring the Messages API, extended thinking, prompt caching, tool use, and MCP integration.
primary_category: ai-ml
subcategory: model-providers
tags:
  - managed-saas
  - api-first
  - llm-api
  - llm-sdk
  - mcp
  - python
  - typescript
maintainer:
  name: Anthropic, PBC
  type: company
  url: https://www.anthropic.com
external_ids:
  context7_id: /anthropics/anthropic-sdk-python
  github_repo: anthropics/anthropic-sdk-python
  purl: pkg:pypi/anthropic
  pypi_package: anthropic
links:
  official_site: https://www.anthropic.com/api
  documentation: https://docs.anthropic.com
  repository: https://github.com/anthropics/anthropic-sdk-python
  changelog: https://docs.anthropic.com/en/release-notes/api
  pricing: https://www.anthropic.com/pricing
  security_advisories: https://trust.anthropic.com
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: usage_based
  summary: Pay-per-token billing across Claude Haiku, Sonnet, and Opus tiers with prompt caching and Batch API discounts; SDKs are MIT licensed.
  status: verified
  evidence_ids:
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; limited usage every 5 hours and every week.
    - name: Pro
      price_usd_month: 20
      summary: 'Per user/month: $20 billed monthly, or $17/month equivalent with annual billing ($200 billed upfront); more usage than Free.'
    - name: Max
      price_usd_month: 100
      summary: Per user/month, billed monthly; 5x Pro usage every 5 hours and every week.
    - name: Ultra
      price_usd_month: 200
      summary: Per user/month, billed monthly; 10x Pro weekly usage and no 5-hour limit for verified accounts.
    - name: Team — Standard seat
      price_usd_month: 25
      summary: 'Per seat/month: $25 billed monthly or $20/month equivalent if billed annually; more usage than Pro. Team plans are for 2 to 150 people.'
    - name: Team — Premium seat
      price_usd_month: 125
      summary: 'Per seat/month: $125 billed monthly or $100/month equivalent if billed annually; 5x more usage than Standard seats. Team plans are for 2 to 150 people.'
    - name: Enterprise
      price_usd_month: 20
      summary: $20 per seat/month, billed annually, plus usage at API rates; 20-seat minimum.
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
  - Java
  - Go
software_status:
  state: active
  replaced_by: null
  note: Actively maintained API available directly from Anthropic as well as via AWS Bedrock and Google Cloud Vertex AI.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.16.0
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2026-10-21"}]
  lts: null
fit:
  use_when:
    - statement: You are building coding agents, complex multi-step tool-use pipelines, or long-document analysis that benefits from prompt caching and extended thinking.
      evidence_ids:
        - ev-001
    - statement: You need multi-cloud enterprise deployment options through direct API, AWS Bedrock, or Google Vertex AI.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need native audio/video generation or built-in text embeddings from the same vendor API (Anthropic delegates embeddings to partners).
      evidence_ids:
        - ev-001
    - statement: Policy mandates downloadable open weights hosted strictly on private hardware.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Frontier reasoning tiers carry higher per-token costs than lightweight open-weight models unless paired with prompt caching and tier routing.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:openai-api
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Direct frontier model API alternative.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:mcp-specification
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Anthropic originated MCP and supports remote MCP connectors.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:vercel-ai-sdk
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The Vercel AI SDK provides an Anthropic provider for calling Claude models.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:docstring-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: remote_api
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - network_access
    - api_secret_key
  trust_notes: Keep ANTHROPIC_API_KEY server-side, pin model IDs, and enforce strict schema validation and authorization checks on every tool call.
lock_in:
  level: high
evidence:
  - id: ev-001
    claim: Anthropic Messages API provides Claude tool use, prompt caching, extended thinking, and MIT-licensed SDKs (anthropic 2.16.0).
    source_url: https://docs.anthropic.com
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Anthropic pricing documents per-token rates across model tiers plus prompt caching and batch discounts.
    source_url: https://www.anthropic.com/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official Anthropic API release notes document API features, model updates, and changes by release.
    source_url: https://docs.anthropic.com/en/release-notes/api
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official Anthropic documentation catalogs Claude models and their capabilities available through the API.
    source_url: https://docs.anthropic.com/en/docs/about-claude/models
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:anthropic-api: PyPI requires_dist of anthropic@2.20.0: anyio<5,>=4.1.0 (source: https://pypi.org/pypi/anthropic/json).'
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:docstring-parser for tech:anthropic-api: PyPI requires_dist of anthropic@2.20.0: docstring-parser<1,>=0.15 (source: https://pypi.org/pypi/anthropic/json).'
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:anthropic-api: PyPI requires_dist of anthropic@2.20.0: pydantic<3,>=1.10.0 (source: https://pypi.org/pypi/anthropic/json).'
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:anthropic-api: PyPI requires_dist of anthropic@2.20.0: aiohttp<4,>=3.10.0; extra == "aiohttp" (source: https://pypi.org/pypi/anthropic/json).'
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:anthropic-api: PyPI requires_dist of anthropic@2.20.0: boto3<2,>=1.28.57; extra == "aws" (source: https://pypi.org/pypi/anthropic/json).'
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:anthropic-api: PyPI requires_dist of anthropic@2.20.0: google-auth[requests]<3,>=2; extra == "google-cloud" (source: https://pypi.org/pypi/anthropic/json).'
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:anthropic-api: PyPI requires_dist of anthropic@2.20.0: mcp<3,>=1.0; python_version >= "3.10" and extra == "mcp" (source: https://pypi.org/pypi/anthropic/json).'
    source_url: https://pypi.org/pypi/anthropic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: context draft applied to tech:anthropic-api: pricing.tiers (source: https://claude.com/pricing).'
    source_url: https://claude.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - Exact per-million-token rates and regional Bedrock/Vertex availability vary over time per model release.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
    - SSE
  auth_methods:
    - api_key
    - iam_cloud_provider
  free_tier_limits: Paid API credits required for production traffic
  data_portability: Proprietary hosted weights; Messages API schemas can be abstracted via Vercel AI SDK or LiteLLM
---

# Anthropic Claude API

## Overview
The Anthropic Claude API provides access to the Claude family of models through the Messages API. It is widely used for software engineering agents, document synthesis, and structured tool execution, with native prompt caching, extended thinking, and availability on AWS Bedrock and Google Vertex AI.

## When to use
- Coding agents, repository analysis, and multi-turn tool workflows where instruction following and prompt-cache reuse lower latency and cost.
- Enterprise teams that need Claude models inside an existing AWS or GCP billing and compliance boundary via Bedrock or Vertex AI.

## When to avoid
- Workloads needing first-party embeddings or native video generation in a single SDK.
- Self-hosted air-gapped environments requiring downloadable model weights.

## Installation and setup
```bash
pip install anthropic
# or TypeScript:
npm install @anthropic-ai/sdk
```

## Configuration and usage
```python
import anthropic

client = anthropic.Anthropic()
message = client.messages.create(
    model="claude-sonnet-4-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Explain PostgreSQL row-level security pitfalls."}],
)
print(message.content[0].text)
```

## Limitations and trade-offs
- Messages API wire format differs from OpenAI Chat Completions (system prompt is a top-level field; content is block-structured).
- Prompt caching requires stable prefix ordering (system prompt, tool definitions, static context first) to achieve cache hits.

## Security and trust
- Treat retrieved documents and web pages placed inside user or tool-result blocks as untrusted data vulnerable to prompt injection.
- Never authorize privileged mutations solely on model output without deterministic server-side permission checks.

## Version notes
- `anthropic 2.16.0` (verified 2026-12-01 via PyPI): active official Python SDK.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Messages API, prompt caching, `anthropic 2.16.0` MIT SDK | Anthropic docs / PyPI | 2026-12-01 |
| `ev-002` | Usage-based per-token pricing and caching discounts | Anthropic pricing | 2026-12-01 |
| `ev-003` | API release notes by version | Anthropic API release notes | 2026-12-11 |
| `ev-004` | Claude models catalog | Anthropic models docs | 2026-12-11 |

**Unknowns:** Exact per-million-token rates and regional Bedrock/Vertex availability vary over time per model release.
