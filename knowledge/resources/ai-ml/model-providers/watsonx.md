---
schema_version: "2.0.0"
id: "tech:watsonx"
record_revision: 2
kind: "cloud_service"
name: "IBM watsonx.ai"
aliases: ["watsonx.ai", "IBM watsonx"]
summary: "IBM cloud AI studio and API for hosting IBM Granite plus third-party foundation models with governance, prompt tooling, and usage-based billing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "python"]
maintainer:
  name: "IBM"
  type: "company"
  url: "https://www.ibm.com"
links:
  official_site: "https://www.ibm.com/watsonx"
  documentation: "https://www.ibm.com/docs/en/watsonx-as-a-service"
  repository: null
  changelog: null
  pricing: "https://www.ibm.com/products/watsonx-ai"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "IBM Cloud usage-based pricing by model and compute unit; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free Toolbox playground
      price_usd_month: 0
      summary: Free; includes up to 300,000 foundation-model tokens per month, 20 Compute Usage Hours (CUH) per month, and 100 text-extraction documents per month.
    - name: Essentials (Pay-as-you-go)
      price_usd_month: null
      summary: Pay-as-you-go production deployments; starting at USD 0/month. Feature charges include usage-based rates; advanced support with SLAs starts at USD 200 per month.
    - name: Standard (Pay-as-you-go)
      price_usd_month: null
      summary: Pay-as-you-go enterprise production; starting at USD 1,110/month. Feature charges include usage-based rates; advanced support with SLAs starts at USD 200 per month.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed watsonx.ai service centred on IBM Granite models plus partner models; deployment variants differ from the hosted API."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You want IBM Granite models behind IBM Cloud IAM with governance and AI-studio tooling around them.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are standardised on IBM Cloud and need audit, lineage, and prompt tooling in one managed service.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are not on IBM Cloud; self-hosting Granite weights or using another model API is simpler.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need model-specific features that a given watsonx deployment does not expose.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Integrated studio and governance tooling trade against IBM-only tenancy, IAM, and project configuration.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:amazon-bedrock", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "IBM-managed multi-model AI platform alternative instead of AWS Bedrock.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vertex-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed foundation-model platform alternative inside IBM Cloud instead of Google Vertex AI.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "IBM Granite models used through watsonx are also distributed openly through Hugging Face Hub."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "ibm_cloud_credentials", "api_key"]
  trust_notes: "Authenticate with scoped IBM Cloud API keys, keep project credentials out of prompts, and review data-routing settings for the chosen instance."
evidence:
  - {"id": "ev-001", "claim": "IBM watsonx documentation describes watsonx.ai as a studio and API for building and deploying AI models including Granite.", "source_url": "https://www.ibm.com/docs/en/watsonx-as-a-service", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "IBM's watsonx product page presents the managed watsonx.ai platform for enterprise AI applications and governance.", "source_url": "https://www.ibm.com/watsonx", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official IBM watsonx.ai product page presents the managed platform for building and deploying AI models."
    source_url: "https://www.ibm.com/products/watsonx-ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:watsonx: pricing.tiers (source: https://www.ibm.com/products/watsonx-ai/pricing).'
    source_url: https://www.ibm.com/products/watsonx-ai/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Deployed model catalogue, quotas, and pricing vary by watsonx instance and region; verify at adoption."
  - "On-premises watsonx deployment variants are out of scope for this hosted-service record."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key", "ibm_cloud_iam"]
---

# IBM watsonx.ai

## Overview
IBM watsonx.ai is IBM's managed AI platform: a studio and REST API for consuming IBM Granite and third-party foundation models with prompt tooling, guardrails, and governance. Access uses IBM Cloud IAM credentials and an API key, and usage is billed to the IBM Cloud account.

## When to use
- You want IBM Granite models behind IBM Cloud IAM with governance and AI-studio tooling around them.
- You are standardised on IBM Cloud and need audit, lineage, and prompt tooling in one managed service.

## When to avoid
- You are not on IBM Cloud; self-hosting Granite weights or using another model API is simpler.
- You need model-specific features that a given watsonx deployment does not expose.

## Installation and setup
No local service; install the IBM Python SDK and authenticate with an IBM Cloud API key.
```bash
pip install ibm-watsonx-ai
```

## Configuration and usage
Build a model client for a watsonx project (check current model IDs in the pinned SDK version):
```python
import os
from ibm_watsonx_ai.foundation_models import ModelInference
from ibm_watsonx_ai.credentials import Credentials

model = ModelInference(
    model_id=os.environ["WATSONX_MODEL_ID"],
    credentials=Credentials(
        api_key=os.environ["IBM_CLOUD_API_KEY"],
        url="https://us-south.ml.cloud.ibm.com",
    ),
    params={"max_new_tokens": 256, "temperature": 0.2},
)
print(model.generate_text("Summarise this ticket in one sentence."))
```

## Limitations and trade-offs
- Model IDs, parameters, and availability differ between watsonx instances and regions.
- You inherit IBM project/IAM configuration overhead even for simple inference calls.

## Security and trust
- Scope IBM Cloud API keys per project and rotate them; never embed keys in client-side code.
- Review the instance region and logging settings before sending regulated data to the service.

## Version notes
- Hosted service is unversioned; pin the SDK version and model ID, and confirm available models in your instance at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | IBM watsonx documentation | https://www.ibm.com/docs/en/watsonx-as-a-service | 2026-12-11 |
| `ev-002` | IBM's watsonx product page | https://www.ibm.com/watsonx | 2026-12-11 |

**Unknowns:** Deployed model catalogue, quotas, and pricing vary by watsonx instance and region; verify at adoption. On-premises watsonx deployment variants are out of scope for this hosted-service record. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
