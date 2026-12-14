---
schema_version: 2.0.0
id: tech:cohere-api
record_revision: 3
kind: cloud_service
name: Cohere API
aliases:
- cohere
- cohere-python-sdk
summary: Managed API for Cohere's Command family and enterprise RAG/search models (embed, rerank, chat) with a Python SDK (ClientV2) and REST API.
primary_category: ai-ml
subcategory: model-providers
tags:
- managed-saas
- llm-api
- rag
- api-first
- python
maintainer:
  name: Cohere
  type: company
  url: https://cohere.com
external_ids:
  github_repo: cohere-ai/cohere-python
  pypi_package: cohere
  purl: pkg:pypi/cohere@7.3.3
  context7_id: /cohere-ai/cohere-python
links:
  official_site: https://cohere.com
  documentation: https://docs.cohere.com/docs/chat-api
  repository: https://github.com/cohere-ai/cohere-python
  changelog: https://github.com/cohere-ai/cohere-python/releases
  security_advisories: https://github.com/cohere-ai/cohere-python/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: usage_based
  summary: API usage pricing per model/call; SDK is MIT-licensed. Free trial credits historically offered.
  status: verified
  evidence_ids:
  - ev-001
  tiers:
    - name: Fixed
      price_usd_month: null
      summary: Model Vault pricing is based on the GPUs your model runs on and the number of replicas; monthly or annual commit pricing is available.
    - name: Flex
      price_usd_month: null
      summary: Model Vault pricing is based on the GPUs your model runs on and the number of replicas; monthly or annual commit pricing is available.
platforms:
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: cohere-python 7.3.3 verified on GitHub (cohere-ai/cohere-python) on 2026-12-11 under MIT; the hosted API models are a separate managed service.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 7.3.3
  lts: null
  tracked_majors:
  - major: '7'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build RAG/search products and want managed chat plus hosted embed/rerank endpoints tuned for retrieval quality in one API.
    evidence_ids:
    - ev-002
  - statement: You need an OpenAI-API-alternative provider with enterprise deployment options (single-tenant/VPC) for regulated workloads.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You require data to stay on your infrastructure or use the weights of a specific open model; a managed API is the wrong boundary.
    evidence_ids:
    - ev-002
  - statement: Your prompts contain data you cannot send to a third-party processor under your compliance regime (check DPA/region options first).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Enterprise RAG-oriented polish and provider diversity, at the cost of per-token/per-call billing and sending prompts to an external processor.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:openai-api
  relation: alternative_to
  source_version_range: '>=7.0'
  target_version_range: null
  conditions: OpenAI-compatible wire formats make providers substitutable at the SDK layer; Cohere differentiates with embed/rerank/RAG tooling.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:anthropic-api
  relation: alternative_to
  source_version_range: '>=7.0'
  target_version_range: null
  conditions: Alternative managed chat-model provider; choose by model quality/latency and RAG/search features, not wire protocol.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:vercel-ai-sdk
  relation: works_with
  source_version_range: '>=7.0'
  target_version_range: null
  conditions: AI SDK provider packages speak to Cohere's API, letting app code swap providers behind a common interface.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: pypi
  openssf_scorecard: 5.2
  permissions_required:
  - outbound_network
  - api_key
  trust_notes: 'COHERE_API_KEY unlocks billed usage and your data leaves to Cohere''s cloud: keep keys server-side only, set spend limits, and review data-processing terms for regulated content.'
lock_in:
  level: high
evidence:
- id: ev-001
  claim: The cohere Python SDK 7.3.3 is published on GitHub (cohere-ai/cohere-python) under MIT.
  source_url: https://github.com/cohere-ai/cohere-python/releases
  source_tier: tier1_official_primary
  version_scope: 7.3.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Cohere Chat API documentation covers the ClientV2 chat endpoint, messages, and tools.
  source_url: https://docs.cohere.com/docs/chat-api
  source_tier: tier1_official_primary
  version_scope: 7.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Cohere documentation covers embeddings and rerank endpoints used in RAG pipelines.
  source_url: https://docs.cohere.com/docs/embeddings
  source_tier: tier1_official_primary
  version_scope: 7.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Cohere model documentation lists hosted Command-family models available through the API.
  source_url: https://docs.cohere.com/docs/models
  source_tier: tier1_official_primary
  version_scope: 7.x
  observed_at: '2026-12-11'
unknowns:
- Current hosted model names/pricing and token limits change independently of the SDK release; confirm the exact model id in Cohere's model list at integration time.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
  - REST
  - Python SDK (ClientV2)
  auth_methods:
  - api_key
  free_tier_limits: Trial credits for evaluation; production usage is billed per model
  data_portability: Prompts/embeddings are portable data; hosted model behavior and rerank/embed spaces are not directly portable to self-hosted equivalents
---

# Cohere API

## Overview
Cohere is a managed model provider whose API covers the full enterprise AI surface: Command-family chat models with tool use, hosted embedding models for vector search, and rerank models that reorder retrieved passages — the three calls a production RAG stack needs. The official Python SDK (`cohere-ai/cohere-python`, MIT) exposes these through `ClientV2` (chat, embed, rerank) over REST. Cohere's differentiator vs generalist providers is retrieval-centric tooling and deployment flexibility (including private/single-tenant options) for enterprise search and support use cases.

## When to use
- You build RAG/search products and want managed chat plus hosted embed/rerank endpoints tuned for retrieval quality in one API.
- You need an OpenAI-API-alternative provider with enterprise deployment options (single-tenant/VPC) for regulated workloads.
- You evaluate multiple model providers behind a common SDK/gateway and want Cohere's Command family in the comparison set.

## When to avoid
- You require data to stay on your infrastructure or use the weights of a specific open model; a managed API is the wrong boundary.
- Your prompts contain data you cannot send to a third-party processor under your compliance regime (check DPA/region options first).

## Installation and setup
Install the pinned SDK:

```bash
pip install cohere==7.3.3
```

## Configuration and usage
Chat with tools-ready messages through ClientV2 (model id pinned; confirm availability in the current model list):

```python
import os
import cohere

client = cohere.ClientV2(api_key=os.environ['COHERE_API_KEY'])
response = client.chat(
    model='command-a-03-2025',
    messages=[{'role': 'user', 'content': 'Summarize our refund policy in two sentences.'}],
)
print(response.message.content[0].text)
```

Rerank retrieved passages before stuffing the prompt (the RAG pattern Cohere is known for):

```python
results = client.rerank(model='rerank-v3.5', query='refund window', documents=['30 days for refunds.', 'Free shipping over $50.'], top_n=1)
print(results.results[0].document.text)
```

## Limitations and trade-offs
- Hosted models are closed endpoints: behavior, context limits, and pricing change server-side without an SDK release.
- Embed/rerank spaces are provider-specific: vectors from Cohere embedders are not interchangeable with other providers'.
- Usage billing scales with retrieval volume; embedding/reranking large corpora needs cost modeling per document.

## Security and trust
- Keep `COHERE_API_KEY` server-side (env/secret manager), set API spend alerts, and scope keys per environment.
- Review Cohere's data retention/DPA for your tier before sending customer documents or PII through chat/embed/rerank calls.

## Version notes
SDK `7.3.3` (2026-11-18) is the latest verified release as of 2026-12-11.
SDK version does not pin hosted model revisions: pin explicit model ids (not floating aliases) in production prompts and evals.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The cohere Python SDK 7.3.3 is published on GitHub (cohere-ai/cohere-python) under MIT. | github.com | 2026-12-11 |
| `ev-002` | Official Cohere Chat API documentation covers the ClientV2 chat endpoint, messages, and tools. | docs.cohere.com | 2026-12-11 |
| `ev-003` | Official Cohere documentation covers embeddings and rerank endpoints used in RAG pipelines. | docs.cohere.com | 2026-12-11 |
| `ev-004` | Cohere model documentation lists hosted Command-family models available through the API. | docs.cohere.com | 2026-12-11 |

**Unknowns:** Current hosted model names/pricing and token limits change independently of the SDK release; confirm the exact model id in Cohere's model list at integration time.
