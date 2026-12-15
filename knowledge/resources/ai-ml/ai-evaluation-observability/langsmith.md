---
schema_version: "2.0.0"
id: "tech:langsmith"
record_revision: 2
kind: "cloud_service"
name: "LangSmith"
aliases: ["LangSmith by LangChain"]
summary: "LangChain's hosted platform for tracing LLM/agent runs, managing datasets, and running evaluations with prompt and deployment monitoring."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "observability", "evaluation", "llm", "api-first", "llm-sdk"]
maintainer:
  name: "LangChain"
  type: "company"
  url: "https://www.langchain.com"
links:
  official_site: "https://www.langchain.com/langsmith"
  documentation: "https://docs.smith.langchain.com"
  repository: "https://github.com/langchain-ai/langsmith-python"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Commercial SaaS pricing mixes seats and traced-usage volume; exact tiers were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: $0 per seat per month, then pay as you go; 1 seat and up to 5k base traces/month included.
    - name: Plus
      price_usd_month: 39
      summary: $39 per seat per month, then pay as you go; unlimited seats and up to 10k base traces/month included.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing, then pay as you go; custom seats and workspaces, with self-hosted and hybrid deployment options.
platforms: ["cloud", "browser"]
languages: ["Python", "TypeScript", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted observability/evaluation SaaS tightly integrated with LangChain/LangGraph instrumentation."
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
    - {"statement": "You run LangChain/LangGraph agents and want hosted tracing, dataset evaluation, and prompt iteration in one UI.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need managed LLM observability without operating a tracing backend.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You require self-hosted tracing inside your VPC (compare open alternatives such as Langfuse) or non-LLM APM.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your prompts/completions cannot leave your environment for a third-party SaaS.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Deep LangChain-ecosystem integration and managed scale trade against SaaS lock-in and sensitive trace payloads leaving your boundary.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "LangSmith is the managed LangChain-native option; Langfuse is the open-source/self-hostable alternative.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langchain", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LangSmith tracing integrates natively with LangChain and LangGraph run instrumentation.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:mlflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both track experiments and increasingly LLM traces; LangSmith focuses on agent tracing/evals, MLflow on broader ML lifecycle.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Traces contain prompts and outputs; enable redaction/masking where available, send only approved payloads, and scope API keys per project."
evidence:
  - {"id": "ev-001", "claim": "LangSmith documentation describes tracing, datasets, and evaluations for LLM applications built with LangChain tooling.", "source_url": "https://docs.smith.langchain.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LangChain's LangSmith product page presents hosted tracing, evaluation, and monitoring for LLM/agents applications.", "source_url": "https://www.langchain.com/langsmith", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "LangChain's LangSmith product page presents hosted tracing, evaluation, and monitoring for LLM and agent applications."
    source_url: "https://www.langchain.com/langsmith"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact plan tiers, trace-volume pricing, retention, and any enterprise self-hosting options were not pinned here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# LangSmith

## Overview
LangSmith is LangChain's hosted platform for observing and evaluating LLM applications. It captures traces of chains and agents (prompts, tool calls, tokens, latency, cost), manages evaluation datasets, and supports prompt iteration and monitoring from a hosted UI and APIs.

## When to use
- Debugging LangChain/LangGraph agents with full run traces.
- Running dataset evaluations and prompt experiments from a managed platform.

## When to avoid
- Self-hosted/VPC observability requirements, where open-source alternatives fit better.
- Sending regulated or secret-bearing prompts to a third-party SaaS without approval.

## Installation and setup
Install the SDK and point it at LangSmith with environment variables (no tracing backend to operate):
```bash
pip install langsmith
```

## Configuration and usage
Trace a function and log it to a LangSmith project (keys stay server-side):
```python
import os
from langsmith import Client, traceable

os.environ.setdefault("LANGSMITH_TRACING", "true")  # enable tracing
os.environ.setdefault("LANGSMITH_PROJECT", "support-agent")

client = Client()  # reads LANGSMITH_API_KEY from the environment


@traceable(run_type="chain")
def summarise(ticket: str) -> str:
    return f"Summary ({len(ticket)} chars)"


print(summarise("Customer cannot reset SSO password."))
print(client.list_projects())
```

## Limitations and trade-offs
- Managed convenience comes with per-seat/trace pricing to model at production volume.
- Trace payloads can be large and sensitive; sampling, truncation, and masking need explicit configuration.

## Security and trust
- Keep LANGSMITH_API_KEY server-side and issue per-environment keys.
- Configure redaction for secrets/PII before enabling tracing on customer traffic; review retention settings.

## Version notes
- Hosted service is unversioned; pin the langsmith SDK version and confirm plan/retention terms on the official docs at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LangSmith documentation | https://docs.smith.langchain.com | 2026-12-11 |
| `ev-002` | LangSmith product page | https://www.langchain.com/langsmith | 2026-12-11 |

**Unknowns:** Exact plan tiers, trace-volume pricing, retention, and any enterprise self-hosting options were not pinned here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
