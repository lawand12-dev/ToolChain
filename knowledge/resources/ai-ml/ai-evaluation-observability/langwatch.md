---
schema_version: "2.0.0"
id: "tech:langwatch"
record_revision: 2
kind: "cloud_service"
name: "LangWatch"
aliases: []
summary: "LangWatch hosted and self-hostable platform for LLM tracing, evaluation, guardrails, and monitoring of AI apps."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "self-hosted", "observability", "evaluation", "llm"]
maintainer:
  name: "LangWatch"
  type: "company"
  url: "https://langwatch.ai"
external_ids:
  github_repo: "langwatch/langwatch"
links:
  official_site: "https://langwatch.ai"
  documentation: "https://docs.langwatch.ai"
  repository: "https://github.com/langwatch/langwatch"
  changelog: "https://github.com/langwatch/langwatch/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "freemium"
  summary: "Hosted LangWatch offering with self-hostable open components; exact hosted tiers were not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: €0, free forever; includes 50k events/month, 14-day data access, 2 users, 3 scenarios, 3 simulations, 3 custom evals, and community support.
    - name: Growth
      price_usd_month: null
      summary: €29 per core seat/month, plus usage; includes 200k events/month, then €5 per 100k, 90-day retention (extra retention €3/GB), unlimited lite-users, simulations, evals, and prompts.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; hybrid, self-hosted, or on-prem with custom SSO/RBAC, audit logs and SLAs, compliance support, and marketplace billing.
platforms: ["cloud", "linux"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "LLM engineering platform (traces, datasets/evals, guardrails, annotations); hosted cloud or self-hosted server."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.0.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2026-04-29"
    - major: '4'
      status: unknown
      released_at: "2026-11-02"
fit:
  use_when:
    - {"statement": "You need LLM tracing with evaluations, guardrails, and human annotation in one platform.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a hosted LangWatch workspace or a self-hosted server instrumented from your app.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need CI unit-test evals; a library like DeepEval/Ragas is a narrower fit.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your policy forbids sending traces/prompts to a hosted SaaS without a self-host deployment.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "All-in-one LLM platform trades against hosted data exposure or operating the self-hosted stack.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "LLM tracing/evaluation platform alternative with hosted and self-hosted modes.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:langsmith", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted LLM observability/evaluation alternative to LangSmith's platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:langchain"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "LangWatch provides LangChain instrumentation documented in its integration guides."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Scrub prompts/traces before sending them to hosted LangWatch, scope keys per project, and restrict self-hosted server access."
evidence:
  - {"id": "ev-001", "claim": "The langwatch/langwatch repository presents LangWatch as an open LLM engineering platform.", "source_url": "https://github.com/langwatch/langwatch", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LangWatch documentation covers tracing, evaluation, and monitoring LLM applications.", "source_url": "https://docs.langwatch.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official langwatch/langwatch release v4.0.0 confirms latest stable version 4.0.0.", source_url: "https://github.com/langwatch/langwatch/releases/tag/v4.0.0", source_tier: "tier1_official_primary", version_scope: "4.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 4.0.0 confirmed via Official GitHub langwatch/langwatch release 'v4.0.0' (highest mainline vX.Y.Z tag; the monorepo also cuts per-package releases such as ksuid-python). (accessed 2026-12-12).", "source_url": "https://github.com/langwatch/langwatch/releases/tag/v4.0.0", "source_tier": "tier1_official_primary", "version_scope": "4.0.0", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official langwatch/langwatch releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/langwatch/langwatch/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:langwatch: pricing.tiers (source: https://langwatch.ai/pricing).'
    source_url: https://langwatch.ai/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official LangWatch LangChain instrumentation documentation provides a LangChain integration page for tracing LangChain applications."
    source_url: "https://langwatch.ai/docs/integration/python/integrations/langchain"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Hosted tiers, retention, guardrail features, and self-host requirements change over time; verify current terms."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "Python SDK", "TypeScript SDK"]
  auth_methods: ["api_key"]
---

# LangWatch

## Overview
LangWatch is a platform for LLM engineering: tracing of prompts/calls, datasets and automated evaluations, guardrails, human annotation/curation, and production monitoring dashboards. It is offered as a hosted service and as a self-hostable open-source server, so teams can keep traces on their own infrastructure or use the managed workspace.

## When to use
- You need LLM tracing with evaluations, guardrails, and human annotation in one platform.
- You want a hosted LangWatch workspace or a self-hosted server instrumented from your app.

## When to avoid
- You only need CI unit-test evals; a library like DeepEval/Ragas is a narrower fit.
- Your policy forbids sending traces/prompts to a hosted SaaS without a self-host deployment.

## Installation and setup
Install the Python SDK and point it at hosted LangWatch (API key) or your self-hosted server:
```bash
pip install langwatch
```

## Configuration and usage
Instrument an LLM call as an observed span:
```python
import langwatch

langwatch_obj = langwatch.init()
with langwatch_obj.span("answer") as span:
    reply = "Refunds are accepted within 30 days."
    span.add_output(reply)
print(reply)
```

## Limitations and trade-offs
- Hosted use sends prompts/traces off-box; self-hosting trades that for operating storage/services.
- Guardrail/evaluator quality depends on your configuration and datasets, not the platform alone.

## Security and trust
- Redact secrets/PII in traced inputs/outputs before export, and scope API keys per project/environment.
- For self-hosted LangWatch, restrict console/server access and back up its stores like internal services.

## Version notes
- Releases are versioned on GitHub; pin langwatch SDK and server version together and re-test tracing on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LangWatch repository | https://github.com/langwatch/langwatch | 2026-12-11 |
| `ev-002` | LangWatch documentation | https://docs.langwatch.ai | 2026-12-11 |

**Unknowns:** Hosted tiers, retention, guardrail features, and self-host requirements change over time; verify current terms. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
