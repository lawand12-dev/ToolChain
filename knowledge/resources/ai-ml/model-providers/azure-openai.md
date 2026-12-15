---
schema_version: "2.0.0"
id: "tech:azure-openai"
record_revision: 2
kind: "cloud_service"
name: "Azure OpenAI"
aliases: ["Azure OpenAI Service", "Microsoft Azure OpenAI"]
summary: "Microsoft Azure managed OpenAI-compatible API for hosted frontier models with Entra ID auth, Azure networking, and regional data-boundary controls."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "python", "typescript"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://azure.microsoft.com"
links:
  official_site: "https://azure.microsoft.com/en-us/products/ai-services/openai-service"
  documentation: "https://learn.microsoft.com/en-us/azure/ai-services/openai/"
  repository: null
  changelog: null
  pricing: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Azure usage-based per-token/per-request billing under the Azure subscription; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard (On-Demand)
      price_usd_month: null
      summary: Pay-as-you-go for input and output tokens; usage-based, with prices per token shown by model.
    - name: Provisioned (PTUs)
      price_usd_month: null
      summary: Reserve throughput for predictable capacity; charged per PTU hour regardless of usage, with monthly and annual reservations available. Minimums and reservation rates vary by model.
    - name: Batch API
      price_usd_month: null
      summary: Usage-based language model pricing; completions are returned within 24 hours at a 50% discount on Global Standard Pricing.
platforms: ["cloud"]
languages: ["Python", "TypeScript", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Azure-hosted deployments of OpenAI models with region pinning and enterprise controls; model catalogue varies by region."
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
    - {"statement": "You are already on Azure and need OpenAI models behind Entra ID, private networking, and Azure Monitor governance.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need regional data residency or content filtering controls offered by the Azure service.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are not on Azure; direct OpenAI or another cloud model API avoids the extra Azure tenancy layer.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need a specific model or region the Azure catalogue does not offer.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Azure governance and networking come with account, region, and quota management on top of model API usage.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Azure-managed OpenAI-compatible API instead of the direct OpenAI API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:amazon-bedrock", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Multi-model AI service alternative inside the Azure cloud boundary instead of AWS Bedrock.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vertex-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Azure OpenAI and Vertex AI both provide hosted model APIs inside their respective enterprise clouds.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "azure_credentials", "api_key"]
  trust_notes: "Keep Azure keys or Entra tokens server-side, scope them per deployment, and treat prompts as data leaving your boundary to Microsoft's service."
evidence:
  - {"id": "ev-001", "claim": "Azure OpenAI documentation describes OpenAI-compatible APIs for Azure-hosted model deployments with Azure authentication.", "source_url": "https://learn.microsoft.com/en-us/azure/ai-services/openai/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Microsoft's Azure OpenAI product page presents hosted OpenAI models with enterprise security and regional deployment options.", "source_url": "https://azure.microsoft.com/en-us/products/ai-services/openai-service/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Azure pricing page presents pricing details for Azure OpenAI."
    source_url: "https://azure.microsoft.com/en-us/pricing/details/azure-openai/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:azure-openai: pricing.tiers (source: https://azure.microsoft.com/en-us/pricing/details/azure-openai/).'
    source_url: https://azure.microsoft.com/en-us/pricing/details/azure-openai/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Available models, deployment quotas, and per-token rates vary by Azure region and subscription; verify at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenAI-compatible"]
  auth_methods: ["api_key", "microsoft_entra_id"]
---

# Azure OpenAI

## Overview
Azure OpenAI Service exposes OpenAI models (GPT-class chat, embeddings, and related endpoints) as Azure-managed deployments behind an OpenAI-compatible API. Calls authenticate with Azure API keys or Microsoft Entra ID tokens, deployments can be pinned to an Azure region, and billing lands on the Azure subscription.

## When to use
- You are already on Azure and need OpenAI models behind Entra ID, private networking, and Azure Monitor governance.
- You need regional data residency or content filtering controls offered by the Azure service.

## When to avoid
- You are not on Azure; direct OpenAI or another cloud model API avoids the extra Azure tenancy layer.
- You need a specific model or region the Azure catalogue does not offer.

## Installation and setup
No local service to install; use the OpenAI SDK pointed at your Azure resource, with credentials from the environment.
```bash
pip install openai
```

## Configuration and usage
Create an Azure-scoped client and call a named deployment:
```python
import os
from openai import AzureOpenAI

client = AzureOpenAI(
    api_key=os.environ["AZURE_OPENAI_API_KEY"],
    azure_endpoint=os.environ["AZURE_OPENAI_ENDPOINT"],
    api_version="2024-10-21",
)
resp = client.chat.completions.create(
    model=os.environ["AZURE_OPENAI_DEPLOYMENT"],
    messages=[{"role": "user", "content": "Draft a one-line summary of this incident."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Model availability and rate limits are per Azure region and deployment quota, not global.
- Feature parity with the direct OpenAI API lags whenever Azure rolls out new endpoints or models.

## Security and trust
- Scope keys per deployment and environment; prefer Entra ID managed identities in production.
- Enable Azure content filters intentionally; defaults differ from the direct OpenAI API and affect outputs.

## Version notes
- Hosted service is unversioned; pin the API version string and deployment name, and confirm model availability in your region at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Azure OpenAI documentation | https://learn.microsoft.com/en-us/azure/ai-services/openai/ | 2026-12-11 |
| `ev-002` | Microsoft's Azure OpenAI product page | https://azure.microsoft.com/en-us/products/ai-services/openai-service/ | 2026-12-11 |

**Unknowns:** Available models, deployment quotas, and per-token rates vary by Azure region and subscription; verify at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
