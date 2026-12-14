---
schema_version: "2.0.0"
id: "tech:vertex-ai"
record_revision: 1
kind: "cloud_service"
name: "Google Vertex AI"
aliases: ["Vertex AI", "Gemini on Vertex AI", "Model Garden"]
summary: "Google Cloud managed ML platform giving API access to Gemini and partner/open models via Model Garden with Google-account IAM authentication."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm-sdk", "python", "typescript"]
maintainer:
  name: "Google Cloud"
  type: "company"
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com/vertex-ai"
  documentation: "https://cloud.google.com/vertex-ai/generative-ai/docs"
  repository: null
  changelog: null
  pricing: "https://cloud.google.com/vertex-ai/generative-ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Google Cloud usage-based billing per model invocation under the project's pricing and quota terms."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Gemini Enterprise Flexible Savings Plan - 1 Year
      price_usd_month: null
      summary: Usage-based discounted pricing; rates vary by operation and are billed hourly or per unit, with a 1-year commitment.
    - name: Gemini Enterprise Flexible Savings Plan - 3 Year
      price_usd_month: null
      summary: Usage-based discounted pricing; rates vary by operation and are billed hourly or per unit, with a 3-year commitment.
platforms: ["cloud"]
languages: ["Python", "TypeScript", "Java", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Model Garden catalog spans Google, partner, and open-source models; availability and terms vary per model and Region."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {"statement": "You are on Google Cloud and want Gemini plus Model Garden models behind Google IAM with project-level quota and billing.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need vendor-neutral routing or a non-Google deployment target; direct APIs or gateways fit better.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Deep GCP integration trades against portability: auth, quotas, and endpoints are Google-Cloud-specific.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:gemini-api", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Gemini models are also reachable through Vertex AI endpoints in Model Garden.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Google-Cloud-native multi-model alternative to the direct OpenAI API.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vercel-ai-sdk", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Vercel AI SDK exposes a Vertex AI provider package for Gemini models.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "google_credentials", "service_account_key"]
  trust_notes: "Use short-lived Google credentials or Workload Identity; scope service accounts to specific models and projects via IAM."
evidence:
  - {"id": "ev-001", "claim": "Vertex AI's Model Garden centralizes discovering, customizing, and deploying Google, partner, and open-source models.", "source_url": "https://cloud.google.com/model-garden", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Google Cloud documentation describes using models from the Model Garden catalog via Vertex AI endpoints.", "source_url": "https://docs.cloud.google.com/gemini/platform/models/model-garden/use-models", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Vertex AI Gemini pricing is usage-based and documented on the official Google Cloud pricing page.", "source_url": "https://cloud.google.com/vertex-ai/generative-ai/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:vertex-ai: license.spdx (source: https://cloud.google.com/vertex-ai/generative-ai/pricing).'
    source_url: https://cloud.google.com/vertex-ai/generative-ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:vertex-ai: pricing.tiers (source: https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing).'
    source_url: https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns: ["Per-model availability, context limits, and token prices vary across the Model Garden catalog and by Region; verify at adoption.", "Partner-model licensing inside Model Garden follows each model's own terms, not Google's."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "gRPC via client SDKs"]
  auth_methods: ["google_oauth2", "service_account_key", "workload_identity"]
---

# Google Vertex AI

## Overview
Google Vertex AI is Google Cloud's managed ML platform; for LLM applications its relevant surfaces are the Gemini API endpoints and Model Garden, a catalog of first-party, partner, and open-source models callable through project-scoped REST endpoints. Authentication uses Google IAM credentials (OAuth2, service-account keys, or Workload Identity), and usage bills to the Google Cloud project.

## When to use
- GCP-native teams building on Gemini or Model Garden models with IAM and quotas already in place.
- Enterprises needing Google's data-processing terms for Gemini inside their cloud organization.

## When to avoid
- Multi-cloud or on-prem deployments where Google-specific auth and endpoints create lock-in.
- Workloads needing a specific model that Model Garden does not offer in the required Region.

## Installation and setup
```bash
# Use Google Cloud client libraries with Application Default Credentials:
pip install google-cloud-aiplatform
```

## Configuration and usage
```bash
export PROJECT_ID="my-project" REGION="us-central1" MODEL_ID="gemini-2.0-flash"
curl -s "https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${MODEL_ID}:generateContent" \
  -H "Authorization: Bearer $(gcloud auth print-access-token)" -H "Content-Type: application/json" \
  -d '{"contents":[{"role":"user","parts":[{"text":"Explain idempotency keys in one paragraph."}]}]}'
```

## Limitations and trade-offs
- Model Garden terms differ per model: Google, partner, and open models carry distinct licenses and pricing.
- Endpoint URLs, quotas, and regional availability are Google-Cloud-specific, raising migration cost to other clouds.

## Security and trust
- Prefer Workload Identity or short-lived tokens over long-lived service-account keys; scope IAM roles per project.
- Keep prompts free of secrets; enable audit logging for model calls in regulated projects.

## Version notes
- The service is unversioned; no exact latest-stable release is asserted. Confirm the model ID and regional endpoint in Model Garden at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Model Garden overview | https://cloud.google.com/model-garden | 2026-12-11 |
| `ev-002` | Model Garden use-models docs | https://docs.cloud.google.com/gemini/platform/models/model-garden/use-models | 2026-12-11 |
| `ev-003` | Vertex AI pricing | https://cloud.google.com/vertex-ai/generative-ai/pricing | 2026-12-11 |

**Unknowns:** Per-model availability, context limits, and token prices vary across the Model Garden catalog and by Region; verify at adoption. Partner-model licensing inside Model Garden follows each model's own terms, not Google's.
