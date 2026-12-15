---
schema_version: "2.0.0"
id: "tech:braintrust"
record_revision: 2
kind: "cloud_service"
name: "Braintrust"
aliases: ["Braintrust AI"]
summary: "Hosted AI evaluation and observability platform for scoring LLM outputs, running eval datasets in CI, and tracing production AI applications."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "llm-api", "evaluation", "observability", "testing", "analytics", "python", "typescript"]
maintainer:
  name: "Braintrust"
  type: "company"
  url: "https://www.braintrust.dev"
links:
  official_site: "https://www.braintrust.dev"
  documentation: "https://www.braintrust.dev/docs"
  repository: "https://github.com/braintrustdata/braintrust-sdk-javascript"
  changelog: null
  pricing: "https://www.braintrust.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free starter tier plus paid plans scaling with evaluation/monitoring usage, per official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: 'Free tier: 10 Braintrust credits, 1 GB processed data, 10k scores, 14-day data retention, unlimited users/projects/datasets/playgrounds/experiments; additional data/scores billed as used'
    - name: Pro
      price_usd_month: 249
      summary: 100 Braintrust credits, 5 GB processed data, 50k scores, 30-day data retention, custom charts, environments, priority support, RBAC; fixed fee plus overage for extra data/scores
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing: advanced data retention/export, RBAC, premium support, on-prem or hosted deployment for high-volume or privacy-sensitive workloads'
platforms: ["cloud", "browser"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted SaaS for evals/observability; exact plan limits are published on the pricing page and change over time."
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
    - {"statement": "You need managed dataset evaluations, scoring functions, and production tracing for LLM features in one platform.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You require fully self-hosted open-source observability (consider Langfuse), or only prompt-file tests in CI (Promptfoo).", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Hosted evaluation data (prompts, traces, datasets) leaves your environment; review retention and PII handling before connecting production.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Langfuse is the open-source/self-hostable alternative in the same observability category.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:promptfoo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Promptfoo emphasises local/CI prompt and model testing from config files.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:arize-phoenix", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Phoenix is another tracing/evaluation alternative for LLM applications.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Traces and eval datasets may contain prompts/customer data; configure redaction/samplers and scope API keys per project."
evidence:
  - {"id": "ev-001", "claim": "Braintrust is a hosted platform for AI evaluation, monitoring, and observability per its official site and docs.", "source_url": "https://www.braintrust.dev/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Braintrust documentation covers evals, scorers, datasets, and production tracing/logging for LLM applications.", "source_url": "https://www.braintrust.dev/docs/guides/evals", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Braintrust offers a free starter tier and paid plans with transparent pricing per its official pricing page.", "source_url": "https://www.braintrust.dev/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-004"
    claim: "Official Braintrust pricing page lists a free starter tier and paid plans for its hosted AI evaluation and observability platform."
    source_url: "https://www.braintrust.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact plan quotas, per-unit pricing, and retention windows were not pinned here; check the pricing page at adoption.", "Data-residency/region options for traces were not verified in this entry."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Braintrust

## Overview
Braintrust is a hosted platform for evaluating and monitoring LLM applications. Developers define datasets and programmatic/LLM-judge scorers, run experiments (including in CI), compare prompt/model variants, and log production traces with scores, feedback, and cost/latency. Python and TypeScript SDKs instrument applications with a project API key.

## When to use
- Systematic eval programmes: regression datasets, scorer functions, and experiment tracking across prompt/model changes.
- Production LLM tracing with feedback loops from users annotating bad outputs.

## When to avoid
- Air-gapped/self-hosted mandates (use Langfuse self-hosted or Phoenix) or tiny config-file-only prompt tests (Promptfoo).

## Installation and setup
```bash
pip install braintrust
# TypeScript: npm install braintrust
```

## Configuration and usage
```python
from braintrust import Eval, F1

def task(inputs):
    return {"output": f"Answer about {inputs['topic']}"}

Eval(
    "smoke-eval",
    data={"topic": ["idempotency", "connection pooling"]},
    task=task,
    scores=[F1],
)
```

## Limitations and trade-offs
- Managed-cloud data path: prompts/traces/eval corpora leave your VPC unless you redact/sample aggressively.
- Scorer quality (especially LLM judges) still needs human calibration; platform metrics are not ground truth.

## Security and trust
- Scope BRAINTRUST_API_KEY per environment and redact secrets/PII before logging traces.
- Review data-retention and subprocessor terms before sending production payloads.

## Version notes
- The service is unversioned; no exact latest-stable release is asserted. Confirm plan limits on the official pricing page at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official documentation | https://www.braintrust.dev/docs | 2026-12-11 |
| `ev-002` | Evaluation guides | https://www.braintrust.dev/docs/guides/evals | 2026-12-11 |
| `ev-003` | Official pricing | https://www.braintrust.dev/pricing | 2026-12-11 |

**Unknowns:** Exact plan quotas, per-unit pricing, and retention windows were not pinned here; check the pricing page at adoption. Data-residency/region options for traces were not verified in this entry.
