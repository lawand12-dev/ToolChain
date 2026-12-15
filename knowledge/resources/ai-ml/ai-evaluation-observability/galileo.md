---
schema_version: "2.0.0"
id: "tech:galileo"
record_revision: 2
kind: "cloud_service"
name: "Galileo AI"
aliases: ["Galileo (evaluation)"]
summary: "Managed SaaS platform for evaluating and observability of LLM/RAG/agent applications, scoring traces and guardrail outcomes."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "evaluation", "observability", "llm", "api-first"]
maintainer:
  name: "Galileo AI"
  type: "company"
  url: "https://www.galileo.ai"
links:
  official_site: "https://www.galileo.ai"
  documentation: "https://docs.galileo.ai"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Hosted usage/pricing tiers were not pinned in this record; verify current plans at adoption."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Agent Observability usage pricing: .50 per 10k spans/month; starting at 00 per month per 1.2 million spans annually, billed annually.'
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted LLM evaluation/observability (trace scoring, RAG/agent evaluators and guardrails); SDK/API evolve."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You need hosted evaluation scoring for LLM/RAG/agent traces without building an eval pipeline.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want managed observability plus evaluator/guardrail metrics in one SaaS.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your policy forbids sending prompts/traces to a third-party SaaS, or you must self-host evaluation.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need local unit tests for prompts; an in-process evaluation library suffices.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Managed evaluators/observability trade against sending trace data to a vendor and usage-based cost.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Self-hostable LLM observability alternative to Galileo hosted evaluation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:braintrust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted LLM evaluation/observability alternative with a different scoring workflow.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:langsmith", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "LangSmith is another hosted LLM evaluation and observability platform competing with Galileo.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Scope Galileo API keys per project, minimise/redact trace payloads before sending them, and review vendor retention terms."
evidence:
  - {"id": "ev-001", "claim": "Galileo AI presents its LLM application evaluation and observability platform on its official site.", "source_url": "https://www.galileo.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Galileo documentation covers logging traces and running evaluations with its SDK/API.", "source_url": "https://docs.galileo.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Galileo presents its LLM application evaluation and observability platform on its official site under proprietary service terms."
    source_url: "https://www.galileo.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:galileo: pricing.tiers (source: https://www.splunk.com/en_us/products/pricing.html#agent-observability).'
    source_url: https://www.splunk.com/en_us/products/pricing.html#agent-observability
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Evaluators, pricing, data-retention, and SDK APIs change over time; verify regions/compliance at adoption."
  - "Latest stable version is not asserted here; hosted SaaS is unversioned, pin SDK/API version at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Python SDK"]
  auth_methods: ["api_key"]
---

# Galileo AI

## Overview
Galileo AI is a managed SaaS for LLM, RAG, and agent application evaluation and observability: teams log traces/runs and apply hosted evaluators (correctness, grounding, toxicity, agent metrics) and guardrail scoring. The trade-off is sending trace payloads to a vendor under their retention/pricing terms.

## When to use
- You need hosted evaluation scoring for LLM/RAG/agent traces without building an eval pipeline.
- You want managed observability plus evaluator/guardrail metrics in one SaaS.

## When to avoid
- Your policy forbids sending prompts/traces to a third-party SaaS, or you must self-host evaluation.
- You only need local unit tests for prompts; an in-process evaluation library suffices.

## Installation and setup
No local service to install; authenticate to Galileo with an API key scoped to your project:
```bash
export GALILEO_API_KEY="<api-key>"  # store in your secret manager, never in code
```

## Configuration and usage
Integrate through the pinned Galileo SDK or REST API from the docs:
```python
# Pin the Galileo SDK version from the docs, then log/score traces, e.g.:
import os

print("GALILEO_API_KEY set:", bool(os.environ.get("GALILEO_API_KEY")))
print("Create a pinned Galileo client/run and score your LLM traces per docs")
```

## Limitations and trade-offs
- Hosted scoring sends prompts/outputs/metadata to Galileo; redaction and retention terms must fit your data policy.
- Evaluator behaviour and pricing evolve; re-baseline score thresholds when the vendor updates models.

## Security and trust
- Scope API keys per project/environment and redact secrets/PII from traces before export.
- Review vendor data-retention, subprocessor, and region terms for regulated workloads.

## Version notes
- Hosted SaaS is unversioned; pin Galileo SDK/API version and evaluator versions you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Galileo official site | https://www.galileo.ai | 2026-12-11 |
| `ev-002` | Galileo documentation | https://docs.galileo.ai | 2026-12-11 |

**Unknowns:** Evaluators, pricing, data-retention, and SDK APIs change over time; verify regions/compliance at adoption. Latest stable version is not asserted here; hosted SaaS is unversioned, pin SDK/API version at adoption time.
