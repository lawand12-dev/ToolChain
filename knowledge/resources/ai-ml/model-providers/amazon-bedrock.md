---
schema_version: "2.0.0"
id: "tech:amazon-bedrock"
record_revision: 2
kind: "cloud_service"
name: "Amazon Bedrock"
aliases: ["Bedrock", "Amazon Bedrock Converse API"]
summary: "AWS managed service providing access to foundation models from AWS and third parties via Converse and InvokeModel APIs with IAM-based authentication."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm-sdk", "python", "typescript"]
maintainer:
  name: "Amazon Web Services"
  type: "company"
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/bedrock/"
  documentation: "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  repository: null
  changelog: null
  pricing: "https://aws.amazon.com/bedrock/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "AWS usage-based billing per model invocation under the AWS account's pricing."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Usage-based pricing; token rates vary by model, modality, provider, and region.
    - name: Flex
      price_usd_month: null
      summary: Usage-based inference tier; priced at a 50% discount to Standard for applicable models.
    - name: Priority
      price_usd_month: null
      summary: Usage-based inference tier; priced at a 75% premium to Standard for applicable models.
    - name: Reserved
      price_usd_month: null
      summary: Reserved Tier Pricing is referenced for select models; contact your account team for Provisioned Throughput pricing.
platforms: ["cloud"]
languages: ["Python", "TypeScript", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Model availability is region-dependent; foundation-model terms vary per provider model offered in Bedrock."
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
    - {"statement": "You are already on AWS and need IAM-governed access to multiple foundation models inside your AWS account boundaries.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "You are not on AWS or need a provider-agnostic gateway; direct vendor APIs or OpenRouter-style routers fit better.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "A uniform Converse API abstracts models, but model-specific parameters still differ and must be configured per model.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "AWS-managed multi-model alternative to direct OpenAI API access.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:anthropic-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Consume Anthropic Claude models via Bedrock instead of the direct Anthropic API.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langchain", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "LangChain provides Bedrock chat-model and embedding integrations.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "aws_credentials", "iam_role"]
  trust_notes: "Authenticate through IAM roles and least-privilege policies; enable model access explicitly per Region and keep credentials out of prompts."
evidence:
  - {"id": "ev-001", "claim": "Amazon Bedrock is an AWS managed service for building generative AI applications with foundation models.", "source_url": "https://aws.amazon.com/bedrock/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Bedrock Converse API provides a consistent API across models that support messages, alongside InvokeModel operations.", "source_url": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Bedrock pricing is usage-based per model and documented on the official AWS pricing page.", "source_url": "https://aws.amazon.com/bedrock/pricing/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-004"
    claim: "Official Amazon Bedrock pricing page documents usage-based pricing per model invocation."
    source_url: "https://aws.amazon.com/bedrock/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:amazon-bedrock: pricing.tiers (source: https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html).'
    source_url: https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns: ["Which foundation models are available varies by AWS Region and account enablement; verify per Region at adoption.", "Guardrails, provisioned-throughput pricing, and per-model rates were not pinned in this entry."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "AWS SDK"]
  auth_methods: ["aws_credentials", "iam_role"]
---

# Amazon Bedrock

## Overview
Amazon Bedrock is the AWS managed foundation-model service. Applications call models from AWS and third-party providers through the model-agnostic Converse API (`Converse`/`ConverseStream`) for conversational workloads and lower-level `InvokeModel` operations for model-specific parameters. Authentication uses AWS credentials and IAM roles; billing lands on the AWS account per invocation.

## When to use
- AWS-native teams wanting IAM governance, CloudTrail auditing, and account-boundary networking around model calls.
- Applications that need to switch foundation-model providers inside one AWS account without new vendor contracts.

## When to avoid
- Non-AWS stacks, or teams needing frontier models or pricing not offered in their AWS Region.

## Installation and setup
```bash
pip install boto3   # AWS SDK for Python; credentials via IAM role or AWS profile
```

## Configuration and usage
```python
import boto3, os

client = boto3.client("bedrock-runtime", region_name=os.environ.get("AWS_REGION", "us-east-1"))
resp = client.converse(
    modelId=os.environ["BEDROCK_MODEL_ID"],  # model enabled in this Region
    messages=[{"role": "user", "content": [{"text": "Draft a one-paragraph release note for a bugfix release."}]}],
)
print(resp["output"]["message"]["content"][0]["text"])
```

## Limitations and trade-offs
- Model catalog and features differ by AWS Region; some models require access enablement or provisioned throughput.
- Converse abstracts common parameters but model-specific options still require per-model configuration.

## Security and trust
- Scope IAM policies to specific model ARNs and Regions with least privilege; prefer task roles over static keys.
- Enable Bedrock Guardrails and CloudTrail logging in regulated workloads; keep prompts free of secrets.

## Version notes
- The service is unversioned; no exact latest-stable release is asserted. Verify model availability per Region in the Bedrock console at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AWS Bedrock product page | https://aws.amazon.com/bedrock/ | 2026-12-11 |
| `ev-002` | Bedrock Converse API docs | https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html | 2026-12-11 |
| `ev-003` | Bedrock pricing | https://aws.amazon.com/bedrock/pricing/ | 2026-12-11 |

**Unknowns:** Which foundation models are available varies by AWS Region and account enablement; verify per Region at adoption. Guardrails, provisioned-throughput pricing, and per-model rates were not pinned in this entry.
